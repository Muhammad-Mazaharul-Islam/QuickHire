import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createApplicationSchema } from '@/lib/validations';

// POST /api/applications – Submit job application
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = createApplicationSchema.parse(body);

    // Verify job exists
    const job = await prisma.job.findUnique({ where: { id: data.jobId } });
    if (!job) {
      return NextResponse.json({ error: 'Job not found' }, { status: 404 });
    }

    // Check for duplicate application
    const existing = await prisma.application.findFirst({
      where: { jobId: data.jobId, email: data.email },
    });
    if (existing) {
      return NextResponse.json(
        { error: 'You have already applied for this job' },
        { status: 409 }
      );
    }

    const application = await prisma.application.create({ data });

    return NextResponse.json(application, { status: 201 });
  } catch (error: unknown) {
    if (error && typeof error === 'object' && 'issues' in error) {
      return NextResponse.json(
        { error: 'Validation failed', details: (error as { issues: unknown[] }).issues },
        { status: 400 }
      );
    }
    console.error('POST /api/applications error:', error);
    return NextResponse.json(
      { error: 'Failed to submit application' },
      { status: 500 }
    );
  }
}
