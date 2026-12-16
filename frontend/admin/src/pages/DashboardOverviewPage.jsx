import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Database, FolderKanban, Loader2, MessageSquare } from 'lucide-react';
import StatusBanner from '../components/StatusBanner.jsx';
import api, { extractErrorMessage } from '../services/api.js';

export default function DashboardOverviewPage() {
  const [stats, setStats] = useState({
    projects: 0,
    skillCategories: 0,
    totalSkills: 0,
    unreadMessages: 0,
    dbStatus: 'checking',
  });
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadStats() {
      try {
        const [healthRes, portfolioRes, messagesRes] = await Promise.all([
          api.get('/health'),
          api.get('/portfolio'),
          api.get('/contact'),
        ]);

        if (!active) return;

        const categories = portfolioRes.data?.skillCategories || [];
        const totalSkills = categories.reduce(
          (acc, cat) => acc + (cat.skills?.length || 0),
          0
        );
        const messages = messagesRes.data?.messages || [];
        const unreadMessages = messages.filter((m) => m.status === 'unread').length;

        setStats({
          projects: (portfolioRes.data?.projects || []).length,
          skillCategories: categories.length,
          totalSkills,
          unreadMessages,
          dbStatus: healthRes.data?.database?.status || 'unknown',
        });
      } catch (error) {
        if (active) {
          setStatus({
            type: 'error',
            message: extractErrorMessage(error, 'Failed to load dashboard overview.'),
          });
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadStats();
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex items-center gap-3 py-12 font-mono text-sm text-zinc-400">
        <Loader2 className="h-5 w-5 animate-spin text-cyan-400" />
        <span>Loading overview...</span>
      </div>
    );
  }

  const cards = [
    {
      label: 'Featured Projects',
      value: stats.projects,
      to: '/projects',
      icon: FolderKanban,
      accent: 'text-violet-300 border-violet-400/30 bg-violet-500/10',
    },
    {
      label: 'Technical Skills',
      value: `${stats.totalSkills} (${stats.skillCategories} groups)`,
      to: '/skills',
      icon: Cpu,
      accent: 'text-cyan-300 border-cyan-400/30 bg-cyan-500/10',
    },
    {
      label: 'Unread Messages',
      value: stats.unreadMessages,
      to: '/messages',
      icon: MessageSquare,
      accent: 'text-amber-300 border-amber-400/30 bg-amber-500/10',
    },
    {
      label: 'MongoDB Status',
      value: stats.dbStatus,
      to: '/',
      icon: Database,
      accent: 'text-emerald-300 border-emerald-400/30 bg-emerald-500/10',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Dashboard Overview</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Manage your public portfolio content, skills, projects, and incoming messages.
        </p>
      </div>

      <StatusBanner status={status} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              to={card.to}
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-cyan-400/40 hover:bg-white/[0.05]"
            >
              <div>
                <p className="font-mono text-xs text-zinc-400 uppercase">{card.label}</p>
                <p className="mt-2 text-2xl font-semibold text-white capitalize">{card.value}</p>
              </div>
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl border ${card.accent}`}>
                <Icon className="h-5 w-5" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
