import { useState, useEffect, useRef } from 'react';

const messages = [
  "itzbobo.dev is online.",
  "Agboola Enoch — BSc CS '26.",
  "RepoPilot, RUNSA & SocioBud running.",
  "Next.js · PostgreSQL · Claude API.",
  "Arrived. Grab the CV or say hi."
];

const playBubbleSound = () => {
  if (localStorage.getItem('sound-preset') !== 'enabled') return;
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, ctx.currentTime);
    osc.frequency.setValueAtTime(900, ctx.currentTime + 0.07);
    gain.gain.setValueAtTime(0.012, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.2);
  } catch (e) {}
};

export const CAR_STORAGE_KEY = 'scroll-car';
export const CAR_TOGGLE_EVENT = 'scroll-car-toggle';

const ScrollTruck = () => {
  const [enabled, setEnabled] = useState(() => localStorage.getItem(CAR_STORAGE_KEY) !== 'hidden');
  const [scrollPercent, setScrollPercent] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [scrollDir, setScrollDir] = useState<'down' | 'up'>('down');
  const [activeMsgIdx, setActiveMsgIdx] = useState(-1);
  const [showBubble, setShowBubble] = useState(false);

  const lastScrollTopRef = useRef(0);
  const scrollTimeoutRef = useRef<number | null>(null);
  const bubbleTimeoutRef = useRef<number | null>(null);

  // Listen for the toggle in the customizer panel
  useEffect(() => {
    const onToggle = () => setEnabled(localStorage.getItem(CAR_STORAGE_KEY) !== 'hidden');
    window.addEventListener(CAR_TOGGLE_EVENT, onToggle);
    return () => window.removeEventListener(CAR_TOGGLE_EVENT, onToggle);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      if (Math.abs(scrollTop - lastScrollTopRef.current) > 2) {
        setScrollDir(scrollTop >= lastScrollTopRef.current ? 'down' : 'up');
        lastScrollTopRef.current = scrollTop;
      }

      setScrollPercent(pct);
      setIsScrolling(true);

      if (scrollTimeoutRef.current) window.clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = window.setTimeout(() => setIsScrolling(false), 200);

      const idx = pct < 0.15 ? 0 : pct < 0.42 ? 1 : pct < 0.68 ? 2 : pct < 0.9 ? 3 : 4;

      if (idx !== activeMsgIdx) {
        setActiveMsgIdx(idx);
        // Skip the bubble on first load — only talk once the visitor starts moving
        if (activeMsgIdx !== -1) {
          setShowBubble(true);
          playBubbleSound();
          if (bubbleTimeoutRef.current) window.clearTimeout(bubbleTimeoutRef.current);
          bubbleTimeoutRef.current = window.setTimeout(() => setShowBubble(false), 2400);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutRef.current) window.clearTimeout(scrollTimeoutRef.current);
      if (bubbleTimeoutRef.current) window.clearTimeout(bubbleTimeoutRef.current);
    };
  }, [activeMsgIdx, enabled]);

  if (!enabled) return null;

  const spinClass = isScrolling ? (scrollDir === 'down' ? 'car-wheel-spin' : 'car-wheel-spin-rev') : '';

  return (
    <>
      {/* Hairline progress track */}
      <div className="fixed right-6 xl:right-8 top-[16vh] bottom-[16vh] w-px bg-primary/10 z-30 hidden lg:block pointer-events-none">
        <div
          className="w-full bg-primary/50 transition-[height] duration-150"
          style={{ height: `${scrollPercent * 100}%` }}
        />
      </div>

      {/* Car + bubble */}
      <div
        className="fixed right-2 xl:right-4 z-40 hidden lg:flex items-center select-none pointer-events-none"
        style={{
          top: `calc(16vh + ${scrollPercent * 68}vh)`,
          transform: 'translateY(-50%)',
        }}
      >
        {/* Compact bubble */}
        <div
          className={`mr-2 max-w-[150px] bg-background/90 backdrop-blur border border-primary/25 rounded-md px-2 py-1 transition-all duration-300 ${
            showBubble ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
          }`}
        >
          <p className="font-mono text-[9px] text-muted-foreground leading-snug">
            {activeMsgIdx >= 0 ? messages[activeMsgIdx] : ''}
          </p>
        </div>

        {/* Small, quiet car — dims when idle */}
        <div
          className={`w-[56px] h-[28px] transition-all duration-300 ${
            isScrolling ? 'opacity-90' : 'opacity-40'
          }`}
          style={{ transform: isScrolling ? `rotate(${scrollDir === 'down' ? -1.5 : 1.5}deg)` : 'none' }}
        >
          <svg viewBox="0 0 160 80" className="w-full h-full overflow-visible" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="carBody" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
            </defs>

            {/* Body */}
            <polygon points="14,36 76,14 146,34 148,50 12,50" fill="url(#carBody)" />
            {/* Roof accent */}
            <polyline
              points="14,36 76,14 146,34"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.7"
            />
            {/* Window */}
            <polygon points="48,27 76,17 116,30 112,36 46,36" fill="#0b1120" opacity="0.85" />
            {/* Skirt */}
            <polygon
              points="10,50 22,50 27,40 49,40 54,50 102,50 107,40 129,40 134,50 150,50 147,55 12,55"
              fill="#1e293b"
            />
            {/* Lights */}
            <rect x="11" y="37" width="3" height="8" rx="1" fill="#ef4444" opacity="0.8" />
            <rect x="145" y="35" width="3.5" height="5" rx="1" fill="hsl(var(--primary))" />

            {/* Wheels */}
            {[38, 118].map((cx) => (
              <g key={cx} transform={`translate(${cx}, 52)`}>
                <g className={spinClass}>
                  <circle r="12" fill="#0b1120" stroke="#334155" strokeWidth="2" />
                  <circle r="6.5" fill="none" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeDasharray="5 3" opacity="0.8" />
                  <circle r="2.5" fill="#64748b" />
                </g>
              </g>
            ))}
          </svg>
        </div>
      </div>

      <style>{`
        @keyframes carWheelSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .car-wheel-spin { animation: carWheelSpin 0.5s linear infinite; }
        .car-wheel-spin-rev { animation: carWheelSpin 0.5s linear infinite reverse; }
      `}</style>
    </>
  );
};

export default ScrollTruck;
