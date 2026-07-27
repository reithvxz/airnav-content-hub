import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';
import { TimelineStatus } from '@prisma/client';

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const timelineItems = await prisma.timelineItem.findMany({
      orderBy: { scheduled_date: 'asc' },
    });
    return NextResponse.json({ timelineItems });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session || (session.role !== 'sekretaris' && session.role !== 'ketua')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const data = await request.json();
    const item = await prisma.timelineItem.create({
      data: {
        title: data.title,
        scheduled_date: new Date(data.scheduled_date),
        category: data.category || null,
        status: data.status || TimelineStatus.PLANNED,
        notes: data.notes || null,
        created_by: session.id,
      }
    });
    return NextResponse.json({ success: true, item });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
