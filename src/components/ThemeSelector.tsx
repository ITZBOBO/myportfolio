import React, { useState, useEffect } from 'react';
import { Palette, Volume2, VolumeX, Car } from 'lucide-react';
import { CAR_STORAGE_KEY, CAR_TOGGLE_EVENT } from './ScrollTruck';

type Theme = 'navy' | 'matrix' | 'sunset' | 'purple';

const themes: { id: Theme; name: string; color: string; hover: string }[] = [
  { id: 'navy', name: 'Cyber Navy', color: 'bg-cyan-500', hover: 'hover:ring-cyan-400' },
  { id: 'matrix', name: 'Matrix Green', color: 'bg-green-500', hover: 'hover:ring-green-400' },
  { id: 'sunset', name: 'Neon Sunset', color: 'bg-amber-500', hover: 'hover:ring-amber-400' },
  { id: 'purple', name: 'Toxic Purple', color: 'bg-purple-500', hover: 'hover:ring-purple-400' }
];

// Programmatic Audio Synthesizer (No assets to download, 100% lightweight & offline-ready)
const playClickSound = () => {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1000, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.04);
    
    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.04);
  } catch (e) {
    console.error('Audio synthesizer error:', e);
  }
};

const playBeepSound = () => {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5 note
    osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.06); // G5 note
    
    gain.gain.setValueAtTime(0.02, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  } catch (e) {}
};

const ThemeSelector = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTheme, setActiveTheme] = useState<Theme>('navy');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [carEnabled, setCarEnabled] = useState(() => localStorage.getItem(CAR_STORAGE_KEY) !== 'hidden');

  const toggleCar = () => {
    const next = !carEnabled;
    setCarEnabled(next);
    localStorage.setItem(CAR_STORAGE_KEY, next ? 'visible' : 'hidden');
    window.dispatchEvent(new Event(CAR_TOGGLE_EVENT));
    if (soundEnabled) playBeepSound();
  };

  // Sync theme on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme-preset') as Theme;
    if (savedTheme && ['navy', 'matrix', 'sunset', 'purple'].includes(savedTheme)) {
      setActiveTheme(savedTheme);
      applyTheme(savedTheme);
    }
    const savedSound = localStorage.getItem('sound-preset') === 'enabled';
    setSoundEnabled(savedSound);
  }, []);

  const applyTheme = (theme: Theme) => {
    const root = document.documentElement;
    // Remove previous theme classes
    root.classList.remove('theme-matrix', 'theme-sunset', 'theme-purple');
    
    // Add selected class
    if (theme !== 'navy') {
      root.classList.add(`theme-${theme}`);
    }
  };

  const handleThemeChange = (theme: Theme) => {
    setActiveTheme(theme);
    applyTheme(theme);
    localStorage.setItem('theme-preset', theme);
    if (soundEnabled) {
      playBeepSound();
    }
  };

  const toggleSound = () => {
    const nextState = !soundEnabled;
    setSoundEnabled(nextState);
    localStorage.setItem('sound-preset', nextState ? 'enabled' : 'disabled');
    if (nextState) {
      playBeepSound();
    }
  };

  // Attach global keyboard/mouse click listeners to play click sound if enabled
  useEffect(() => {
    if (!soundEnabled) return;

    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Triggers click sound for button, link clicks or clickable elements
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('a') ||
        target.getAttribute('role') === 'button'
      ) {
        playClickSound();
      }
    };

    window.addEventListener('click', handleGlobalClick);
    return () => window.removeEventListener('click', handleGlobalClick);
  }, [soundEnabled]);

  return (
    <div className="fixed bottom-6 left-6 z-50 flex items-center gap-3">
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-10 h-10 rounded-xl glass-card neon-border hover-glow flex items-center justify-center text-primary hover:text-secondary hover:scale-105 transition-all duration-300 cursor-pointer shadow-lg"
        aria-label="Customize settings"
      >
        <Palette size={18} className={isOpen ? 'rotate-45 transition-transform duration-300' : 'transition-transform duration-300'} />
      </button>

      {/* Expanded Customizer Panel */}
      <div 
        className={`glass-card neon-border rounded-xl px-4 py-2 flex items-center gap-4 transition-all duration-300 shadow-2xl origin-left ${
          isOpen ? 'opacity-100 scale-100 translate-x-0' : 'opacity-0 scale-90 -translate-x-4 pointer-events-none'
        }`}
      >
        {/* Colors Wrapper */}
        <div className="flex gap-2.5 items-center">
          {themes.map((theme) => (
            <button
              key={theme.id}
              onClick={() => handleThemeChange(theme.id)}
              className={`w-5 h-5 rounded-full ${theme.color} ${theme.hover} transition-all duration-300 cursor-pointer ring-offset-2 ring-offset-black relative ${
                activeTheme === theme.id ? 'ring-2 ring-white scale-110' : 'opacity-70 hover:opacity-100'
              }`}
              title={theme.name}
            />
          ))}
        </div>

        {/* Separator */}
        <div className="w-[1px] h-5 bg-primary/20" />

        {/* Sound Toggle */}
        <button
          onClick={toggleSound}
          className={`p-1.5 rounded-lg border transition-all duration-300 cursor-pointer ${
            soundEnabled 
              ? 'border-secondary text-secondary shadow-[0_0_10px_hsl(var(--secondary)/0.3)] bg-secondary/10'
              : 'border-primary/20 text-muted-foreground hover:border-primary/50'
          }`}
          title={soundEnabled ? 'Disable retro sound FX' : 'Enable retro sound FX'}
        >
          {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
        </button>

        {/* Scroll Car Toggle (desktop only, matches where the car renders) */}
        <button
          onClick={toggleCar}
          className={`hidden lg:block p-1.5 rounded-lg border transition-all duration-300 cursor-pointer ${
            carEnabled
              ? 'border-primary/60 text-primary bg-primary/10'
              : 'border-primary/20 text-muted-foreground hover:border-primary/50'
          }`}
          title={carEnabled ? 'Hide scroll car' : 'Show scroll car'}
          aria-label={carEnabled ? 'Hide scroll car' : 'Show scroll car'}
        >
          <Car size={14} />
        </button>
      </div>
    </div>
  );
};

export default ThemeSelector;
