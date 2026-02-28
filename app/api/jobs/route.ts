import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createJobSchema, jobsQuerySchema } from '@/lib/validations';
import { getSession } from '@/lib/auth';

// GET /api/jobs – List all jobs with search, filter, pagination
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = jobsQuerySchema.parse({
      search: searchParams.get('search') || undefined,
      category: searchParams.get('category') || undefined,
      location: searchParams.get('location') || undefined,
      page: searchParams.get('page') || 1,
      limit: searchParams.get('limit') || 12,
    });

    const where: Record<string, unknown> = {};

    // Search by title or company
    if (query.search) {
      where.OR = [
        { title: { contains: query.search } },
        { company: { contains: query.search } },
        { description: { contains: query.search } },
      ];
    }

    // Filter by category
    if (query.category) {
      where.category = query.category;
    }

    // Filter by location
    if (query.location) {
      where.location = { contains: query.location };
    }

    const [jobs, total] = await Promise.all([
      prisma.job.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (query.page - 1) * query.limit,
        take: query.limit,
        include: {
          _count: { select: { applications: true } },
        },
      }),
      prisma.job.count({ where }),
    ]);

    return NextResponse.json({
      jobs,
      pagination: {
        page: query.page,
        limit: query.limit,
        total,
        totalPages: Math.ceil(total / query.limit),
      },
    });
  } catch (error) {
    console.error('GET /api/jobs error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch jobs' },
      { status: 500 }
    );
  }
}

// POST /api/jobs – Create a job (Admin only)
export async function POST(request: NextRequest) {
  try {
    // Verify admin auth
    const session = await getSession();
    if (!session || session.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized. Admin access required.' }, { status: 401 });
    }

    const body = await request.json();
    const data = createJobSchema.parse(body);

    const job = await prisma.job.create({ data });

    return NextResponse.json(job, { status: 201 });
  } catch (error: unknown) {
    if (error && typeof error === 'object' && 'issues' in error) {
      return NextResponse.json(
        { error: 'Validation failed', details: (error as { issues: unknown[] }).issues },
        { status: 400 }
      );
    }
    console.error('POST /api/jobs error:', error);
    return NextResponse.json(
      { error: 'Failed to create job' },
      { status: 500 }
    );
  }
}
