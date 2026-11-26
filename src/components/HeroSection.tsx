import { ArrowUpRight, Download, Code2 } from 'lucide-react';
import { trackVisitorAction } from '@/lib/visitorTracker';

const HERO_TECH_ICONS = [
  { name: 'HTML5', src: 'https://cdn.simpleicons.org/html5/E34F26' },
  { name: 'CSS3', src: 'https://cdn.simpleicons.org/css/1572B6' },
  { name: 'JavaScript', src: 'https://cdn.simpleicons.org/javascript/F7DF1E' },
  { name: 'TypeScript', src: 'https://cdn.simpleicons.org/typescript/3178C6' },
  { name: 'React', src: 'https://cdn.simpleicons.org/react/61DAFB' },
  { name: 'Next.js', src: 'https://cdn.simpleicons.org/nextdotjs/FFFFFF' },
  { name: 'Node.js', src: 'https://cdn.simpleicons.org/nodedotjs/5FA04E' },
  { name: 'PostgreSQL', src: 'https://cdn.simpleicons.org/postgresql/4169E1' },
  { name: 'Git', src: 'https://cdn.simpleicons.org/git/F05032' },
];

const DeveloperCodeCard = ({ className = '' }: { className?: string }) => (
  <div
    className={`rounded-xl bg-[#0B0F1F]/92 border border-white/[0.12] shadow-[0_20px_50px_rgba(0,0,0,0.72)] backdrop-blur-xl overflow-hidden ${className}`}
  >
    <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/[0.08] bg-white/[0.02]">
      <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
        <Code2 className="w-3.5 h-3.5 text-[#818CF8]" />
        <span>Code</span>
      </div>
      <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)]" />
    </div>

    <pre className="p-3 font-mono text-[10.5px] sm:text-[11.5px] leading-[1.6] text-slate-300 overflow-x-auto">
      <code>
        <span className="text-[#C084FC]">const</span>{' '}
        <span className="text-[#818CF8]">developer</span>{' '}
        <span className="text-slate-400">=</span> {'{\n'}
        {'  '}
        <span className="text-slate-400">name:</span>{' '}
        <span className="text-emerald-300">&quot;Enoch&quot;</span>,{'\n'}
        {'  '}
        <span className="text-slate-400">skills:</span> [
        <span className="text-amber-300">&quot;Next.js&quot;</span>,{' '}
        <span className="text-amber-300">&quot;TS&quot;</span>,{'\n'}
        {'    '}
        <span className="text-amber-300">&quot;Node.js&quot;</span>,{' '}
        <span className="text-amber-300">&quot;Claude AI&quot;</span>],{'\n'}
        {'  '}
        <span className="text-slate-400">passion:</span>{' '}
        <span className="text-emerald-300">&quot;Building things</span>
        {'\n    '}
        <span className="text-emerald-300">for the web&quot;</span>
        {'\n}'};
      </code>
    </pre>
  </div>
);

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative pt-24 pb-10 sm:pt-28 sm:pb-12 lg:pt-32 lg:pb-0 overflow-hidden"
    >
      {/* Subtle Ambient Indigo Radial Glow */}
      <div
        className="pointer-events-none absolute -top-24 right-[10%] w-[520px] h-[520px] rounded-full bg-[#6366F1]/15 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 -left-32 w-[380px] h-[380px] rounded-full bg-[#8B5CF6]/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="container mx-auto relative z-10">
        {/* Keeps side-by-side Hero geometry on BOTH Mobile and Desktop */}
        <div className="grid grid-cols-12 gap-3 sm:gap-6 items-end">
          {/* Left Content Column */}
          <div className="col-span-7 lg:col-span-6 text-left pb-1 lg:pb-24">
            <div className="eyebrow-pill mb-3 sm:mb-5 lg:mb-6 text-[9px] sm:text-[11px] px-2.5 sm:px-3 py-1 tracking-[0.1em] sm:tracking-[0.14em]">
              FULL-STACK &amp; AI DEVELOPER
            </div>

            <h1 className="font-display text-[1.5rem] sm:text-4xl lg:text-[2.85rem] xl:text-[3.3rem] font-extrabold text-white leading-[1.12] tracking-tight mb-3 sm:mb-5">
              Hi, I&apos;m{' '}
              <span className="text-gradient-indigo">Enoch</span>
              <br />
              <span className="lg:whitespace-nowrap">I build things for the web.</span>
            </h1>

            <p className="text-slate-400 text-xs sm:text-sm lg:text-[17px] leading-relaxed max-w-lg mb-5 sm:mb-8">
              Full-stack developer with a BSc in Computer Science (2026). I craft
              production web apps with Next.js, TypeScript, Node.js, and
              PostgreSQL—and integrate the Anthropic Claude API for real-world
              AI workflows.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3.5 lg:mb-12">
              <a
                href="#projects"
                className="btn-indigo px-3.5 py-2 sm:px-6 sm:py-3 text-xs sm:text-sm"
              >
                View Work
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </a>
              <a
                href="/Enoch_Agboola_CV_2026.pdf"
                download="Enoch_Agboola_CV_2026.pdf"
                onClick={() => trackVisitorAction('Downloaded CV')}
                className="btn-outline-dark px-3.5 py-2 sm:px-6 sm:py-3 text-xs sm:text-sm"
              >
                <span className="hidden sm:inline">Download</span> CV
                <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400" />
              </a>
            </div>

            {/* Desktop Technologies Row (hidden on mobile, placed cleanly below code card on mobile) */}
            <div className="hidden lg:block">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 mb-4">
                Technologies I work with
              </p>
              <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
                {HERO_TECH_ICONS.map((tech) => (
                  <div
                    key={tech.name}
                    title={tech.name}
                    className="group relative flex items-center justify-center w-9 h-9 rounded-lg bg-white/[0.03] border border-white/[0.07] hover:border-primary/40 hover:bg-white/[0.06] transition-all duration-200"
                  >
                    <img
                      src={tech.src}
                      alt={tech.name}
                      width={20}
                      height={20}
                      loading="eager"
                      className="w-5 h-5 object-contain transition-transform duration-200 group-hover:scale-110"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Pop-Out Portrait + Purple Orb Behind + Desktop Floating Code Card */}
          <div className="col-span-5 lg:col-span-6 relative flex flex-col items-center lg:items-end justify-end self-stretch">
            {/* Mobile-only Architectural Pattern & Status Accent (fills upper-right balance cleanly) */}
            <div
              className="lg:hidden relative w-full flex-1 min-h-[110px] sm:min-h-[140px] flex flex-col items-end justify-start pt-1 pointer-events-none select-none overflow-visible"
              aria-hidden="true"
            >
              {/* Softly masked dot-matrix field */}
              <div
                className="absolute -top-2 -right-2 w-36 h-36 sm:w-48 sm:h-48 dot-matrix opacity-70"
                style={{
                  maskImage:
                    'radial-gradient(circle at 70% 35%, black 20%, transparent 75%)',
                  WebkitMaskImage:
                    'radial-gradient(circle at 70% 35%, black 20%, transparent 75%)',
                }}
              />

              {/* Subtle concentric orbital arc + tech crosshairs SVG */}
              <svg
                viewBox="0 0 180 150"
                fill="none"
                className="absolute -top-3 -right-3 w-[165px] sm:w-[210px] h-auto text-[#818CF8]/35"
              >
                <defs>
                  <linearGradient id="mobileArcGrad" x1="0" y1="0" x2="180" y2="150" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#6366F1" stopOpacity="0.05" />
                    <stop offset="50%" stopColor="#818CF8" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#A855F7" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
                {/* Concentric orbital curves echoing the portrait circle below */}
                <circle
                  cx="105"
                  cy="145"
                  r="82"
                  stroke="url(#mobileArcGrad)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="105"
                  cy="145"
                  r="116"
                  stroke="url(#mobileArcGrad)"
                  strokeWidth="1"
                />
                {/* Crisp geometric + crosshairs */}
                <path d="M36 32v10M31 37h10" stroke="#818CF8" strokeOpacity="0.55" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M148 22v8M144 26h8" stroke="#A78BFA" strokeOpacity="0.55" strokeWidth="1.2" strokeLinecap="round" />
                <circle cx="62" cy="72" r="2.2" fill="#818CF8" fillOpacity="0.7" />
                <circle cx="136" cy="58" r="1.8" fill="#A78BFA" fillOpacity="0.6" />
              </svg>

              {/* Quiet floating availability pill tucked in top-right */}
              <div className="relative z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0D1224]/85 border border-white/[0.1] backdrop-blur-md shadow-[0_6px_20px_rgba(0,0,0,0.4)]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.9)]" />
                <span className="font-mono text-[9.5px] sm:text-[10.5px] text-slate-300 tracking-wide">
                  Open to Work
                </span>
              </div>
            </div>

            <div className="relative w-full max-w-[190px] sm:max-w-[300px] lg:max-w-[500px] h-[205px] sm:h-[310px] lg:h-[490px] flex items-end justify-center">
              {/* Top-Right Dot Matrix Accent */}
              <div
                className="hidden sm:block absolute top-3 lg:top-6 right-1 lg:right-4 w-16 h-16 lg:w-24 lg:h-24 dot-matrix opacity-70 pointer-events-none z-0"
                aria-hidden="true"
              />

              {/* Solid Glowing Indigo-Violet Circle BEHIND the cutout */}
              <div
                className="absolute top-6 sm:top-10 lg:top-14 left-1/2 -translate-x-1/2 w-[132px] h-[132px] sm:w-[215px] sm:h-[215px] lg:w-[345px] lg:h-[345px] rounded-full bg-gradient-to-tr from-[#4338CA] via-[#6D28D9] to-[#A855F7] shadow-[0_0_55px_-8px_rgba(124,58,237,0.68)] lg:shadow-[0_0_95px_-10px_rgba(124,58,237,0.68)] z-0 pointer-events-none"
                aria-hidden="true"
              />

              {/* Hand-drawn Curved Arrow Accent (Desktop) */}
              <svg
                viewBox="0 0 90 90"
                fill="none"
                className="hidden lg:block absolute -left-4 bottom-20 w-16 h-16 text-slate-400/65 pointer-events-none z-20"
                aria-hidden="true"
              >
                <path
                  d="M68 74C46 72 34 59 38 45C41 34 54 35 53 45C52 55 34 55 24 41C18 32 22 18 34 10"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M25 10L35 9L34 19"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Transparent Suit Cutout — Pops OUT above & in front of the purple circle on BOTH mobile & desktop */}
              <img
                src="/profile-suit-cutout.png"
                alt="Agboola Enoch Aduragbemi"
                className="relative z-10 w-[178px] sm:w-[285px] lg:w-[460px] max-w-none h-auto object-contain object-bottom drop-shadow-[0_14px_28px_rgba(0,0,0,0.7)] select-none pointer-events-none"
                style={{
                  maskImage:
                    'linear-gradient(to bottom, black 88%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, black 88%, transparent 100%)',
                }}
              />

              {/* Desktop Floating Code Snippet Card (Overlaps right shoulder on lg+) */}
              <DeveloperCodeCard className="hidden lg:block absolute bottom-12 -right-6 w-[250px] z-20" />
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Below-Hero Strip: Crisp Code Card + Tech Icons (zero overlap over face!) */}
        <div className="lg:hidden mt-7 space-y-6">
          <DeveloperCodeCard className="w-full max-w-md" />

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500 mb-3">
              Technologies I work with
            </p>
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5">
              {HERO_TECH_ICONS.map((tech) => (
                <div
                  key={tech.name}
                  title={tech.name}
                  className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-white/[0.03] border border-white/[0.07]"
                >
                  <img
                    src={tech.src}
                    alt={tech.name}
                    width={18}
                    height={18}
                    loading="eager"
                    className="w-4 h-4 sm:w-5 sm:h-5 object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
