import { Briefcase, GraduationCap, Award, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

const EXPERIENCES = [
  {
    role: 'Backend Lead & Full-Stack Developer — RUNSA Voting System',
    org: "Redeemer's University, Ede, Osun State",
    period: '2025 – 2026',
    badge: 'Adopted 2026',
    highlights: [
      'Led backend engineering with Node.js, Express, PostgreSQL, and Prisma ORM covering the full election lifecycle.',
      'Implemented JWT auth, 4-role RBAC, Redis token blacklisting, SHA-256 vote hashing, and a tamper-evident hash-chain audit log.',
      'Built and deployed the Next.js 14 frontend with Zustand, React Query, and Axios JWT interceptors.',
    ],
  },
  {
    role: 'Solo Full-Stack & AI Product Builder',
    org: 'RepoPilot · SocioBud · BOBO AI',
    period: '2025 – Present',
    badge: 'AI SaaS',
    highlights: [
      'Built RepoPilot (Next.js 14, Supabase, Claude API, Octokit OAuth, built-in code editor, Stripe billing).',
      'Engineered SocioBud (Clerk, Supabase PostgreSQL, BullMQ + Upstash Redis, Claude AI assistant, 26-screen design system).',
      'Developing BOBO AI with confidence-based contextual memory extraction and Dockerized REST services.',
    ],
  },
  {
    role: 'Internship Trainee (SIWES), ICT Support',
    org: 'Christopher University, Mowe, Ogun State',
    period: 'May 2025 – Oct 2025',
    badge: 'SIWES',
    highlights: [
      'Verified and uploaded student academic results from Excel to the university backend portal.',
      'Resolved portal registration, authentication, and profile issues for students and staff while diagnosing hardware and software faults.',
    ],
  },
];

const CERTIFICATIONS = [
  {
    title: 'Anthropic Claude AI Certificate',
    issuer: 'Anthropic',
    focus: 'Claude API, prompt engineering, and structured outputs',
  },
  {
    title: 'Google AI Professional & AI Essentials',
    issuer: 'Coursera / Google',
    focus: 'Research & Insights, Brainstorming & Planning, and App Building',
  },
  {
    title: 'Meta Front-End Developer Certificate',
    issuer: 'Coursera / Meta',
    focus: 'React architecture, responsive UI, and web accessibility',
  },
  {
    title: 'Programming with JavaScript',
    issuer: 'Coursera / Meta',
    focus: 'Modern ES6+ patterns, asynchronous workflows, and testing',
  },
];

const MODULES = [
  'Data Structures & Algorithms',
  'Software Engineering',
  'Database Systems',
  'Human-Computer Interaction',
  'Computer Networks',
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="section-band py-20 lg:py-24">
      <div className="container mx-auto">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#818CF8] mb-3">
            EXPERIENCE &amp; CREDENTIALS
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Background &amp; Education
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left: Experience (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            <h3 className="font-display text-base font-semibold text-white flex items-center gap-2.5 mb-2">
              <span className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/25 flex items-center justify-center text-[#818CF8]">
                <Briefcase className="w-4 h-4" />
              </span>
              Experience &amp; Technical Leadership
            </h3>

            {EXPERIENCES.map((exp) => (
              <div key={exp.role} className="surface-card-hover p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400">
                    <Calendar className="w-3.5 h-3.5 text-[#818CF8]" />
                    {exp.period}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-primary/15 text-indigo-300 border border-primary/25">
                    {exp.badge}
                  </span>
                </div>

                <h4 className="font-display text-base sm:text-lg font-bold text-white mb-1">
                  {exp.role}
                </h4>
                <p className="text-xs text-slate-400 flex items-center gap-1.5 mb-4">
                  <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  {exp.org}
                </p>

                <ul className="space-y-2">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-slate-400 flex items-start gap-2.5 leading-relaxed"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#818CF8] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right: Education & Certifications (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h3 className="font-display text-base font-semibold text-white flex items-center gap-2.5 mb-5">
                <span className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/25 flex items-center justify-center text-[#818CF8]">
                  <GraduationCap className="w-4 h-4" />
                </span>
                Education
              </h3>

              <div className="surface-card p-6">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-mono text-[#818CF8]">Class of 2026</span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/[0.05] text-slate-300 border border-white/[0.08]">
                    BSc (Hons)
                  </span>
                </div>
                <h4 className="font-display text-lg font-bold text-white mb-1">
                  BSc Computer Science
                </h4>
                <p className="text-xs text-slate-400 mb-4">
                  Redeemer&apos;s University · Ede, Osun State, Nigeria
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {MODULES.map((mod) => (
                    <span
                      key={mod}
                      className="text-[11px] px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.07] text-slate-300"
                    >
                      {mod}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-display text-base font-semibold text-white flex items-center gap-2.5 mb-5">
                <span className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/25 flex items-center justify-center text-[#818CF8]">
                  <Award className="w-4 h-4" />
                </span>
                Certifications
              </h3>

              <div className="space-y-3">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="surface-card-hover p-4 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#818CF8] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-white leading-snug">
                        {cert.title}
                      </h4>
                      <p className="text-xs text-[#A78BFA] mt-0.5">{cert.issuer}</p>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                        {cert.focus}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
