import { useState, useEffect } from 'react';
import {
  Code2,
  GitCommitHorizontal,
  Award,
  GraduationCap,
  Terminal,
  FileText,
} from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import TerminalView from './TerminalView';
import { trackVisitorAction } from '@/lib/visitorTracker';

const AboutSection = () => {
  const [commitCount, setCommitCount] = useState<string>('1k+');
  const [terminalOpen, setTerminalOpen] = useState(false);

  useEffect(() => {
    const fetchCommits = async () => {
      try {
        const res = await fetch('https://api.github.com/search/commits?q=author:ITZBOBO');
        if (res.ok) {
          const data = await res.json();
          if (typeof data.total_count === 'number' && data.total_count > 0) {
            setCommitCount(`${data.total_count.toLocaleString()}+`);
          }
        }
      } catch {
        // Keep clean fallback when offline or rate-limited
      }
    };
    fetchCommits();
  }, []);

  const stats = [
    {
      icon: Code2,
      value: '8+',
      label: 'Shipped & Concept Projects',
    },
    {
      icon: GitCommitHorizontal,
      value: commitCount,
      label: 'GitHub Commits',
    },
    {
      icon: Award,
      value: '4',
      label: 'AI & Dev Certifications',
    },
    {
      icon: GraduationCap,
      value: '2026',
      label: 'BSc Computer Science',
    },
  ];

  return (
    <section id="about" className="section-band py-20 lg:py-24">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Bio Column */}
          <div className="lg:col-span-6">
            <div className="eyebrow-pill mb-4">ABOUT ME</div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-[1.18] mb-5">
              I&apos;m passionate about creating digital solutions
            </h2>

            <p className="text-slate-400 text-base leading-relaxed mb-4">
              I&apos;m Agboola Enoch Aduragbemi, a full-stack developer based in
              Nigeria (WAT, UTC+1) graduating with a BSc in Computer Science
              from Redeemer&apos;s University in 2026.
            </p>
            <p className="text-slate-400 text-base leading-relaxed mb-8">
              I led backend architecture and built the frontend for the{' '}
              <span className="text-slate-200 font-medium">
                RUNSA Digital Voting System
              </span>{' '}
              (adopted by Redeemer&apos;s University in 2026), and solo-built AI
              SaaS platforms including{' '}
              <span className="text-slate-200 font-medium">RepoPilot</span>,{' '}
              <span className="text-slate-200 font-medium">SocioBud</span>, and{' '}
              <span className="text-slate-200 font-medium">BOBO AI</span>.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/Enoch_Agboola_CV_2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackVisitorAction('Viewed Full CV')}
                className="btn-outline-dark"
              >
                <FileText className="w-4 h-4 text-[#818CF8]" />
                View Full CV
              </a>
              <button
                type="button"
                onClick={() => {
                  trackVisitorAction('Opened Terminal');
                  setTerminalOpen(true);
                }}
                className="btn-outline-dark"
              >
                <Terminal className="w-4 h-4 text-[#A78BFA]" />
                Interactive Terminal
              </button>
            </div>
          </div>

          {/* Right 2x2 Stats Grid with Crisp Hairline Dividers */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 border border-white/[0.08] rounded-2xl bg-[#090D1A]/70 overflow-hidden">
              {stats.map((stat, idx) => {
                const Icon = stat.icon;
                const borderClasses = [
                  'sm:border-r border-b border-white/[0.08]',
                  'border-b border-white/[0.08]',
                  'sm:border-r border-b sm:border-b-0 border-white/[0.08]',
                  '',
                ][idx];

                return (
                  <div
                    key={stat.label}
                    className={`p-7 sm:p-8 flex items-center gap-4 hover:bg-white/[0.02] transition-colors ${borderClasses}`}
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] flex items-center justify-center shrink-0 shadow-[0_8px_20px_-6px_rgba(99,102,241,0.55)]">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-display text-2xl sm:text-3xl font-bold text-white leading-none mb-1.5">
                        {stat.value}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-400">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Optional Interactive Terminal Dialog for Developers/Recruiters */}
      <Dialog open={terminalOpen} onOpenChange={setTerminalOpen}>
        <DialogContent className="max-w-xl bg-transparent border-none p-0 shadow-none">
          <DialogTitle className="sr-only">Interactive Developer Terminal</DialogTitle>
          <TerminalView />
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default AboutSection;
