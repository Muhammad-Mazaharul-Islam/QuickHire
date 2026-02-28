import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/companies – Aggregate companies from jobs
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const industry = searchParams.get('industry') || '';

    // Get all jobs to aggregate company data
    const jobs = await prisma.job.findMany({
      select: {
        company: true,
        location: true,
        category: true,
        description: true,
        _count: { select: { applications: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    // Aggregate by company
    const companyMap = new Map<string, {
      name: string;
      jobCount: number;
      categories: Set<string>;
      locations: Set<string>;
      totalApplicants: number;
      description: string;
    }>();

    for (const job of jobs) {
      const existing = companyMap.get(job.company);
      if (existing) {
        existing.jobCount++;
        existing.categories.add(job.category);
        existing.locations.add(job.location);
        existing.totalApplicants += job._count.applications;
      } else {
        companyMap.set(job.company, {
          name: job.company,
          jobCount: 1,
          categories: new Set([job.category]),
          locations: new Set([job.location]),
          totalApplicants: job._count.applications,
          description: job.description.slice(0, 120) + '...',
        });
      }
    }

    let companies = Array.from(companyMap.values()).map((c) => ({
      name: c.name,
      jobCount: c.jobCount,
      categories: Array.from(c.categories),
      locations: Array.from(c.locations),
      totalApplicants: c.totalApplicants,
      description: c.description,
    }));

    // Filter by search
    if (search) {
      const s = search.toLowerCase();
      companies = companies.filter((c) => c.name.toLowerCase().includes(s));
    }

    // Filter by industry/category
    if (industry) {
      companies = companies.filter((c) => c.categories.includes(industry));
    }

    // Sort by job count descending
    companies.sort((a, b) => b.jobCount - a.jobCount);

    return NextResponse.json({
      companies,
      total: companies.length,
    });
  } catch (error) {
    console.error('GET /api/companies error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch companies' },
      { status: 500 }
    );
  }
}
