import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';
import { SubmissionStatus } from '@prisma/client';

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = params;
  try {
    const data = await request.json();
    const { action, caption, reason } = data; // action: 'approve', 'reject'

    const submission = await prisma.submission.findUnique({ where: { id }, include: { contributions: true } });
    if (!submission) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    if (session.role === 'sekretaris' && submission.status === 'PENDING_SEKRE') {
      if (action === 'approve') {
        const updated = await prisma.submission.update({
          where: { id },
          data: {
            caption,
            status: 'PENDING_KETUA',
            reviewed_by: session.id,
          }
        });
        
        // Notify Ketua
        const ketuas = await prisma.user.findMany({ where: { role: 'ketua' } });
        if (ketuas.length > 0) {
          await prisma.notification.createMany({
            data: ketuas.map(k => ({
              user_id: k.id,
              type: 'FORWARDED',
              message: `Submission forwarded for final approval: ${submission.title}`,
              submission_id: submission.id
            }))
          });
        }
        return NextResponse.json({ success: true, updated });

      } else if (action === 'reject') {
        const updated = await prisma.submission.update({
          where: { id },
          data: {
            rejection_reason: reason,
            rejected_by_role: 'sekretaris',
            status: 'REJECTED',
            reviewed_by: session.id,
          }
        });

        // Notify Submitter
        await prisma.notification.create({
          data: {
            user_id: submission.submitted_by,
            type: 'REJECTED',
            message: `Your submission was rejected by Sekretaris: ${reason}`,
            submission_id: submission.id
          }
        });
        return NextResponse.json({ success: true, updated });
      }
    }

    if (session.role === 'ketua' && submission.status === 'PENDING_KETUA') {
      if (action === 'approve') {
        // Mock IG Publish
        let ig_post_id = 'mock_ig_id_' + Date.now();
        if (process.env.IG_ENABLED === 'true') {
          // implement real IG graph API later
        }

        const updated = await prisma.submission.update({
          where: { id },
          data: {
            status: 'PUBLISHED',
            approved_by: session.id,
            published_at: new Date(),
            ig_post_id,
          }
        });

        // Distribute Points
        const pointTransactions = submission.contributions.map(c => ({
          user_id: c.user_id,
          submission_id: submission.id,
          category: c.category,
          points: c.points,
        }));
        
        if (pointTransactions.length > 0) {
          await prisma.pointTransaction.createMany({ data: pointTransactions });
          
          // Notify Contributors
          await prisma.notification.createMany({
            data: pointTransactions.map(p => ({
              user_id: p.user_id,
              type: 'POINTS_AWARDED',
              message: `You earned ${p.points} points for ${p.category} on ${submission.title}`,
              submission_id: submission.id
            }))
          });
        }

        // Notify Submitter
        await prisma.notification.create({
          data: {
            user_id: submission.submitted_by,
            type: 'PUBLISHED',
            message: `Your submission has been published to Instagram!`,
            submission_id: submission.id
          }
        });

        return NextResponse.json({ success: true, updated });

      } else if (action === 'reject') {
        const updated = await prisma.submission.update({
          where: { id },
          data: {
            rejection_reason: reason,
            rejected_by_role: 'ketua',
            status: 'REJECTED',
            approved_by: session.id,
          }
        });

        // Notify Submitter
        await prisma.notification.create({
          data: {
            user_id: submission.submitted_by,
            type: 'REJECTED',
            message: `Your submission was rejected by Ketua: ${reason}`,
            submission_id: submission.id
          }
        });
        return NextResponse.json({ success: true, updated });
      }
    }

    return NextResponse.json({ error: 'Invalid action or role for current status' }, { status: 400 });

  } catch (error) {
    console.error('Update submission error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const submission = await prisma.submission.findUnique({
      where: { id: params.id },
      include: {
        submitter: { select: { name: true, role: true } },
        reviewer: { select: { name: true } },
        approver: { select: { name: true } },
        media: { orderBy: { sort_order: 'asc' } },
        contributions: {
          include: { user: { select: { name: true } } }
        }
      }
    });

    if (!submission) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ submission });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
