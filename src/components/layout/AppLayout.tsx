'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  FileImage, 
  Award, 
  CalendarDays, 
  Bell, 
  LogOut, 
  Menu,
  X,
  Users
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

type AppLayoutProps = {
  children: React.ReactNode;
  role: 'employee' | 'sekretaris' | 'ketua' | 'viewer';
  userName: string;
};

export default function AppLayout({ children, role, userName }: AppLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDesktopSidebarOpen, setIsDesktopSidebarOpen] = useState(true);
  const pathname = usePathname();
  const router = useRouter();

  // Trigger resize event for FullCalendar when sidebar toggles
  useEffect(() => {
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 350);
    return () => clearTimeout(timer);
  }, [isDesktopSidebarOpen]);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/login');
      toast.success('Logged out successfully');
    } catch (error) {
      console.error(error);
    }
  };

  const getNavItems = () => {
    const common = [
      { name: 'Dashboard', href: `/${role}`, icon: LayoutDashboard },
      { name: 'Timeline', href: `/${role}/timeline`, icon: CalendarDays },
    ];

    switch (role) {
      case 'employee':
        return [
          ...common,
          { name: 'My Content', href: '/employee/content', icon: FileImage },
          { name: 'My Points', href: '/employee/points', icon: Award },
        ];
      case 'sekretaris':
        return [
          ...common,
          { name: 'Review Queue', href: '/sekretaris/queue', icon: FileImage },
        ];
      case 'ketua':
        return [
          ...common,
          { name: 'Approval Queue', href: '/ketua/queue', icon: FileImage },
          { name: 'Point Analytics', href: '/ketua/points', icon: Award },
          { name: 'Members', href: '/ketua/members', icon: Users },
        ];
      case 'viewer':
        return [
          ...common,
          { name: 'All Content', href: '/viewer/content', icon: FileImage },
        ];
      default:
        return common;
    }
  };

  const navItems = getNavItems();

  return (
    <div className="min-h-screen bg-[#F5F6F8] flex">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-gray-900/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 bg-[#0B2545] text-white flex flex-col transition-all duration-300 ease-in-out
        lg:static
        ${sidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0'}
        ${isDesktopSidebarOpen ? 'lg:w-64' : 'lg:w-20'}
      `}>
        <div className={`h-16 flex items-center border-b border-white/10 shrink-0 ${isDesktopSidebarOpen ? 'px-6' : 'px-0 justify-center lg:px-0 lg:justify-center px-6'}`}>
          {isDesktopSidebarOpen ? (
            <span className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              <span className="text-[#3B5BFF]">AirNav</span> Hub
            </span>
          ) : (
            <span className="text-xl font-bold tracking-tight text-[#3B5BFF] hidden lg:block">AN</span>
          )}
          <button 
            className="ml-auto lg:hidden text-gray-400 hover:text-white"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link 
                key={item.name} 
                href={item.href}
                title={!isDesktopSidebarOpen ? item.name : ''}
                className={`
                  flex items-center gap-3 py-2.5 rounded-lg transition-colors font-medium
                  ${isDesktopSidebarOpen ? 'px-3 text-sm' : 'justify-center lg:justify-center px-3 text-sm'}
                  ${isActive 
                    ? 'bg-[#3B5BFF] text-white' 
                    : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }
                `}
              >
                <item.icon size={20} className={isActive ? 'text-white shrink-0' : 'text-gray-400 shrink-0'} />
                <span className={`${isDesktopSidebarOpen ? 'block' : 'lg:hidden block'}`}>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className={`p-4 border-t border-white/10 ${!isDesktopSidebarOpen ? 'lg:px-2' : ''}`}>
          <div className={`flex items-center gap-3 rounded-lg bg-white/5 mb-3 ${isDesktopSidebarOpen ? 'px-3 py-3' : 'justify-center lg:justify-center p-2 lg:bg-transparent lg:mb-2 px-3 py-3'}`}>
            <div className="w-8 h-8 shrink-0 rounded-full bg-[#3B5BFF] flex items-center justify-center font-bold text-sm">
              {userName.charAt(0)}
            </div>
            <div className={`flex-1 min-w-0 ${isDesktopSidebarOpen ? 'block' : 'lg:hidden block'}`}>
              <p className="text-sm font-medium truncate">{userName}</p>
              <p className="text-xs text-gray-400 capitalize">{role}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            title={!isDesktopSidebarOpen ? 'Logout' : ''}
            className={`flex items-center gap-3 py-2.5 rounded-lg w-full font-medium text-red-400 hover:bg-white/5 transition-colors ${isDesktopSidebarOpen ? 'px-3 text-sm' : 'justify-center lg:justify-center px-3 text-sm'}`}
          >
            <LogOut size={20} className="shrink-0" />
            <span className={`${isDesktopSidebarOpen ? 'block' : 'lg:hidden block'}`}>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-slate-50/50">
        {/* Topbar */}
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center px-4 sm:px-6 shrink-0 z-30 sticky top-0 transition-all duration-300">
          <div className="flex items-center gap-4">
            <button 
              className="lg:hidden text-gray-500 hover:text-[#0B2545] transition-colors"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={24} />
            </button>
            <button 
              className="hidden lg:flex text-gray-500 hover:text-[#0B2545] transition-colors"
              onClick={() => setIsDesktopSidebarOpen(!isDesktopSidebarOpen)}
            >
              <Menu size={24} />
            </button>
          </div>
          
          <div className="flex items-center gap-4 ml-auto">
            <button className="relative p-2 text-gray-400 hover:text-[#0B2545] hover:bg-gray-100 rounded-full transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
