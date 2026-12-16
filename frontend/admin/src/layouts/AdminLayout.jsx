import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Briefcase,
  Cpu,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  MessageSquare,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  User,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

const NAV_LINKS = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/hero', label: 'Hero Section', icon: Sparkles },
  { to: '/about', label: 'About Section', icon: User },
  { to: '/skills', label: 'Skills Stack', icon: Cpu },
  { to: '/projects', label: 'Projects', icon: FolderKanban },
  { to: '/experience', label: 'Experience', icon: Briefcase },
  { to: '/contact', label: 'Contact & Socials', icon: Mail },
  { to: '/messages', label: 'Inbox Messages', icon: MessageSquare },
  { to: '/profile', label: 'Profile & Security', icon: ShieldCheck },
];

export default function AdminLayout() {
  const { admin, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const renderNavLinks = (onClickItem) => (
    <nav className="space-y-1">
      {NAV_LINKS.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onClickItem}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'border border-cyan-400/35 bg-cyan-500/10 text-cyan-200'
                  : 'border border-transparent text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100'
              }`
            }
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-[#030307] text-zinc-100">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-white/10 bg-[#06060d] p-5 lg:flex">
        <div className="mb-8 flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/40 bg-violet-500/15 font-mono text-xs font-bold text-cyan-300">
            EM
          </span>
          <div>
            <p className="text-sm font-semibold tracking-wide text-white">EYOB ADMIN</p>
            <p className="font-mono text-[11px] text-zinc-500">Portfolio CMS</p>
          </div>
        </div>

        <div className="flex-1">{renderNavLinks()}</div>

        <div className="mt-6 border-t border-white/10 pt-4 space-y-2">
          <div className="mb-3 px-2">
            <p className="truncate text-sm font-medium text-zinc-200">{admin?.name || 'Admin'}</p>
            <p className="truncate font-mono text-xs text-zinc-500">{admin?.email}</p>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            className="flex w-full items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-zinc-300 transition-colors hover:border-cyan-400/40 hover:bg-cyan-500/10 hover:text-cyan-200"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 text-amber-300" />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-violet-600" />
                <span>Dark Mode</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-zinc-300 transition-colors hover:border-rose-400/40 hover:bg-rose-500/10 hover:text-rose-200"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 flex w-72 max-w-[85vw] flex-col border-r border-white/10 bg-[#06060d] p-5">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-mono text-sm font-bold text-cyan-300">EYOB ADMIN</span>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close sidebar"
                className="rounded-lg border border-white/10 p-1.5 text-zinc-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1">{renderNavLinks(() => setSidebarOpen(false))}</div>
            <button
              type="button"
              onClick={handleLogout}
              className="mt-4 flex w-full items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-zinc-300"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </button>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-white/10 bg-[#05050b]/80 px-5 backdrop-blur-md lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-300 lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="font-mono text-xs tracking-wider text-zinc-400 uppercase">
              Control Center
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-xs text-zinc-400 sm:inline">
              {admin?.email}
            </span>
          </div>
        </header>

        <main className="flex-1 p-5 sm:p-8">
          <div className="mx-auto max-w-5xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
