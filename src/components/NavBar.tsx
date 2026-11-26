import { useState, useEffect } from 'react';
import { Menu, X, Code2, ArrowUpRight, Search } from 'lucide-react';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

const NavBar = ({ onOpenCommand }: { onOpenCommand?: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);

      const sections = navItems.map((item) => item.href.replace('#', ''));
      const scrollPos = window.scrollY + 180;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
          ? 'bg-[#070913]/90 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_8px_30px_rgba(0,0,0,0.4)]'
          : 'bg-transparent border-b border-transparent'
        }`}
    >
      <div className="container mx-auto">
        <div className="flex items-center justify-between h-[72px]">
          {/* Brand Logo */}
          <a
            href="#home"
            className="flex items-center gap-2.5 group focus:outline-none"
            aria-label="ITZBOBO Home"
          >
            <Code2 className="w-6 h-6 text-[#818CF8] group-hover:text-[#A78BFA] transition-colors" />
            <span className="font-display font-bold text-lg tracking-tight text-white">
              ITZBOBO
            </span>
          </a>

          {/* Centered Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace('#', '');
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`relative text-sm font-medium transition-colors py-1 ${isActive
                      ? 'text-white'
                      : 'text-slate-400 hover:text-slate-100'
                    }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-1 h-[2px] rounded-full bg-gradient-to-r from-[#6366F1] to-[#A78BFA] transition-all duration-200 ${isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                      }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right CTA */}
          <div className="hidden lg:flex items-center gap-2.5">
            {onOpenCommand && (
              <button
                type="button"
                onClick={onOpenCommand}
                aria-label="Open command menu (Ctrl+K)"
                title="Quick search & actions (Ctrl+K)"
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-slate-400 hover:text-white bg-white/[0.03] border border-white/[0.1] hover:border-primary/40 transition-colors cursor-pointer"
              >
                <Search className="w-3.5 h-3.5 text-[#818CF8]" />
                <span className="font-mono text-[11px] text-slate-300">Ctrl K</span>
              </button>
            )}
            <a href="#contact" className="btn-indigo px-4 py-2 text-xs sm:text-sm">
              Hire Me
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Actions (Quick Search + Menu Toggle) */}
          <div className="lg:hidden flex items-center gap-1.5">
            {onOpenCommand && (
              <button
                type="button"
                onClick={onOpenCommand}
                aria-label="Open quick search"
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors"
              >
                <Search className="w-5 h-5 text-[#818CF8]" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors"
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {isOpen && (
          <div className="lg:hidden pb-5 pt-2 border-t border-white/[0.08] bg-[#070913]/95 backdrop-blur-xl -mx-5 px-5 sm:-mx-6 sm:px-6">
            <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.replace('#', '');
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
                        ? 'bg-primary/15 text-indigo-300'
                        : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
                      }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
            <div className="mt-4 pt-4 border-t border-white/[0.08] flex flex-col gap-2.5">
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="btn-indigo w-full"
              >
                Hire Me
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="/Enoch_Agboola_CV_2026.pdf"
                download="Enoch_Agboola_CV_2026.pdf"
                onClick={() => setIsOpen(false)}
                className="btn-outline-dark w-full"
              >
                Download CV (2026)
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default NavBar;
