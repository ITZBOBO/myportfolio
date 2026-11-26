import { useEffect, useState } from 'react';
import { Command } from 'cmdk';
import {
  Search,
  Home,
  User,
  Cpu,
  FolderKanban,
  Image as ImageIcon,
  Briefcase,
  Mail,
  Download,
  FileText,
  Copy,
  Check,
  Calendar,
  Github,
  Linkedin,
  Terminal,
  Activity,
  Sparkles,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import { trackVisitorAction } from '@/lib/visitorTracker';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenAnalytics: () => void;
  onOpenBoboAI: () => void;
}

export const CommandPalette = ({
  open,
  onOpenChange,
  onOpenAnalytics,
  onOpenBoboAI,
}: CommandPaletteProps) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === 'Escape' && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  // Lock body scroll when open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  const jumpTo = (hash: string) => {
    onOpenChange(false);
    const el = document.querySelector(hash);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.hash = hash;
    }
  };

  const openExternal = (url: string, label?: string) => {
    onOpenChange(false);
    if (label) trackVisitorAction(label);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('enochbobo28@gmail.com');
      setCopiedEmail(true);
      toast.success('Copied enochbobo28@gmail.com to clipboard');
      trackVisitorAction('Copied Email');
      setTimeout(() => {
        setCopiedEmail(false);
        onOpenChange(false);
      }, 650);
    } catch {
      window.location.href = 'mailto:enochbobo28@gmail.com';
    }
  };

  const downloadCV = () => {
    onOpenChange(false);
    trackVisitorAction('Downloaded CV');
    const a = document.createElement('a');
    a.href = '/Enoch_Agboola_CV_2026.pdf';
    a.download = 'Enoch_Agboola_CV_2026.pdf';
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const itemClass =
    'flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-300 cursor-pointer transition-colors aria-selected:bg-primary/20 aria-selected:text-white hover:bg-white/[0.05]';

  return (
    <div
      className="fixed inset-0 z-[110] flex items-start justify-center pt-[14vh] px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
    >
      <div
        className="absolute inset-0 bg-[#05070F]/80 backdrop-blur-md"
        onClick={() => onOpenChange(false)}
      />

      <Command
        className="relative z-10 w-full max-w-xl rounded-2xl bg-[#0B0F1F]/95 border border-white/[0.12] shadow-[0_24px_80px_rgba(0,0,0,0.8)] overflow-hidden"
        label="Portfolio Command Menu"
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.08] bg-[#080B16]">
          <Search className="w-4 h-4 text-[#818CF8] shrink-0" />
          <Command.Input
            autoFocus
            placeholder="Search sections, projects, CV, or quick actions..."
            className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-500 outline-none"
          />
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-white/[0.06]"
            aria-label="Close command palette"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <Command.List className="max-h-[380px] overflow-y-auto p-2.5 space-y-3">
          <Command.Empty className="py-10 text-center text-sm text-slate-500">
            No matching command found.
          </Command.Empty>

          <Command.Group
            heading="Quick Actions"
            className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:text-slate-500"
          >
            <Command.Item onSelect={downloadCV} className={itemClass}>
              <span className="flex items-center gap-2.5">
                <Download className="w-4 h-4 text-[#818CF8]" />
                Download 2026 CV (PDF)
              </span>
              <span className="text-[11px] font-mono text-slate-500">PDF</span>
            </Command.Item>

            <Command.Item
              onSelect={() => openExternal('/Enoch_Agboola_CV_2026.pdf', 'Viewed Full CV')}
              className={itemClass}
            >
              <span className="flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-[#818CF8]" />
                View CV in Browser
              </span>
              <span className="text-[11px] font-mono text-slate-500">Tab</span>
            </Command.Item>

            <Command.Item onSelect={() => void copyEmail()} className={itemClass}>
              <span className="flex items-center gap-2.5">
                {copiedEmail ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4 text-[#A78BFA]" />
                )}
                Copy Email Address
              </span>
              <span className="text-[11px] font-mono text-slate-500">
                enochbobo28@gmail.com
              </span>
            </Command.Item>

            <Command.Item
              onSelect={() => {
                onOpenChange(false);
                onOpenBoboAI();
              }}
              className={itemClass}
            >
              <span className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-[#A78BFA]" />
                Ask Bobo&apos;s AI Companion
              </span>
              <span className="text-[11px] font-mono text-slate-500">3D AI</span>
            </Command.Item>

            <Command.Item
              onSelect={() =>
                openExternal('https://calendly.com/enochbobo28/30min', 'Opened Calendly')
              }
              className={itemClass}
            >
              <span className="flex items-center gap-2.5">
                <Calendar className="w-4 h-4 text-[#818CF8]" />
                Book a 30-Minute Intro Call
              </span>
              <span className="text-[11px] font-mono text-slate-500">Calendly</span>
            </Command.Item>
          </Command.Group>

          <Command.Group
            heading="Navigate"
            className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:text-slate-500"
          >
            {[
              { label: 'Home', hash: '#home', icon: Home },
              { label: 'About Me & Stats', hash: '#about', icon: User },
              { label: 'Technical Skills', hash: '#skills', icon: Cpu },
              { label: 'Featured Projects', hash: '#projects', icon: FolderKanban },
              { label: 'Visual Gallery', hash: '#gallery', icon: ImageIcon },
              { label: 'Experience & Education', hash: '#experience', icon: Briefcase },
              { label: 'Contact & Hire Me', hash: '#contact', icon: Mail },
            ].map(({ label, hash, icon: Icon }) => (
              <Command.Item
                key={hash}
                onSelect={() => jumpTo(hash)}
                className={itemClass}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 text-slate-400" />
                  {label}
                </span>
                <span className="text-[11px] font-mono text-slate-600">{hash}</span>
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group
            heading="Links & Tools"
            className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:text-slate-500"
          >
            <Command.Item
              onSelect={() => openExternal('https://github.com/ITZBOBO', 'Opened GitHub')}
              className={itemClass}
            >
              <span className="flex items-center gap-2.5">
                <Github className="w-4 h-4 text-slate-300" />
                GitHub (@ITZBOBO)
              </span>
            </Command.Item>

            <Command.Item
              onSelect={() =>
                openExternal(
                  'https://www.linkedin.com/in/enoch-agboola-239aa1293',
                  'Opened LinkedIn'
                )
              }
              className={itemClass}
            >
              <span className="flex items-center gap-2.5">
                <Linkedin className="w-4 h-4 text-slate-300" />
                LinkedIn Profile
              </span>
            </Command.Item>

            <Command.Item
              onSelect={() => {
                onOpenChange(false);
                window.dispatchEvent(new Event('open-bobo-terminal'));
              }}
              className={itemClass}
            >
              <span className="flex items-center gap-2.5">
                <Terminal className="w-4 h-4 text-[#818CF8]" />
                Launch Interactive Terminal
              </span>
            </Command.Item>

            <Command.Item
              onSelect={() => {
                onOpenChange(false);
                onOpenAnalytics();
              }}
              className={itemClass}
            >
              <span className="flex items-center gap-2.5">
                <Activity className="w-4 h-4 text-emerald-400" />
                Portfolio Activity Details
              </span>
              <span className="text-[11px] font-mono text-slate-500">Ctrl+Shift+A</span>
            </Command.Item>
          </Command.Group>
        </Command.List>

        <div className="px-4 py-2.5 border-t border-white/[0.08] bg-[#080B16] flex items-center justify-between text-[11px] text-slate-500 font-mono">
          <span>↑↓ navigate · ↵ select</span>
          <span>ESC to close</span>
        </div>
      </Command>
    </div>
  );
};
