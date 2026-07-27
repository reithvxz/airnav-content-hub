import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const notifications = await prisma.notification.findMany({
      where: { user_id: session.id },
      orderBy: { created_at: 'desc' },
      take: 20,
    });
    const unreadCount = await prisma.notification.count({
      where: { user_id: session.id, is_read: false },
    });
    return NextResponse.json({ notifications, unreadCount });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const data = await request.json();
    if (data.action === 'mark_all_read') {
      await prisma.notification.updateMany({
        where: { user_id: session.id, is_read: false },
        data: { is_read: true },
      });
    } else if (data.notificationId) {
      await prisma.notification.update({
        where: { id: data.notificationId },
        data: { is_read: true },
      });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
