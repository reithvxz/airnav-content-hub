import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';
import { ContentCategory, MediaType, SubmissionStatus } from '@prisma/client';

export async function GET(request: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status') as SubmissionStatus | null;
  const asCreator = searchParams.get('asCreator') === 'true';

  let whereClause: any = {};
  
  if (status) {
    whereClause.status = status;
  }

  if (asCreator) {
    whereClause.submitted_by = session.id;
  }

  try {
    const submissions = await prisma.submission.findMany({
      where: whereClause,
      include: {
        submitter: { select: { name: true, role: true } },
        reviewer: { select: { name: true } },
        approver: { select: { name: true } },
        media: { orderBy: { sort_order: 'asc' } },
        contributions: {
          include: { user: { select: { name: true } } }
        }
      },
      orderBy: { created_at: 'desc' },
    });
    return NextResponse.json({ submissions });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session || session.role !== 'employee') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const data = await request.json();
    
    // Validate required fields
    if (!data.title || !data.category || !data.media || data.media.length === 0) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Create Submission
    const submission = await prisma.submission.create({
      data: {
        title: data.title,
        category: data.category as ContentCategory,
        description: data.description || '',
        submitted_by: session.id,
        status: SubmissionStatus.PENDING_SEKRE,
        media: {
          create: data.media.map((m: any, index: number) => ({
            file_url: m.url,
            file_type: m.type as MediaType,
            sort_order: index,
          }))
        },
        contributions: {
          create: data.contributions.map((c: any) => ({
            category: c.category,
            user_id: c.userId,
            points: c.points,
          }))
        }
      }
    });

    // We can also create notifications here for sekretaris
    const sekretaris = await prisma.user.findMany({ where: { role: 'sekretaris' } });
    if (sekretaris.length > 0) {
      await prisma.notification.createMany({
        data: sekretaris.map(s => ({
          user_id: s.id,
          type: 'NEW_SUBMISSION',
          message: `New submission pending review: ${submission.title}`,
          submission_id: submission.id
        }))
      });
    }

    return NextResponse.json({ success: true, submission });
  } catch (error) {
    console.error('Create submission error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
