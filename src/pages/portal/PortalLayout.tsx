import { Link, useLocation } from 'react-router';
import { Leaf, LayoutDashboard, Calendar, FileText, LogOut } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const navItems = [
  { path: '/portal', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/portal/schedule', label: 'My Schedule', icon: Calendar },
  { path: '/portal/quotes', label: 'My Quotes', icon: FileText },
];

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-[#f5f7f6] flex">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 w-60 bg-white border-r border-teal-100 flex flex-col">
        <div className="p-5 flex items-center gap-2.5 border-b border-teal-50">
          <Leaf className="w-5 h-5 text-teal-700" />
          <span className="font-semibold text-teal-900 font-serif text-sm">Three Leaves</span>
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive ? 'bg-teal-50 text-teal-800' : 'text-teal-600/60 hover:bg-teal-50/50 hover:text-teal-700'
                }`}
              >
                <item.icon className="w-4.5 h-4.5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-teal-50">
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 text-xs font-semibold">
              {user?.name?.charAt(0) || 'C'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-teal-900 truncate">{user?.name || 'Customer'}</p>
              <p className="text-[10px] text-teal-500">Client Portal</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 px-3 py-2 mt-1 text-xs text-teal-500 hover:text-teal-700 transition-colors w-full"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 ml-60">
        <main className="p-8 max-w-5xl mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
