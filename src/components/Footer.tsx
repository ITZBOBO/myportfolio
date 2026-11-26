import { useState, useEffect } from 'react';
import {
  getVisitorStats,
  subscribeVisitorUpdates,
  type VisitorStats,
} from '@/lib/visitorTracker';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [stats, setStats] = useState<VisitorStats>(() => getVisitorStats());

  useEffect(() => {
    setStats(getVisitorStats());
    return subscribeVisitorUpdates(() => setStats(getVisitorStats()));
  }, []);

  const visits = stats.globalViews;

  return (
    <footer className="bg-[#070913] border-t border-white/[0.06]">
      <div className="container mx-auto py-6">
        {/* Quiet, minimal portfolio metadata above copyright — hidden gracefully if analytics is unavailable */}
        {typeof visits === 'number' && visits > 0 && (
          <div className="pb-4 mb-4 border-b border-white/[0.05] flex justify-center sm:justify-start">
            <p className="text-xs text-slate-400 tracking-wide">
              <span className="text-slate-300 font-medium">Portfolio activity</span>
              <span className="mx-2 text-slate-600" aria-hidden="true">
                ·
              </span>
              <span className="tabular-nums text-slate-200 font-medium">
                {visits.toLocaleString()} {visits === 1 ? 'visit' : 'visits'}
              </span>
            </p>
          </div>
        )}

        {/* Existing Copyright Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {currentYear} Agboola Enoch. All rights reserved.</p>
          <p>
            Built with <span className="text-slate-300">React</span> &amp;{' '}
            <span className="text-slate-300">TypeScript</span> · Available for
            remote work
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
