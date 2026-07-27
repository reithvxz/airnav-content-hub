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
    <div className="min-h-screen bg-brand-light flex p-0 sm:p-4 md:p-6 lg:p-8 justify-center">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-gray-900/40 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Container - Wraps Sidebar and Content to mimic the reference dashboard image */}
      <div className="w-full max-w-[1500px] bg-background lg:rounded-3xl shadow-soft-lg flex overflow-hidden relative">
        
        {/* Sidebar */}
        <aside className={`
          fixed inset-y-0 left-0 z-50 bg-brand-blue text-white flex flex-col transition-all duration-300 ease-in-out
          lg:static lg:rounded-l-3xl lg:translate-x-0
          ${sidebarOpen ? 'translate-x-0 w-[280px]' : '-translate-x-full'}
          ${isDesktopSidebarOpen ? 'lg:w-[280px]' : 'lg:w-[90px]'}
        `}>
          <div className="h-24 flex items-center justify-between px-8 shrink-0">
            {isDesktopSidebarOpen ? (
              <span className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                AirNav<span className="text-yellow-400 font-extrabold text-3xl">.</span>
              </span>
            ) : (
              <span className="text-2xl font-bold tracking-tight text-white mx-auto">
                AN<span className="text-yellow-400 font-extrabold text-3xl">.</span>
              </span>
            )}
            <button 
              className="lg:hidden text-white/70 hover:text-white"
              onClick={() => setSidebarOpen(false)}
            >
              <X size={24} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto py-8 px-6 space-y-2 flex flex-col relative z-20">
            {navItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
              
              if (!isDesktopSidebarOpen) {
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    title={item.name}
                    className={`flex items-center justify-center py-3 rounded-2xl transition-all ${
                      isActive ? 'bg-white text-brand-blue shadow-md' : 'text-white/70 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <item.icon size={22} />
                  </Link>
                );
              }

              return (
                <Link 
                  key={item.name} 
                  href={item.href}
                  className={`
                    flex items-center gap-4 py-3.5 px-4 font-semibold text-[15px] transition-all duration-300 group relative
                    ${isActive 
                      ? 'active-menu-overlap' // Custom utility from globals.css
                      : 'text-white/70 hover:text-white rounded-2xl hover:bg-white/10'
                    }
                  `}
                >
                  <item.icon size={20} className={isActive ? 'text-brand-blue shrink-0' : 'text-white/70 group-hover:text-white shrink-0 transition-colors'} />
                  <span className="truncate">{item.name}</span>
                </Link>
              );
            })}
          </nav>

          <div className="p-6 mt-auto">
            <div className={`flex items-center gap-3 bg-white/10 rounded-2xl p-3 mb-4 backdrop-blur-md border border-white/5 ${!isDesktopSidebarOpen ? 'justify-center' : ''}`}>
              <div className="w-10 h-10 shrink-0 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500 flex items-center justify-center font-bold text-white shadow-md">
                {userName.charAt(0)}
              </div>
              {isDesktopSidebarOpen && (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold truncate text-white">{userName}</p>
                  <p className="text-xs text-white/70 capitalize font-medium">{role}</p>
                </div>
              )}
            </div>
            
            <button 
              onClick={handleLogout}
              title={!isDesktopSidebarOpen ? 'Logout' : ''}
              className={`flex items-center gap-3 py-3 w-full font-semibold text-white/70 hover:text-white hover:bg-white/10 rounded-2xl transition-all ${!isDesktopSidebarOpen ? 'justify-center' : 'px-4'}`}
            >
              <LogOut size={20} className="shrink-0" />
              {isDesktopSidebarOpen && <span>Logout</span>}
            </button>
          </div>
        </aside>

        {/* Right Side - Topbar & Page Content */}
        <div className="flex-1 flex flex-col min-w-0 bg-background relative z-10 lg:rounded-r-3xl">
          
          {/* Topbar */}
          <header className="h-24 bg-background/80 backdrop-blur-md flex items-center justify-between px-6 sm:px-10 shrink-0 sticky top-0 z-30">
            <div className="flex items-center gap-4">
              <button 
                className="lg:hidden text-gray-500 hover:text-brand-blue bg-gray-100 p-2 rounded-xl transition-colors"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu size={20} />
              </button>
              <button 
                className="hidden lg:flex text-gray-400 hover:text-brand-blue bg-gray-50/50 hover:bg-gray-100 p-2.5 rounded-xl transition-all"
                onClick={() => setIsDesktopSidebarOpen(!isDesktopSidebarOpen)}
              >
                <Menu size={22} />
              </button>
              
              <div className="hidden md:block">
                <h2 className="text-lg font-bold text-brand-dark">AirNav Content Hub</h2>
                <p className="text-sm text-gray-500 font-medium">Digitalization Portal</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="relative cursor-pointer group">
                <div className="w-11 h-11 bg-gray-50 border border-gray-100 group-hover:border-gray-200 rounded-full flex items-center justify-center transition-colors">
                  <Bell size={20} className="text-gray-500 group-hover:text-brand-blue transition-colors" />
                </div>
                <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
              </div>
            </div>
          </header>

          {/* Page Content */}
          <main className="flex-1 overflow-y-auto px-4 sm:px-10 pb-10 custom-scrollbar">
            <div className="max-w-[1200px] mx-auto animate-fade-in-up">
              {children}
            </div>
          </main>
        </div>

      </div>
    </div>
  );
}
