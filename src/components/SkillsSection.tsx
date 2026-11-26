import useScrollAnimation from '@/hooks/useScrollAnimation';

interface SkillItem {
  name: string;
  level: number;
  icon: string;
}

const CORE_SKILLS: SkillItem[] = [
  { name: 'React.js', level: 92, icon: 'https://cdn.simpleicons.org/react/61DAFB' },
  { name: 'Next.js 14', level: 90, icon: 'https://cdn.simpleicons.org/nextdotjs/FFFFFF' },
  { name: 'TypeScript', level: 90, icon: 'https://cdn.simpleicons.org/typescript/3178C6' },
  { name: 'Node.js', level: 90, icon: 'https://cdn.simpleicons.org/nodedotjs/5FA04E' },
  { name: 'PostgreSQL', level: 88, icon: 'https://cdn.simpleicons.org/postgresql/4169E1' },
  { name: 'Tailwind CSS', level: 95, icon: 'https://cdn.simpleicons.org/tailwindcss/06B6D4' },
  { name: 'Claude AI API', level: 92, icon: 'https://cdn.simpleicons.org/anthropic/D97757' },
  { name: 'Prisma & Supabase', level: 88, icon: 'https://cdn.simpleicons.org/supabase/3FCF8E' },
  { name: 'Git & Docker', level: 86, icon: 'https://cdn.simpleicons.org/git/F05032' },
];

const SECONDARY_STACK = [
  'JavaScript (ES6+)',
  'Express.js',
  'Redis & BullMQ',
  'Zustand',
  'React Query',
  'JWT & RBAC',
  'Zod',
  'Clerk',
  'Stripe',
  'Firebase',
  'GSAP',
  'Vercel & Railway',
];

const SkillsSection = () => {
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.15 });

  return (
    <section id="skills" ref={sectionRef} className="py-20 lg:py-24">
      <div className="container mx-auto">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#818CF8] mb-3">
            MY SKILLS
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Technologies I Master
          </h2>
        </div>

        {/* Clean Multi-Column Icon + Progress Bar Grid (2-col Mobile, 3-col Desktop) */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 sm:gap-x-8 lg:gap-x-10 gap-y-5 sm:gap-y-7 max-w-5xl mx-auto">
          {CORE_SKILLS.map((skill, idx) => (
            <div key={skill.name} className="flex items-center gap-2.5 sm:gap-4 group">
              {/* Brand Icon Container */}
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0 group-hover:border-primary/40 transition-colors">
                <img
                  src={skill.icon}
                  alt={skill.name}
                  width={22}
                  height={22}
                  loading="lazy"
                  className="w-4 h-4 sm:w-5 sm:h-5 object-contain"
                />
              </div>

              {/* Name + Percentage + Bar */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1 mb-1.5 sm:mb-2">
                  <span className="text-xs sm:text-sm font-semibold text-slate-100 truncate">
                    {skill.name}
                  </span>
                  <span className="text-[11px] sm:text-xs font-mono text-slate-400 shrink-0">
                    {skill.level}%
                  </span>
                </div>

                <div className="h-1.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#6366F1] to-[#A78BFA] transition-all duration-1000 ease-out"
                    style={{
                      width: isVisible ? `${skill.level}%` : '0%',
                      transitionDelay: `${idx * 65}ms`,
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Secondary Ecosystem Strip */}
        <div className="mt-14 pt-8 border-t border-white/[0.06] max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs text-slate-500 mr-2">Also experienced with:</span>
          {SECONDARY_STACK.map((item) => (
            <span
              key={item}
              className="px-2.5 py-1 rounded-md text-xs text-slate-300 bg-white/[0.03] border border-white/[0.07]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
