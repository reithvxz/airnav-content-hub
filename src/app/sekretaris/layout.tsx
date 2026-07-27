import AppLayout from '@/components/layout/AppLayout';
import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function SekretarisLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session || session.role !== 'sekretaris') {
    redirect('/login');
  }

  return (
    <AppLayout role="sekretaris" userName={session.name}>
      {children}
    </AppLayout>
  );
}
