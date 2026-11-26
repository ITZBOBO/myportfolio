import { ArrowDown, ArrowRight, ShieldCheck, Cpu, Database, Globe, Layers } from 'lucide-react';

export interface ArchNode {
  layer: string;
  title: string;
  tech: string[];
  detail: string;
  kind: 'client' | 'security' | 'core' | 'data';
}

export interface ProjectArchitecture {
  summary: string;
  nodes: ArchNode[];
  highlights: string[];
}

export const PROJECT_ARCHITECTURES: Record<string, ProjectArchitecture> = {
  RepoPilot: {
    summary: 'AI GitHub automation pipeline combining Next.js 14 server routes, Anthropic Claude structured outputs, Octokit OAuth commits, and Stripe billing.',
    nodes: [
      {
        layer: '01 · CLIENT & CODE EDITOR',
        title: 'Next.js 14 App Router UI',
        tech: ['Next.js 14', 'TypeScript', 'Built-in Code Editor'],
        detail: 'Interactive workspace for reviewing AI-generated READMEs, commit plans, and file diffs before pushing.',
        kind: 'client',
      },
      {
        layer: '02 · AUTH & BILLING',
        title: 'GitHub OAuth & Stripe Tiers',
        tech: ['Octokit OAuth', 'Supabase Auth', 'Stripe'],
        detail: 'Scoped repository access tokens paired with Free & Pro ($9/mo or $49 lifetime) subscription webhooks.',
        kind: 'security',
      },
      {
        layer: '03 · AI & SCHEDULER ENGINE',
        title: 'Claude API + Commit Scheduler',
        tech: ['Anthropic Claude API', 'Octokit REST'],
        detail: 'Generates structured commit plans and real source files, scheduling automated commits into user repos.',
        kind: 'core',
      },
      {
        layer: '04 · PERSISTENCE',
        title: 'Supabase PostgreSQL',
        tech: ['PostgreSQL', 'Supabase'],
        detail: 'Stores user profiles, connected repositories, scheduled commit queues, and billing entitlements.',
        kind: 'data',
      },
    ],
    highlights: [
      'Real code-file output via Octokit instead of plain text snippets',
      'Human-in-the-loop built-in editor before scheduled commits run',
      'Full SaaS monetization via Stripe subscriptions & lifetime unlocks',
    ],
  },
  'RUNSA Voting System': {
    summary: "Institutional election architecture adopted by Redeemer's University (2026) designed for zero duplicate votes and cryptographic auditability.",
    nodes: [
      {
        layer: '01 · VOTER & ADMIN PORTAL',
        title: 'Next.js 14 Role-Based Frontend',
        tech: ['Next.js 14', 'Zustand', 'React Query', 'Axios'],
        detail: 'Axios JWT injection & 401 refresh interceptors with dedicated routes for Voter, Admin, Super Admin & Auditor.',
        kind: 'client',
      },
      {
        layer: '02 · AUTH & ACCESS CONTROL',
        title: '4-Tier RBAC + Redis Blacklist',
        tech: ['JWT', 'bcrypt', 'Redis', 'Zod'],
        detail: 'Strict Zod schema validation, role middleware enforcement, and instant session revocation via Redis blacklisting.',
        kind: 'security',
      },
      {
        layer: '03 · ELECTION LIFECYCLE API',
        title: 'Node.js & Express Engine',
        tech: ['Node.js', 'Express', 'SHA-256 Hashing'],
        detail: 'Manages election windows, ballot validation, SHA-256 vote hashing, and sequential hash-chain audit entries.',
        kind: 'core',
      },
      {
        layer: '04 · TAMPER-EVIDENT DATA',
        title: 'PostgreSQL + Prisma ORM',
        tech: ['PostgreSQL', 'Prisma ORM', 'Unique Constraints'],
        detail: 'Database-level one-vote-per-position unique constraints and linked hash-chain audit log records.',
        kind: 'data',
      },
    ],
    highlights: [
      'Database-enforced one-vote-per-position eliminates race-condition duplicates',
      'Tamper-evident hash-chain audit log verifiable by Independent Auditors',
      'Deployed on Vercel with real institutional adoption in 2026',
    ],
  },
  SocioBud: {
    summary: 'Full-stack AI social scheduling SaaS orchestrating background queues, brand-context Claude prompts, team approvals, and a 26-screen design system.',
    nodes: [
      {
        layer: '01 · WORKSPACE UI',
        title: '26-Screen Design System v1.0',
        tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
        detail: 'Analytics views, campaign calendar, team approval inbox, and AI drafting studio.',
        kind: 'client',
      },
      {
        layer: '02 · IDENTITY & MEDIA',
        title: 'Clerk Auth + Cloudinary + Stripe',
        tech: ['Clerk', 'Cloudinary', 'Stripe'],
        detail: 'Multi-user workspaces, media asset optimization, and subscription billing.',
        kind: 'security',
      },
      {
        layer: '03 · AI & QUEUE WORKERS',
        title: 'Claude AI + BullMQ Scheduler',
        tech: ['Claude API', 'BullMQ', 'Upstash Redis'],
        detail: 'Brand-context AI uses historical performance metrics while BullMQ executes timed social post jobs reliably.',
        kind: 'core',
      },
      {
        layer: '04 · DATA & DEPLOYMENT',
        title: 'Supabase + Vercel / Railway',
        tech: ['Supabase PostgreSQL', 'Vercel', 'Railway'],
        detail: 'Relational campaign data, approval states, and persistent background worker hosting.',
        kind: 'data',
      },
    ],
    highlights: [
      'Decoupled BullMQ + Upstash Redis queue ensures reliable scheduled publishing',
      'Brand-context AI grounds content drafts in real account performance data',
      'Built-in team approval workflows and notifications',
    ],
  },
  'BOBO AI': {
    summary: 'Multi-context personal AI assistant supporting continuous conversations across specialized domains with post-conversation memory extraction.',
    nodes: [
      {
        layer: '01 · CONVERSATION LAYER',
        title: 'Multi-Context Thread Router',
        tech: ['TypeScript', 'Context Switching'],
        detail: 'Routes research, coding, career, and productivity tasks within one unified continuous thread.',
        kind: 'client',
      },
      {
        layer: '02 · MEMORY EXTRACTOR',
        title: 'Confidence-Scored Memory Pipeline',
        tech: ['Post-Chat Extraction', 'Confidence Scoring'],
        detail: 'Extracts durable facts and preferences after exchanges, filtering updates by confidence threshold.',
        kind: 'security',
      },
      {
        layer: '03 · REASONING ENGINE',
        title: 'Anthropic Claude API Service',
        tech: ['Anthropic Claude API', 'Structured Outputs'],
        detail: 'Injects relevant context memories into prompt templates for accurate, consistent responses.',
        kind: 'core',
      },
      {
        layer: '04 · RUNTIME CONTAINER',
        title: 'Dockerized Node.js REST API',
        tech: ['Node.js', 'REST APIs', 'Docker'],
        detail: 'Portable containerized backend engineered for reproducible local and cloud deployment.',
        kind: 'data',
      },
    ],
    highlights: [
      'Prevents context loss by unifying multiple specialized workflows in one thread',
      'Confidence-based memory handling avoids polluting long-term context',
      'Fully containerized with Docker for clean deployment',
    ],
  },
};

