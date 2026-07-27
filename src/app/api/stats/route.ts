import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export async function GET(request: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    if (session.role === 'employee') {
      const pointTransactions = await prisma.pointTransaction.findMany({
        where: { user_id: session.id },
        include: { submission: { select: { title: true } } },
        orderBy: { created_at: 'desc' },
      });

      const totalPoints = pointTransactions.reduce((acc, pt) => acc + pt.points, 0);
      return NextResponse.json({ totalPoints, pointTransactions });
    }

    if (session.role === 'ketua') {
      const users = await prisma.user.findMany({
        where: { role: 'employee' },
        include: {
          point_transactions: true
        }
      });

      const leaderboard = users.map(u => {
        return {
          id: u.id,
          name: u.name,
          points: u.point_transactions.reduce((acc, pt) => acc + pt.points, 0)
        };
      }).sort((a, b) => b.points - a.points);

      return NextResponse.json({ leaderboard });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
