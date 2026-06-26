import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, X, CornerDownLeft } from 'lucide-react';

interface LogLine {
  text: string;
  type: 'input' | 'output' | 'error' | 'success' | 'system';
}

const TerminalView = () => {
  const [history, setHistory] = useState<LogLine[]>([
    { text: 'Welcome to ITZBOBO OS v1.0.0 (Lagos, Nigeria)', type: 'system' },
    { text: 'Type "help" to view a list of available commands.', type: 'system' },
    { text: '', type: 'system' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isMatrixActive, setIsMatrixActive] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history]);

  // Focus input on mount and on terminal container clicks
  useEffect(() => {
    inputRef.current?.focus();
  }, [isMatrixActive]);

  const handleContainerClick = () => {
    if (!isMatrixActive) {
      inputRef.current?.focus();
    }
  };

  // Matrix code rain effect
  useEffect(() => {
    if (!isMatrixActive || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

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
      ctx.fillStyle = 'rgba(7, 10, 22, 0.08)'; // Semi-transparent black background
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#0F0'; // Green text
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

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const commandText = inputVal.trim().toLowerCase();
    setInputVal('');

    if (!commandText) return;

    const newHistory: LogLine[] = [...history, { text: `itzbobo@system:~$ ${inputVal}`, type: 'input' }];

    switch (commandText) {
      case 'help':
        newHistory.push(
          { text: 'Available commands:', type: 'system' },
          { text: '  about    - Who is ITZBOBO?', type: 'system' },
          { text: '  projects - Showcase of my build portfolio', type: 'system' },
          { text: '  skills   - Technical skills & expertise', type: 'system' },
          { text: '  contact  - How to reach me', type: 'system' },
          { text: '  matrix   - Toggle the digital code rain (Matrix style)', type: 'system' },
          { text: '  clear    - Clear terminal logs', type: 'system' }
        );
        break;
      case 'about':
      case 'bio':
        newHistory.push(
          { text: 'Agboola Enoch (Bobo) // Frontend Developer', type: 'success' },
          { text: '-----------------------------------------', type: 'system' },
          { text: 'Based in: Lagos, Nigeria.', type: 'system' },
          { text: 'Objective: I build high-performance, futuristic web apps blending clean code, animations, and premium UI.', type: 'system' },
          { text: 'Focus: Obsessed with cyber-aesthetics, TypeScript, and modern JS frameworks.', type: 'system' }
        );
        break;
      case 'projects':
        newHistory.push(
          { text: 'Featured Work:', type: 'success' },
          { text: '-----------------------------------------', type: 'system' },
          { text: '1. Sociobud (Live)', type: 'system' },
          { text: '   -> AI-powered brand visibility and social media management platform.', type: 'system' },
          { text: '   -> Link: https://sociobud.io', type: 'system' },
          { text: '2. RUNSA Voting System (Live)', type: 'system' },
          { text: '   -> Secure real-time election portal built for Redeemer\'s University students.', type: 'system' },
          { text: '   -> Link: https://voting-frontend-cyan-nine.vercel.app/login', type: 'system' },
          { text: '3. Hostel Complaint System (Live)', type: 'system' },
          { text: '   -> Modern issue tracking and housing management system for Redeemer\'s University.', type: 'system' },
          { text: '   -> Link: https://hostel-complain-app-e7go.vercel.app/login', type: 'system' },
          { text: '4. TechStream E-Commerce (Live)', type: 'system' },
          { text: '   -> Complete store storefront with shopping cart & payment mockups.', type: 'system' },
          { text: '   -> Link: https://techstreamapp.netlify.app/', type: 'system' },
          { text: '5. 3D Igloo Crypto UI (Live)', type: 'system' },
          { text: '   -> 3D web experience built with Three.js / WebGL.', type: 'system' },
          { text: '   -> Link: https://iglooo.netlify.app/', type: 'system' }
        );
        break;
      case 'skills':
        newHistory.push(
          { text: 'Technical Expertise:', type: 'success' },
          { text: '-----------------------------------------', type: 'system' },
          { text: '  [Frontend]  React, Next.js, TypeScript, Tailwind CSS, Three.js (WebGL)', type: 'system' },
          { text: '  [Backend]   Node.js, Express.js, Socket.io (Real-Time WebSockets)', type: 'system' },
          { text: '  [Databases] MongoDB, Prisma ORM, PostgreSQL, Redis Caching, Firebase', type: 'system' },
          { text: '  [DevOps]    Git/GitHub, CI/CD (Vercel, Netlify)', type: 'system' }
        );
        break;
      case 'contact':
        newHistory.push(
          { text: 'Let\'s connect:', type: 'success' },
          { text: '-----------------------------------------', type: 'system' },
          { text: '  Email:    enochbobo28@gmail.com', type: 'system' },
          { text: '  GitHub:   https://github.com/ITZBOBO', type: 'system' },
          { text: '  LinkedIn: https://www.linkedin.com/in/enoch-agboola-239aa1293', type: 'system' },
          { text: '  Twitter:  https://x.com/b0b02824', type: 'system' },
          { text: '  WhatsApp: +2349052548681', type: 'system' }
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
          { text: `Command not found: "${commandText}". Type "help" for a list of available commands.`, type: 'error' }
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
          itzbobo@system:~
        </div>
        <div className="flex items-center gap-1.5 text-primary">
          <TerminalIcon size={12} />
        </div>
      </div>

      {/* Terminal Body */}
      <div className="flex-1 p-4 overflow-y-auto relative flex flex-col min-h-0" ref={containerRef}>
        {/* Dynamic Matrix rain Overlay */}
        {isMatrixActive && (
          <div className="absolute inset-0 z-20 overflow-hidden bg-black">
            <canvas ref={canvasRef} className="w-full h-full block" />
            <div className="absolute top-4 left-4 z-30 bg-black/60 border border-green-500/30 px-3 py-1.5 rounded text-[10px] text-green-500 animate-pulse font-mono font-bold select-none">
              MATRIX STREAM ACTIVE // PRESS ESC TO EXIT
            </div>
          </div>
        )}

        {/* Text History */}
        <div className="space-y-1.5 flex-1 select-text">
          {history.map((line, i) => (
            <div 
              key={i} 
              className={`leading-relaxed whitespace-pre-wrap ${
                line.type === 'input' ? 'text-primary' :
                line.type === 'error' ? 'text-red-400' :
                line.type === 'success' ? 'text-secondary' :
                line.type === 'system' ? 'text-green-400' :
                'text-neutral-300'
              }`}
            >
              {line.text}
            </div>
          ))}
        </div>

        {/* Input line */}
        {!isMatrixActive && (
          <form onSubmit={handleCommand} className="flex items-center gap-1.5 mt-2 shrink-0">
            <span className="text-green-400 select-none shrink-0">itzbobo@system:~$</span>
            <input
              ref={inputRef}
              type="text"
              className="flex-1 bg-transparent border-0 outline-none text-primary caret-primary min-w-0"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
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