const NodeIcon = ({ kind }: { kind: ArchNode['kind'] }) => {
  switch (kind) {
    case 'client':
      return <Globe className="w-4 h-4 text-[#818CF8]" />;
    case 'security':
      return <ShieldCheck className="w-4 h-4 text-emerald-400" />;
    case 'core':
      return <Cpu className="w-4 h-4 text-[#A78BFA]" />;
    case 'data':
      return <Database className="w-4 h-4 text-sky-400" />;
  }
};

export const ProjectArchitectureDiagram = ({
  projectTitle,
}: {
  projectTitle: string;
}) => {
  const arch = PROJECT_ARCHITECTURES[projectTitle];
  if (!arch) return null;

  return (
    <div className="w-full rounded-xl border border-white/[0.1] bg-[#090D1B] p-4 sm:p-5 space-y-4">
      <div className="flex items-start justify-between gap-3 pb-3 border-b border-white/[0.07]">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#818CF8]">
            <Layers className="w-3.5 h-3.5" />
            System Architecture Flow
          </span>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            {arch.summary}
          </p>
        </div>
      </div>

      {/* Interactive 4-Layer Architecture Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 relative">
        {arch.nodes.map((node, idx) => (
          <div key={node.layer} className="relative flex flex-col">
            <div className="rounded-xl bg-[#0F152A] border border-white/[0.08] hover:border-primary/45 transition-colors p-3.5 flex-1">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-mono text-[10px] tracking-[0.12em] text-slate-400">
                  {node.layer}
                </span>
                <div className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0">
                  <NodeIcon kind={node.kind} />
                </div>
              </div>

              <h4 className="font-display text-sm font-bold text-white mb-1">
                {node.title}
              </h4>
              <p className="text-[11.5px] text-slate-400 leading-relaxed mb-2.5">
                {node.detail}
              </p>

              <div className="flex flex-wrap gap-1">
                {node.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded text-[10px] font-mono bg-primary/10 text-indigo-300 border border-primary/20"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Subtle flow direction indicator */}
            {idx === 0 && (
              <span
                className="hidden sm:flex absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 w-5 h-5 rounded-full bg-[#090D1B] border border-primary/40 items-center justify-center text-[#818CF8]"
                aria-hidden="true"
              >
                <ArrowRight className="w-3 h-3" />
              </span>
            )}
            {idx === 1 && (
              <span
                className="hidden sm:flex absolute left-1/2 -bottom-2.5 -translate-x-1/2 z-10 w-5 h-5 rounded-full bg-[#090D1B] border border-primary/40 items-center justify-center text-[#818CF8]"
                aria-hidden="true"
              >
                <ArrowDown className="w-3 h-3" />
              </span>
            )}
            {idx === 2 && (
              <span
                className="hidden sm:flex absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 w-5 h-5 rounded-full bg-[#090D1B] border border-primary/40 items-center justify-center text-[#818CF8]"
                aria-hidden="true"
              >
                <ArrowRight className="w-3 h-3" />
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Key Engineering Decisions */}
      <div className="pt-2 border-t border-white/[0.06] flex flex-wrap gap-2">
        {arch.highlights.map((h) => (
          <span
            key={h}
            className="text-[11px] text-slate-300 bg-white/[0.03] border border-white/[0.07] rounded-md px-2.5 py-1"
          >
            • {h}
          </span>
        ))}
      </div>
    </div>
  );
};
