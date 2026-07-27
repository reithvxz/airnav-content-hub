import AppLayout from '@/components/layout/AppLayout';
import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function EmployeeLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session || session.role !== 'employee') {
    redirect('/login');
  }

  return (
    <AppLayout role="employee" userName={session.name}>
      {children}
    </AppLayout>
  );
}
