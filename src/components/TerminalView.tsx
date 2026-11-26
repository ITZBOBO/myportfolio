import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, CornerDownLeft } from 'lucide-react';
import { getVisitorStats } from '@/lib/visitorTracker';

interface LogLine {
  text: string;
  type: 'input' | 'output' | 'error' | 'success' | 'system';
}

const AVAILABLE_COMMANDS = [
  'help',
  'about',
  'projects',
  'skills',
  'experience',
  'certs',
  'resume',
  'visitors',
  'contact',
  'matrix',
  'clear',
];

const TerminalView = () => {
  const [history, setHistory] = useState<LogLine[]>([
    { text: 'Welcome to ITZBOBO OS v2.0.26 (Nigeria, WAT UTC+1)', type: 'system' },
    { text: 'Type "help" to view commands (Tab to autocomplete, ↑/↓ for history).', type: 'system' },
    { text: '', type: 'system' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [isMatrixActive, setIsMatrixActive] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history]);

  useEffect(() => {
    inputRef.current?.focus();
  }, [isMatrixActive]);

  const handleContainerClick = () => {
    if (!isMatrixActive) {
      inputRef.current?.focus();
    }
  };

  useEffect(() => {
    if (!isMatrixActive || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || 500;
      canvas.height = canvas.parentElement?.clientHeight || 300;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const katakana = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const alphabet = katakana.split('');

    const fontSize = 14;
    const columns = canvas.width / fontSize;

    const rainDrops: number[] = [];
    for (let x = 0; x < columns; x++) {
      rainDrops[x] = 1;
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(7, 10, 22, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#0F0';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < rainDrops.length; i++) {
        const text = alphabet[Math.floor(Math.random() * alphabet.length)];
        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

        if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          rainDrops[i] = 0;
        }
        rainDrops[i]++;
      }
    };

    const interval = setInterval(draw, 30);

    const handleEscKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMatrixActive(false);
        setHistory(prev => [...prev, { text: 'matrix --exit', type: 'input' }, { text: 'Exited Matrix mode.', type: 'system' }]);
      }
    };
    window.addEventListener('keydown', handleEscKey);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('keydown', handleEscKey);
    };
  }, [isMatrixActive]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const partial = inputVal.trim().toLowerCase();
      if (!partial) return;
      const match = AVAILABLE_COMMANDS.find((cmd) => cmd.startsWith(partial));
      if (match) setInputVal(match);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = historyIndex < cmdHistory.length - 1 ? historyIndex + 1 : historyIndex;
      setHistoryIndex(nextIdx);
      setInputVal(cmdHistory[cmdHistory.length - 1 - nextIdx] || '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInputVal('');
      } else {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInputVal(cmdHistory[cmdHistory.length - 1 - nextIdx] || '');
      }
    }
  };

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const commandText = inputVal.trim().toLowerCase();
    setInputVal('');
    setHistoryIndex(-1);

    if (!commandText) return;

    setCmdHistory((prev) => [...prev, commandText]);
    const newHistory: LogLine[] = [...history, { text: `itzbobo@system:~$ ${inputVal}`, type: 'input' }];

    switch (commandText) {
      case 'help':
        newHistory.push(
          { text: 'Available commands:', type: 'system' },
          { text: '  about      - Profile & summary', type: 'system' },
          { text: '  projects   - Key AI & Full-Stack projects', type: 'system' },
          { text: '  skills     - Technical stack & tools', type: 'system' },
          { text: '  experience - Work, leadership & education', type: 'system' },
          { text: '  certs      - Verified certifications', type: 'system' },
          { text: '  resume     - Open Enoch_Agboola_CV_2026.pdf', type: 'system' },
          { text: '  visitors   - Show live visitor count & recent telemetry logs', type: 'system' },
          { text: '  contact    - Email, GitHub, LinkedIn & WhatsApp', type: 'system' },
          { text: '  matrix     - Toggle digital code rain', type: 'system' },
          { text: '  clear      - Clear terminal logs', type: 'system' }
        );
        break;
      case 'about':
      case 'bio':
        newHistory.push(
          { text: 'Agboola Enoch Aduragbemi // Junior Full-Stack Developer | AI-Integrated Apps', type: 'success' },
          { text: '--------------------------------------------------------------------------', type: 'system' },
          { text: 'Education: BSc in Computer Science, Redeemer\'s University (2026)', type: 'system' },
          { text: 'Focus: Next.js 14, TypeScript, Node.js, PostgreSQL, Prisma & Anthropic Claude API.', type: 'system' },
          { text: 'Highlights: Led backend on RUNSA Digital Voting System (adopted in 2026); solo-built RepoPilot, SocioBud & BOBO AI.', type: 'system' }
        );
        break;
      case 'projects':
        newHistory.push(
          { text: 'Key & Concept Projects:', type: 'success' },
          { text: '-----------------------------------------', type: 'system' },
          { text: '1. RepoPilot (AI GitHub Assistant SaaS)', type: 'system' },
          { text: '   -> Next.js 14, TypeScript, Supabase, Claude API, Octokit OAuth, Commit Scheduler, Stripe.', type: 'system' },
          { text: '   -> Repo: https://github.com/ITZBOBO/RepoPilot', type: 'system' },
          { text: '2. RUNSA Digital Voting System (Adopted by Redeemer\'s University 2026)', type: 'system' },
          { text: '   -> Node.js, Express, PostgreSQL, Prisma, Redis, SHA-256 vote hashing, hash-chain audit log.', type: 'system' },
          { text: '   -> Live: https://voting-frontend-cyan-nine.vercel.app/login', type: 'system' },
          { text: '3. SocioBud (AI Social Media Management SaaS)', type: 'system' },
          { text: '   -> Next.js, Clerk, Supabase PostgreSQL, BullMQ + Upstash Redis, Claude API, 26-screen UI.', type: 'system' },
          { text: '4. BOBO AI (In Progress - AI Research, Coding & Productivity Assistant)', type: 'system' },
          { text: '   -> Claude API, TypeScript, Node.js, Docker, confidence-based contextual memory.', type: 'system' },
          { text: '5. TechStream (https://techstreamapp.netlify.app/) | Heritage Cinema (https://heritage-cinema.vercel.app)', type: 'system' },
          { text: '6. FRZN (https://frzn.netlify.app) | $IGLOO (https://iglooo.netlify.app/)', type: 'system' }
        );
        break;
      case 'skills':
        newHistory.push(
          { text: 'Technical Stack (2026):', type: 'success' },
          { text: '-----------------------------------------', type: 'system' },
          { text: '  [Languages/FE] JavaScript (ES6+), TypeScript, React.js, Next.js 14 (App Router), Tailwind, shadcn/ui', type: 'system' },
          { text: '  [Backend/DB]   Node.js, Express.js, PostgreSQL, Prisma ORM, Supabase, Firebase, BullMQ + Upstash Redis', type: 'system' },
          { text: '  [Security]     JWT Auth, bcrypt, RBAC, SHA-256 Hashing, Zod Validation', type: 'system' },
          { text: '  [State/Data]   Zustand, React Query, Axios with JWT interceptors', type: 'system' },
          { text: '  [AI/Services]  Anthropic Claude API, Clerk, Stripe, Cloudinary, Resend', type: 'system' },
          { text: '  [DevOps/Tools] Git, GitHub, Docker, Vercel, Railway, Netlify, Postman, GSAP', type: 'system' }
        );
        break;
      case 'experience':
        newHistory.push(
          { text: 'Experience & Education:', type: 'success' },
          { text: '-----------------------------------------', type: 'system' },
          { text: '• Backend Lead // RUNSA Digital Voting System (Redeemer\'s University, 2025-2026)', type: 'system' },
          { text: '• Internship Trainee (SIWES), ICT Support // Christopher University (May 2025 - Oct 2025)', type: 'system' },
          { text: '• BSc Computer Science // Redeemer\'s University, Ede, Osun State (2026)', type: 'system' }
        );
        break;
      case 'certs':
        newHistory.push(
          { text: 'Certifications:', type: 'success' },
          { text: '-----------------------------------------', type: 'system' },
          { text: '• Anthropic Claude AI Certificate (Anthropic)', type: 'system' },
          { text: '• Google AI Professional Certificate & Google AI Essentials (Coursera / Google)', type: 'system' },
          { text: '• Meta Front-End Developer Certificate (Coursera / Meta)', type: 'system' },
          { text: '• Programming with JavaScript (Coursera / Meta)', type: 'system' }
        );
        break;
      case 'resume':
      case 'cv':
        newHistory.push({ text: 'Opening Enoch_Agboola_CV_2026.pdf in a new tab...', type: 'success' });
        window.open('/Enoch_Agboola_CV_2026.pdf', '_blank', 'noopener,noreferrer');
        break;
      case 'visitors':
      case 'logs':
      case 'analytics': {
        const stats = getVisitorStats();
        const viewLabel = stats.globalViews !== null ? stats.globalViews.toLocaleString() : 'Unavailable';
        newHistory.push(
          { text: `Visitor Telemetry // Total Visits: ${viewLabel} (${stats.cloudConnected ? 'Supabase Sync' : 'Abacus Live Counter'})`, type: 'success' },
          { text: '------------------------------------------------------------------', type: 'system' }
        );
        if (stats.records.length === 0) {
          newHistory.push({ text: '  No visitor sessions recorded yet.', type: 'system' });
        } else {
          stats.records.slice(0, 6).forEach((r, idx) => {
            const when = new Date(r.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            newHistory.push({
              text: `  ${idx + 1}. [${when}] ${r.city}, ${r.country} | ${r.device} (${r.os}/${r.browser}) | src: ${r.referrer}`,
              type: 'system',
            });
          });
        }
        newHistory.push({ text: 'Tip: Press Ctrl+Shift+A or open /?analytics=1 for the private activity modal.', type: 'output' });
        break;
      }
      case 'contact':
        newHistory.push(
          { text: 'Let\'s connect:', type: 'success' },
          { text: '-----------------------------------------', type: 'system' },
          { text: '  Email:    enochbobo28@gmail.com', type: 'system' },
          { text: '  Phone/WA: +234 905 254 8681', type: 'system' },
          { text: '  GitHub:   https://github.com/ITZBOBO', type: 'system' },
          { text: '  LinkedIn: https://www.linkedin.com/in/enoch-agboola-239aa1293', type: 'system' }
        );
        break;
      case 'clear':
        setHistory([]);
        return;
      case 'matrix':
        setIsMatrixActive(true);
        return;
      default:
        newHistory.push(
          { text: `Command not found: "${commandText}". Type "help" for available commands.`, type: 'error' }
        );
    }

    setHistory(newHistory);
  };

  return (
    <div 
      className="w-full max-w-sm sm:max-w-md md:max-w-lg mx-auto bg-black/80 backdrop-blur-xl border border-primary/30 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(6,182,212,0.15)] flex flex-col h-[400px] relative font-mono text-xs text-neutral-300 transition-all duration-300"
      onClick={handleContainerClick}
    >
      {/* Terminal Title Bar */}
      <div className="bg-neutral-900 px-4 py-3 flex items-center justify-between border-b border-primary/10 shrink-0">
        <div className="flex gap-1.5 shrink-0">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
        </div>
        <div className="text-[10px] text-muted-foreground select-none truncate px-4">
          itzbobo@system:~ (v2.0.26)
        </div>
        <div className="flex items-center gap-1.5 text-primary">
          <TerminalIcon size={12} />
        </div>
      </div>

      {/* Terminal Body */}
      <div className="flex-1 p-4 overflow-y-auto relative flex flex-col min-h-0" ref={containerRef}>
        {isMatrixActive && (
          <div className="absolute inset-0 z-20 overflow-hidden bg-black">
            <canvas ref={canvasRef} className="w-full h-full block" />
            <div className="absolute top-4 left-4 z-30 bg-black/60 border border-green-500/30 px-3 py-1.5 rounded text-[10px] text-green-500 animate-pulse font-mono font-bold select-none">
              MATRIX STREAM ACTIVE // PRESS ESC TO EXIT
            </div>
          </div>
        )}

        <div className="space-y-1.5 flex-1 select-text">
          {history.map((line, i) => (
            <div 
              key={i} 
              className={`leading-relaxed whitespace-pre-wrap ${
                line.type === 'input' ? 'text-primary' :
                line.type === 'error' ? 'text-red-400' :
                line.type === 'success' ? 'text-secondary font-semibold' :
                line.type === 'system' ? 'text-green-400' :
                'text-neutral-300'
              }`}
            >
              {line.text}
            </div>
          ))}
        </div>

        {!isMatrixActive && (
          <form onSubmit={handleCommand} className="flex items-center gap-1.5 mt-2 shrink-0">
            <span className="text-green-400 select-none shrink-0">itzbobo@system:~$</span>
            <input
              ref={inputRef}
              type="text"
              className="flex-1 bg-transparent border-0 outline-none text-primary caret-primary min-w-0"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
            />
            <button type="submit" className="text-muted-foreground hover:text-primary transition-colors cursor-pointer shrink-0">
              <CornerDownLeft size={12} />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default TerminalView;
