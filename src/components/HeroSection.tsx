import { useState } from 'react';
import ProfileCard3D from './ProfileCard3D';
import TerminalView from './TerminalView';
import TypingText from './TypingText';
import { ChevronDown } from 'lucide-react';

const heroTexts = ['Pixel-Perfect', 'Creative', 'Passionate', 'Performance-Driven'];

const HeroSection = () => {
  const [activeView, setActiveView] = useState<'card' | 'terminal'>('card');

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center py-20 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 grid-pattern" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px] animate-pulse-neon" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-[100px] animate-pulse-neon" style={{ animationDelay: '1s' }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <p className="font-mono text-primary mb-4 animate-fade-in">
              {'<'}<span className="text-secondary">hello</span>{' />'}
            </p>
            
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-6 animate-fade-in" style={{ animationDelay: '100ms' }}>
              I'm a{' '}
              <TypingText texts={heroTexts} className="text-gradient-neon" />
              <br />
              Developer
            </h1>
            
            <p className="text-muted-foreground text-lg mb-8 max-w-lg mx-auto lg:mx-0 animate-fade-in" style={{ animationDelay: '200ms' }}>
              Building futuristic digital experiences with clean code and innovative design. 
              Obsessed with high-performance animations and cyber-aesthetics.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in" style={{ animationDelay: '300ms' }}>
              <a 
                href="#projects"
                className="px-8 py-3 font-display font-semibold text-sm uppercase tracking-wider bg-primary text-primary-foreground rounded-lg hover-glow transition-all duration-300 hover:scale-105"
              >
                View Projects
              </a>
              <a 
                href="#contact"
                className="px-8 py-3 font-display font-semibold text-sm uppercase tracking-wider neon-border-magenta rounded-lg text-secondary hover:bg-secondary/10 transition-all duration-300"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* Right content - 3D Card & Terminal Toggle */}
          <div className="order-1 lg:order-2 flex flex-col justify-center animate-scale-in" style={{ animationDelay: '400ms' }}>
            {/* View Toggle */}
            <div className="flex justify-center gap-4 mb-6 font-mono">
              <button
                onClick={() => setActiveView('card')}
                className={`px-4 py-1.5 rounded-full text-xs uppercase tracking-wider transition-all duration-300 border cursor-pointer ${
                  activeView === 'card'
                    ? 'bg-primary text-primary-foreground border-primary shadow-[0_0_15px_hsl(var(--primary)/0.4)]'
                    : 'bg-black/40 text-muted-foreground border-primary/20 hover:border-primary/50'
                }`}
              >
                {'{'} profile {'}'}
              </button>
              <button
                onClick={() => setActiveView('terminal')}
                className={`px-4 py-1.5 rounded-full text-xs uppercase tracking-wider transition-all duration-300 border cursor-pointer ${
                  activeView === 'terminal'
                    ? 'bg-secondary text-secondary-foreground border-secondary shadow-[0_0_15px_hsl(var(--secondary)/0.4)]'
                    : 'bg-black/40 text-muted-foreground border-secondary/20 hover:border-secondary/50'
                }`}
              >
                {'>'} terminal()
              </button>
            </div>

            {/* Display View */}
            <div className="relative min-h-[400px] w-full flex items-center justify-center">
              {activeView === 'card' ? (
                <div className="w-full animate-in fade-in zoom-in-95 duration-300">
                  <ProfileCard3D />
                </div>
              ) : (
                <div className="w-full animate-in fade-in zoom-in-95 duration-300">
                  <TerminalView />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a 
        href="#projects"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors animate-float"
      >
        <span className="text-xs font-mono uppercase tracking-wider">Scroll</span>
        <ChevronDown className="w-5 h-5" />
      </a>
    </section>
  );
};

export default HeroSection;
