import AppLayout from '@/components/layout/AppLayout';
import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function KetuaLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session || session.role !== 'ketua') {
    redirect('/login');
  }

  return (
    <AppLayout role="ketua" userName={session.name}>
      {children}
    </AppLayout>
  );
}
