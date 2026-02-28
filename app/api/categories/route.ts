import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const counts = await prisma.job.groupBy({
      by: ['category'],
      _count: { id: true },
    });

    const categories: Record<string, number> = {};
    for (const row of counts) {
      categories[row.category] = row._count.id;
    }

    return NextResponse.json({ categories });
  } catch (error) {
    console.error('Failed to fetch category counts:', error);
    return NextResponse.json({ categories: {} }, { status: 500 });
  }
}
