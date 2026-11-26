import { useState, useEffect } from 'react';
import {
  Activity,
  Eye,
  Globe,
  Monitor,
  Smartphone,
  Tablet,
  RefreshCw,
  Trash2,
  Cloud,
  HardDrive,
  Copy,
  Check,
  Sparkles,
  ExternalLink,
  Clock,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  getVisitorStats,
  refreshVisitorStats,
  subscribeVisitorUpdates,
  clearLocalVisitorLogs,
  type VisitorStats,
} from '@/lib/visitorTracker';

const SUPABASE_SQL = `create table if not exists portfolio_visits (
  id text primary key,
  timestamp timestamptz not null default now(),
  city text,
  country text,
  country_code text,
  isp text,
  device text,
  os text,
  browser text,
  referrer text,
  path text,
  actions jsonb default '[]'::jsonb
);

alter table portfolio_visits enable row level security;

create policy "Allow public insert/update visits"
  on portfolio_visits for insert with check (true);
create policy "Allow public update visits"
  on portfolio_visits for update using (true);
create policy "Allow public read visits"
  on portfolio_visits for select using (true);`;

function formatTimeAgo(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

const DeviceIcon = ({ device }: { device: string }) => {
  if (device === 'Mobile') return <Smartphone className="w-3.5 h-3.5 text-[#818CF8]" />;
  if (device === 'Tablet') return <Tablet className="w-3.5 h-3.5 text-[#818CF8]" />;
  return <Monitor className="w-3.5 h-3.5 text-[#818CF8]" />;
};

export const VisitorDashboardModal = ({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) => {
  const [stats, setStats] = useState<VisitorStats>(() => getVisitorStats());
  const [refreshing, setRefreshing] = useState(false);
  const [showSetup, setShowSetup] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);

  useEffect(() => {
    const unsub = subscribeVisitorUpdates(() => setStats(getVisitorStats()));
    return unsub;
  }, []);

  useEffect(() => {
    if (open) {
      setStats(getVisitorStats());
    }
  }, [open]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await refreshVisitorStats();
    setRefreshing(false);
  };

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(SUPABASE_SQL);
      setCopiedSql(true);
      setTimeout(() => setCopiedSql(false), 2000);
    } catch {
      // ignore
    }
  };

  const uniqueCountries = new Set(
    stats.records.map((r) => r.country).filter((c) => c && c !== 'Unknown')
  ).size;

  const referrerCounts = stats.records.reduce<Record<string, number>>((acc, r) => {
    const key = r.referrer || 'Direct';
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});
  const topReferrer =
    Object.entries(referrerCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Direct';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[88vh] bg-[#0B0F1F] border border-white/[0.12] text-white p-0 overflow-hidden flex flex-col">
        {/* Header */}
        <DialogHeader className="px-6 py-4 border-b border-white/[0.08] bg-[#080B16] flex-row items-center justify-between space-y-0">
          <div>
            <DialogTitle className="font-display text-lg sm:text-xl font-bold text-white flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center text-[#818CF8]">
                <Activity className="w-4 h-4" />
              </span>
              Portfolio Visitor Telemetry
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-400 mt-1">
              Live global view counter, visitor locations, devices, referrers, and interactions.
            </DialogDescription>
          </div>

          <div className="flex items-center gap-2 pr-8">
            <span
              className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border ${
                stats.cloudConnected
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                  : 'bg-primary/15 text-indigo-300 border-primary/30'
              }`}
            >
              {stats.cloudConnected ? (
                <>
                  <Cloud className="w-3 h-3" />
                  Supabase Cloud Sync
                </>
              ) : (
                <>
                  <HardDrive className="w-3 h-3" />
                  Live Counter + Local Log
                </>
              )}
            </span>

            <button
              type="button"
              onClick={handleRefresh}
              disabled={refreshing}
              className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-white hover:border-primary/40 transition-colors"
              title="Refresh analytics"
              aria-label="Refresh analytics"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </DialogHeader>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Top 4 KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="surface-card p-4">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                <span>Total Global Views</span>
                <Eye className="w-4 h-4 text-[#818CF8]" />
              </div>
              <p className="font-display text-2xl font-bold text-white">
                {stats.globalViews !== null ? stats.globalViews.toLocaleString() : '—'}
              </p>
              <p className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {stats.globalViews !== null ? 'Live backend active' : 'Analytics offline'}
              </p>
            </div>

            <div className="surface-card p-4">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                <span>Logged Sessions</span>
                <Activity className="w-4 h-4 text-[#A78BFA]" />
              </div>
              <p className="font-display text-2xl font-bold text-white">
                {stats.records.length}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                {stats.cloudConnected ? 'All devices (Supabase)' : 'This browser session log'}
              </p>
            </div>

            <div className="surface-card p-4">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                <span>Locations Seen</span>
                <Globe className="w-4 h-4 text-[#818CF8]" />
              </div>
              <p className="font-display text-2xl font-bold text-white">
                {uniqueCountries || 1}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">Unique regions detected</p>
            </div>

            <div className="surface-card p-4">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                <span>Top Source</span>
                <ExternalLink className="w-4 h-4 text-[#A78BFA]" />
              </div>
              <p className="font-display text-lg font-bold text-white truncate mt-1">
                {topReferrer}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">Referrer attribution</p>
            </div>
          </div>

          {/* Current Visitor Live Detection Card */}
          {stats.currentSession && (
            <div className="rounded-xl p-4 bg-primary/10 border border-primary/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                    Active Session (Live Telemetry)
                  </span>
                </div>
                <p className="text-sm text-white font-medium">
                  {stats.currentSession.city}, {stats.currentSession.country} ·{' '}
                  <span className="text-slate-300">
                    {stats.currentSession.device} ({stats.currentSession.os} /{' '}
                    {stats.currentSession.browser})
                  </span>
                </p>
                <p className="text-xs text-slate-400">
                  Source: <span className="text-slate-200">{stats.currentSession.referrer}</span>
                  {stats.currentSession.isp ? ` · ${stats.currentSession.isp}` : ''}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {stats.currentSession.actions.map((act) => (
                  <span
                    key={act}
                    className="px-2 py-0.5 rounded-md text-[11px] bg-[#070913]/80 border border-white/[0.1] text-indigo-200"
                  >
                    {act}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Recent Visitor Entries Table */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display text-sm font-semibold text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#818CF8]" />
                Recent Visitor Activity
              </h3>
              {!stats.cloudConnected && stats.records.length > 0 && (
                <button
                  type="button"
                  onClick={clearLocalVisitorLogs}
                  className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-rose-400 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Clear local logs
                </button>
              )}
            </div>

            <div className="rounded-xl border border-white/[0.08] overflow-hidden bg-[#080B16]">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-white/[0.08] bg-white/[0.02] text-slate-400">
                      <th className="py-3 px-4 font-medium">When</th>
                      <th className="py-3 px-4 font-medium">Location</th>
                      <th className="py-3 px-4 font-medium">Device</th>
                      <th className="py-3 px-4 font-medium">Referrer</th>
                      <th className="py-3 px-4 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {stats.records.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-8 text-center text-slate-500">
                          No visits logged yet. Reload the page to capture a fresh visit.
                        </td>
                      </tr>
                    ) : (
                      stats.records.slice(0, 15).map((rec) => (
                        <tr
                          key={rec.id}
                          className="hover:bg-white/[0.02] transition-colors"
                        >
                          <td className="py-3 px-4 whitespace-nowrap text-slate-300 font-mono">
                            {formatTimeAgo(rec.timestamp)}
                            {rec.isCurrentSession && (
                              <span className="ml-2 px-1.5 py-0.5 text-[10px] rounded bg-emerald-500/15 text-emerald-300">
                                you
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap text-white">
                            {rec.city}, {rec.country}
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap text-slate-300">
                            <span className="inline-flex items-center gap-1.5">
                              <DeviceIcon device={rec.device} />
                              {rec.os} · {rec.browser}
                            </span>
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap text-indigo-300">
                            {rec.referrer}
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex flex-wrap gap-1 max-w-xs">
                              {rec.actions.map((a) => (
                                <span
                                  key={a}
                                  className="px-1.5 py-0.5 rounded bg-white/[0.05] text-slate-300 text-[10px]"
                                >
                                  {a}
                                </span>
                              ))}
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Cloud Persistence + Microsoft Clarity Setup Toggle */}
          {!stats.cloudConnected && (
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-[#A78BFA] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Enable Cross-Device Visitor History (Supabase + Microsoft Clarity)
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Right now, the global view count works across all visitors, while detailed rows are stored locally. Connect your Supabase project to view every visitor worldwide right here.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSetup((prev) => !prev)}
                  className="btn-outline-dark text-xs px-3.5 py-1.5 shrink-0"
                >
                  {showSetup ? 'Hide Setup' : 'Show 2-Min Setup'}
                </button>
              </div>

              {showSetup && (
                <div className="mt-4 pt-4 border-t border-white/[0.08] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-indigo-300">
                      1. Run this SQL in your Supabase SQL Editor:
                    </span>
                    <button
                      type="button"
                      onClick={handleCopySql}
                      className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white px-2.5 py-1 rounded bg-white/[0.05] border border-white/[0.1]"
                    >
                      {copiedSql ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          Copied SQL
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy SQL
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-3 rounded-lg bg-[#05070F] border border-white/[0.08] text-[11px] font-mono text-slate-300 overflow-x-auto">
                    {SUPABASE_SQL}
                  </pre>
                  <div className="text-xs text-slate-400 space-y-1">
                    <p className="font-mono text-indigo-300">
                      2. Add these variables to your <code>.env</code> (and Vercel/Netlify env vars):
                    </p>
                    <pre className="p-3 rounded-lg bg-[#05070F] border border-white/[0.08] text-[11px] font-mono text-emerald-300 overflow-x-auto">
{`VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
VITE_CLARITY_ID=YOUR_MICROSOFT_CLARITY_ID   # optional for video session replays`}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
