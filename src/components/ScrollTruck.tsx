import React, { useState, useEffect, useRef } from 'react';

const messages = [
  "Initiating drive sequence... itzbobo.dev is online!",
  "Accessing bio... Agboola Enoch (Bobo) is at the wheel.",
  "Scanning code... Sociobud is running smoothly.",
  "Performance load check: technical engines at maximum output.",
  "Destination reached! Drop a message, let's build something."
];

const playBubbleSound = () => {
  const isSound = localStorage.getItem('sound-preset') === 'enabled';
  if (!isSound) return;
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    // Gentle double-tone notification pop sound
    osc.frequency.setValueAtTime(600, ctx.currentTime);
    osc.frequency.setValueAtTime(900, ctx.currentTime + 0.07);
    
    gain.gain.setValueAtTime(0.015, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.2);
  } catch (e) {}
};

const ScrollTruck = () => {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [activeMsgIdx, setActiveMsgIdx] = useState(-1);
  const [currentMessage, setCurrentMessage] = useState('');
  const [showBubble, setShowBubble] = useState(false);
  
  const scrollTimeoutRef = useRef<number | null>(null);
  const bubbleTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? scrollTop / docHeight : 0;
      
      setScrollPercent(pct);
      setIsScrolling(true);

      // Stop wheel spin after scroll stops
      if (scrollTimeoutRef.current) {
        window.clearTimeout(scrollTimeoutRef.current);
      }
      scrollTimeoutRef.current = window.setTimeout(() => {
        setIsScrolling(false);
      }, 150) as unknown as number;

      // Section trigger mapping
      let idx = 0;
      if (pct < 0.15) {
        idx = 0;
      } else if (pct >= 0.15 && pct < 0.45) {
        idx = 1;
      } else if (pct >= 0.45 && pct < 0.70) {
        idx = 2;
      } else if (pct >= 0.70 && pct < 0.88) {
        idx = 3;
      } else {
        idx = 4;
      }

      // Check if entering a new section
      if (idx !== activeMsgIdx) {
        setActiveMsgIdx(idx);
        setCurrentMessage(messages[idx]);
        setShowBubble(true);
        playBubbleSound();

        // Auto fade out dialog bubble after 3.5s
        if (bubbleTimeoutRef.current) {
          window.clearTimeout(bubbleTimeoutRef.current);
        }
        bubbleTimeoutRef.current = window.setTimeout(() => {
          setShowBubble(false);
        }, 3500) as unknown as number;
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutRef.current) window.clearTimeout(scrollTimeoutRef.current);
      if (bubbleTimeoutRef.current) window.clearTimeout(bubbleTimeoutRef.current);
    };
  }, [activeMsgIdx]);

  return (
    <div 
      className="fixed right-6 xl:right-12 z-40 hidden lg:flex flex-col items-center select-none pointer-events-none transition-all duration-75 ease-out"
      style={{
        top: `calc(10vh + ${scrollPercent * 70}vh)`,
        transform: 'translateY(-50%)'
      }}
    >
      {/* Speech Bubble Dialog (Placed to the left of the vertical truck path) */}
      <div 
        className={`absolute right-36 w-44 bg-black/90 border border-primary/40 rounded-xl px-3 py-2 shadow-[0_0_20px_hsl(var(--primary)/0.15)] flex flex-col items-center justify-center transition-all duration-300 relative ${
          showBubble ? 'opacity-100 scale-100 translate-x-0' : 'opacity-0 scale-95 translate-x-4 pointer-events-none'
        }`}
      >
        <p className="font-mono text-[10px] text-neutral-200 leading-tight text-center">
          {currentMessage}
        </p>
        {/* Pointer arrow pointing right to the truck */}
        <div className="absolute right-[-5px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-black border-r border-t border-primary/40 rotate-45" />
      </div>

      {/* 3D solid CSS Cybertruck model container */}
      <div className="w-[120px] h-[70px] flex items-center justify-center relative perspective-[800px]">
        <div 
          className="w-[100px] h-[30px] relative transition-transform duration-100"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateX(18deg) rotateY(${-40 + Math.sin(scrollPercent * Math.PI) * 12}deg) rotateZ(0deg)`
          }}
        >
          {/* Chassis Panels */}
          
          {/* Left Side (Outermost towards viewer) */}
          <div 
            className="absolute inset-0 bg-gradient-to-b from-neutral-500 to-neutral-750 border border-neutral-400/20"
            style={{
              transform: 'translateZ(16px)',
              clipPath: 'polygon(0% 70%, 10% 50%, 55% 15%, 85% 23%, 100% 28%, 100% 70%, 82% 70%, 80% 50%, 72% 70%, 34% 70%, 32% 50%, 24% 70%)'
            }}
          />
          
          {/* Right Side (Innermost) */}
          <div 
            className="absolute inset-0 bg-gradient-to-b from-neutral-650 to-neutral-850 border border-neutral-550/20"
            style={{
              transform: 'translateZ(-16px) rotateY(180deg)',
              clipPath: 'polygon(0% 70%, 10% 50%, 55% 15%, 85% 23%, 100% 28%, 100% 70%, 82% 70%, 80% 50%, 72% 70%, 34% 70%, 32% 50%, 24% 70%)'
            }}
          />

          {/* Hood */}
          <div 
            className="absolute bg-neutral-550 border border-neutral-450/20"
            style={{
              width: '20px',
              height: '32px',
              left: '83px',
              top: '6.5px',
              transform: 'rotateX(90deg) rotateY(-18deg) translateZ(10px)',
              transformOrigin: 'left center'
            }}
          />

          {/* Windshield */}
          <div 
            className="absolute bg-neutral-900 border border-neutral-750/30 opacity-95"
            style={{
              width: '38px',
              height: '32px',
              left: '52px',
              top: '3px',
              transform: 'rotateX(90deg) rotateY(-12deg) translateZ(14px)',
              transformOrigin: 'left center'
            }}
          />

          {/* Roof/Bed Slope */}
          <div 
            className="absolute bg-neutral-650 border border-neutral-550/20"
            style={{
              width: '46px',
              height: '32px',
              left: '8px',
              top: '12px',
              transform: 'rotateX(90deg) rotateY(16deg) translateZ(14px)',
              transformOrigin: 'left center'
            }}
          />

          {/* Front Bumper Nose */}
          <div 
            className="absolute bg-neutral-750 border border-neutral-650/30"
            style={{
              width: '32px',
              height: '7px',
              left: '84px',
              top: '21px',
              transform: 'rotateY(90deg) translateZ(16px)'
            }}
          />

          {/* Front LED Lightbar Headlight strip (Glowing White/Cyan) */}
          <div 
            className="absolute bg-white shadow-[0_0_8px_#fff]"
            style={{
              width: '32px',
              height: '2px',
              left: '84px',
              top: '20px',
              transform: 'rotateY(90deg) translateZ(16.2px)'
            }}
          />

          {/* Tailgate Back */}
          <div 
            className="absolute bg-neutral-850 border border-neutral-800"
            style={{
              width: '32px',
              height: '7px',
              left: '-16px',
              top: '21px',
              transform: 'rotateY(90deg) translateZ(0px)'
            }}
          />

          {/* Tail Light Red Strip (Glowing Red) */}
          <div 
            className="absolute bg-red-600 shadow-[0_0_6px_rgba(239,68,68,0.8)]"
            style={{
              width: '32px',
              height: '2px',
              left: '-16px',
              top: '20px',
              transform: 'rotateY(90deg) translateZ(0.2px)'
            }}
          />

          {/* Wheels (4 identical styled circles, spinning while scrolling) */}
          
          {/* Front Left Wheel */}
          <div 
            className={`absolute w-7 h-7 rounded-full bg-neutral-900 border-2 border-neutral-700 flex items-center justify-center ${isScrolling ? 'spin-wheel' : ''}`}
            style={{
              left: '69px',
              top: '11px',
              transform: 'translateZ(17px)',
              transformStyle: 'preserve-3d'
            }}
          >
            <div className="w-1.5 h-6 bg-neutral-750 rounded-full" />
            <div className="w-6 h-1.5 bg-neutral-755 rounded-full absolute" />
            <div className="w-2.5 h-2.5 rounded-full bg-neutral-600 border border-neutral-450 absolute" />
          </div>

          {/* Rear Left Wheel */}
          <div 
            className={`absolute w-7 h-7 rounded-full bg-neutral-900 border-2 border-neutral-700 flex items-center justify-center ${isScrolling ? 'spin-wheel' : ''}`}
            style={{
              left: '14px',
              top: '11px',
              transform: 'translateZ(17px)',
              transformStyle: 'preserve-3d'
            }}
          >
            <div className="w-1.5 h-6 bg-neutral-750 rounded-full" />
            <div className="w-6 h-1.5 bg-neutral-755 rounded-full absolute" />
            <div className="w-2.5 h-2.5 rounded-full bg-neutral-600 border border-neutral-450 absolute" />
          </div>

          {/* Front Right Wheel */}
          <div 
            className={`absolute w-7 h-7 rounded-full bg-neutral-900 border-2 border-neutral-700 flex items-center justify-center ${isScrolling ? 'spin-wheel' : ''}`}
            style={{
              left: '69px',
              top: '11px',
              transform: 'translateZ(-17px) rotateY(180deg)',
              transformStyle: 'preserve-3d'
            }}
          >
            <div className="w-1.5 h-6 bg-neutral-750 rounded-full" />
            <div className="w-6 h-1.5 bg-neutral-755 rounded-full absolute" />
            <div className="w-2.5 h-2.5 rounded-full bg-neutral-600 border border-neutral-450 absolute" />
          </div>

          {/* Rear Right Wheel */}
          <div 
            className={`absolute w-7 h-7 rounded-full bg-neutral-900 border-2 border-neutral-700 flex items-center justify-center ${isScrolling ? 'spin-wheel' : ''}`}
            style={{
              left: '14px',
              top: '11px',
              transform: 'translateZ(-17px) rotateY(180deg)',
              transformStyle: 'preserve-3d'
            }}
          >
            <div className="w-1.5 h-6 bg-neutral-750 rounded-full" />
            <div className="w-6 h-1.5 bg-neutral-755 rounded-full absolute" />
            <div className="w-2.5 h-2.5 rounded-full bg-neutral-600 border border-neutral-450 absolute" />
          </div>

        </div>
      </div>

      {/* Styled animation declarations for wheel spinning */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .spin-wheel {
          animation: spin 0.5s linear infinite;
        }
        /* Custom transform origins to prevent wheel eccentric wobble */
        .spin-wheel {
          transform-origin: 50% 50%;
        }
      `}</style>
    </div>
  );
};

export default ScrollTruck;
