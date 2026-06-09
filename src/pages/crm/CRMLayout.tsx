import { Link, useLocation } from 'react-router';
import { Leaf, LayoutDashboard, Users, FileText, ClipboardList, CalendarDays, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { path: '/crm', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/crm/contacts', label: 'Contacts', icon: Users },
  { path: '/crm/quotes', label: 'Quotes', icon: FileText },
  { path: '/crm/jobs', label: 'Schedule', icon: CalendarDays },
  { path: '/crm/tasks', label: 'Tasks', icon: ClipboardList },
];

export default function CRMLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f5f7f6] flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-teal-800 text-white flex flex-col transition-transform duration-300 lg:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 flex items-center gap-3 border-b border-white/10">
          <Leaf className="w-6 h-6 text-teal-300" />
          <div>
            <h1 className="text-lg font-semibold font-serif">Three Leaves</h1>
            <p className="text-xs text-white/50">CRM</p>
          </div>
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive ? 'bg-white/15 text-white' : 'text-white/60 hover:bg-white/10 hover:text-white'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-4 py-2">
            <div className="w-8 h-8 rounded-full bg-teal-600 flex items-center justify-center text-sm font-semibold">
              CA
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">Chris Aknar</p>
              <p className="text-xs text-white/40">Admin</p>
            </div>
          </div>
          <Link to="/" className="flex items-center gap-3 px-4 py-2 mt-2 text-sm text-white/40 hover:text-white transition-colors">
            <LogOut className="w-4 h-4" />
            Exit CRM
          </Link>
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Main content */}
      <div className="flex-1 lg:ml-64">
        {/* Mobile header */}
        <header className="lg:hidden bg-teal-800 text-white px-4 py-3 flex items-center gap-3">
          <button onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <span className="font-semibold font-serif">Three Leaves CRM</span>
        </header>

        <main className="p-6 lg:p-8 max-w-7xl mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
