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

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative pt-28 pb-0 lg:pt-32 lg:pb-0 overflow-hidden"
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
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-6 items-end">
          {/* Left Content Column */}
          <div className="lg:col-span-6 text-left pb-6 lg:pb-24">
            <div className="eyebrow-pill mb-6">
              I&apos;M A FULL-STACK &amp; AI DEVELOPER
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[2.85rem] xl:text-[3.3rem] font-extrabold text-white leading-[1.12] tracking-tight mb-5">
              Hi, I&apos;m{' '}
              <span className="text-gradient-indigo">Enoch</span>
              <br />
              <span className="sm:whitespace-nowrap">I build things for the web.</span>
            </h1>

            <p className="text-slate-400 text-base sm:text-[17px] leading-relaxed max-w-lg mb-8">
              Full-stack developer with a BSc in Computer Science (2026). I craft
              production web apps with Next.js, TypeScript, Node.js, and
              PostgreSQL—and integrate the Anthropic Claude API for real-world
              AI workflows.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 mb-12">
              <a href="#projects" className="btn-indigo px-6 py-3">
                View My Work
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="/Enoch_Agboola_CV_2026.pdf"
                download="Enoch_Agboola_CV_2026.pdf"
                onClick={() => trackVisitorAction('Downloaded CV')}
                className="btn-outline-dark px-6 py-3"
              >
                Download CV
                <Download className="w-4 h-4 text-slate-400" />
              </a>
            </div>

            {/* Technologies Row */}
            <div>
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

          {/* Right Pop-Out Portrait + Purple Orb Behind + Floating Code Card */}
          <div className="lg:col-span-6 relative flex items-end justify-center lg:justify-end">
            <div className="relative w-full max-w-[500px] h-[370px] sm:h-[450px] lg:h-[490px] flex items-end justify-center">
              {/* Top-Right Dot Matrix Accent */}
              <div
                className="hidden sm:block absolute top-6 right-4 w-24 h-24 dot-matrix opacity-70 pointer-events-none z-0"
                aria-hidden="true"
              />

              {/* Solid Glowing Indigo-Violet Circle BEHIND the cutout */}
              <div
                className="absolute top-12 sm:top-14 left-1/2 -translate-x-1/2 w-[240px] h-[240px] sm:w-[315px] sm:h-[315px] lg:w-[345px] lg:h-[345px] rounded-full bg-gradient-to-tr from-[#4338CA] via-[#6D28D9] to-[#A855F7] shadow-[0_0_95px_-10px_rgba(124,58,237,0.68)] z-0 pointer-events-none"
                aria-hidden="true"
              />

              {/* Hand-drawn Curved Arrow Accent (Bottom-Left) */}
              <svg
                viewBox="0 0 90 90"
                fill="none"
                className="hidden sm:block absolute -left-4 bottom-20 w-16 h-16 text-slate-400/65 pointer-events-none z-20"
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

              {/* Transparent Suit Cutout — Head pops above circle, shoulders sweep out in front */}
              <img
                src="/profile-suit-cutout.png"
                alt="Agboola Enoch Aduragbemi"
                className="relative z-10 w-[330px] sm:w-[420px] lg:w-[460px] max-w-none h-auto object-contain object-bottom drop-shadow-[0_20px_40px_rgba(0,0,0,0.7)] select-none pointer-events-none"
                style={{
                  maskImage:
                    'linear-gradient(to bottom, black 88%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, black 88%, transparent 100%)',
                }}
              />

              {/* Floating Code Snippet Card (Positioned cleanly to the right shoulder) */}
              <div className="absolute bottom-5 right-0 sm:bottom-12 sm:-right-4 lg:-right-6 w-[220px] sm:w-[250px] rounded-xl bg-[#0B0F1F]/92 border border-white/[0.12] shadow-[0_20px_50px_rgba(0,0,0,0.72)] backdrop-blur-xl overflow-hidden z-20">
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
