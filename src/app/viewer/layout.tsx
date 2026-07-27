import AppLayout from '@/components/layout/AppLayout';
import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function ViewerLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session || session.role !== 'viewer') {
    redirect('/login');
  }

  return (
    <AppLayout role="viewer" userName={session.name}>
      {children}
    </AppLayout>
  );
}
