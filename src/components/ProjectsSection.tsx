import { useState, useEffect, useRef, useCallback } from 'react';
import {
  ArrowUpRight,
  Github,
  Globe,
  X,
  ChevronLeft,
  ChevronRight,
  Layers,
  Cpu,
  CheckCircle2,
  Pause,
  Play,
  LayoutGrid,
  Monitor,
} from 'lucide-react';
import { trackVisitorAction } from '@/lib/visitorTracker';
import {
  PROJECT_ARCHITECTURES,
  ProjectArchitectureDiagram,
} from './ProjectArchitectureDiagram';

interface ProjectItem {
  number: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: string[];
  status: string;
  features: string[];
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  image: string;
}

const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    slug: 'repopilot',
    title: 'RepoPilot',
    subtitle: 'AI-Powered GitHub Assistant SaaS',
    description:
      'Next.js 14 & Claude API SaaS for developers featuring AI README generation, commit planning, built-in code editor, GitHub OAuth via Octokit, and Stripe billing.',
    category: ['Full-Stack', 'AI SaaS'],
    status: 'AI SaaS',
    features: [
      'Portfolio project suggestions, README generation & AI commit plans via Anthropic Claude API',
      'Commit Scheduler that generates and pushes real code files through Octokit',
      'GitHub OAuth and built-in code editor for reviewing AI-generated commits',
      'Stripe billing integration (Free tier and Pro at $9/month or $49 lifetime)',
    ],
    tags: ['Next.js 14', 'TypeScript', 'Supabase', 'Claude API', 'Octokit', 'Stripe'],
    githubUrl: 'https://github.com/ITZBOBO/RepoPilot',
    image:
      'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&q=80&w=1400',
  },
  {
    number: '02',
    slug: 'runsa-voting',
    title: 'RUNSA Voting System',
    subtitle: "Adopted by Redeemer's University (2026)",
    description:
      "Full-stack student election platform adopted by Redeemer's University with Node.js, PostgreSQL, Prisma, SHA-256 vote hashing, and a tamper-evident hash-chain audit log.",
    category: ['Full-Stack', 'Web App'],
    status: 'Adopted 2026',
    features: [
      'JWT authentication, 4-role RBAC (Voter, Admin, Super Admin, Auditor), bcrypt & Redis token blacklisting',
      'SHA-256 vote hashing with one-vote-per-position database constraints',
      'Tamper-evident hash-chain audit log for verifiable election integrity',
      'Next.js 14 frontend using Zustand, React Query, and Axios JWT interceptors',
    ],
    tags: ['Next.js 14', 'Node.js', 'PostgreSQL', 'Prisma', 'Redis', 'JWT'],
    githubUrl: 'https://github.com/ITZBOBO',
    liveUrl: 'https://voting-frontend-cyan-nine.vercel.app/login',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1400',
  },
  {
    number: '03',
    slug: 'sociobud',
    title: 'SocioBud',
    subtitle: 'AI Social Media Management SaaS',
    description:
      'Social scheduling, analytics, and brand-context AI content platform powered by Clerk, Supabase PostgreSQL, BullMQ with Upstash Redis, and a 26-screen design system.',
    category: ['Full-Stack', 'AI SaaS'],
    status: 'AI SaaS',
    features: [
      'Brand-context Claude AI assistant driven by historical post performance data',
      'Scheduled publishing queue engineered with BullMQ and Upstash Redis',
      'Clerk authentication, Supabase PostgreSQL, Cloudinary media, and Stripe billing',
      'Team approval workflows, notifications, and 26-screen Design System v1.0',
    ],
    tags: ['Next.js', 'TypeScript', 'Clerk', 'Supabase', 'BullMQ', 'Claude API'],
    githubUrl: 'https://github.com/ITZBOBO/sociobud',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1400',
  },
  {
    number: '04',
    slug: 'bobo-ai',
    title: 'BOBO AI',
    subtitle: 'AI Research, Coding & Productivity Assistant',
    description:
      'Multi-context AI assistant organizing research, coding, career, and productivity workflows within one continuous conversation with confidence-based contextual memory.',
    category: ['AI SaaS', 'Full-Stack'],
    status: 'In Progress',
    features: [
      'Specialized context switching inside a single continuous conversation thread',
      'Post-conversation memory extraction with confidence-based memory handling',
      'Structured outputs powered by the Anthropic Claude API',
      'Containerized TypeScript & Node.js REST architecture using Docker',
    ],
    tags: ['Claude API', 'TypeScript', 'Node.js', 'REST APIs', 'Docker'],
    githubUrl: 'https://github.com/ITZBOBO',
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1400',
  },
  {
    number: '05',
    slug: 'techstream',
    title: 'TechStream Store',
    subtitle: 'React & Firebase E-Commerce App',
    description:
      'Full-featured e-commerce web application built with React and Firebase supporting user authentication, wishlists, product reviews, dynamic filtering, and cart state.',
    category: ['Web App'],
    status: 'Live',
    features: [
      'Firebase authentication with persistent user profiles and wishlists',
      'Multi-criteria product filtering and verified customer reviews',
      'Interactive shopping cart management and clean responsive storefront',
    ],
    tags: ['React', 'Firebase', 'Tailwind CSS', 'Vite', 'JavaScript'],
    githubUrl: 'https://github.com/ITZBOBO/TechStream',
    liveUrl: 'https://techstreamapp.netlify.app/',
    image:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=1400',
  },
  {
    number: '06',
    slug: 'heritage-cinema',
    title: 'Heritage Cinema',
    subtitle: 'Interactive Cinema Pitch Concept',
    description:
      'Responsive cinema concept website built to pitch to a cinema, featuring reusable movie listing components, showtime schedules, and smooth GSAP motion.',
    category: ['Concept', 'Web App'],
    status: 'Live',
    features: [
      'Reusable movie listings, showtime schedules, and editorial sections',
      'Choreographed GSAP animations for immersive browsing',
      'Mobile-first responsive layout engineered for client pitching',
    ],
    tags: ['React', 'JavaScript', 'GSAP', 'HTML5', 'CSS3'],
    githubUrl: 'https://github.com/ITZBOBO',
    liveUrl: 'https://heritage-cinema.vercel.app',
    image:
      'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=1400',
  },
  {
    number: '07',
    slug: 'frzn',
    title: 'FRZN Outerwear',
    subtitle: 'Concept E-Commerce Landing Page',
    description:
      'Responsive outerwear brand concept with a modern product grid, mobile drawer navigation, and an interactive cart sidebar with live quantity and subtotal tracking.',
    category: ['Concept', 'Web App'],
    status: 'Live',
    features: [
      'Interactive cart sidebar with add, remove, quantity tracking, and live total',
      'Clean responsive product grid and mobile navigation drawer',
      'Lightweight vanilla JavaScript & Tailwind CSS implementation',
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'],
    githubUrl: 'https://github.com/ITZBOBO',
    liveUrl: 'https://frzn.netlify.app',
    image:
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1400',
  },
  {
    number: '08',
    slug: 'igloo',
    title: '$IGLOO Web3',
    subtitle: 'Interactive Token Landing Page',
    description:
      'Single-file responsive Web3 token landing page featuring a wallet-connect modal, interactive staking calculator, tokenomics breakdown, and roadmap sections.',
    category: ['Concept', 'Web App'],
    status: 'Live',
    features: [
      'Interactive wallet-connect modal and live staking rewards calculator',
      'Tokenomics breakdown and responsive roadmap presentation',
      'Delivered as a self-contained HTML, CSS, and JavaScript experience',
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Three.js'],
    githubUrl: 'https://github.com/ITZBOBO/IGLOO-CRYTO-WEBSITE',
    liveUrl: 'https://iglooo.netlify.app/',
    image:
      'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=1400',
  },
];

const CATEGORIES = ['All', 'Full-Stack', 'AI SaaS', 'Web App', 'Concept'] as const;

const hasValidLiveUrl = (url?: string) => Boolean(url && url.startsWith('http'));

const PROJECT_EXTS = ['png', 'jpg', 'webp'];

/** Automatically uses custom screenshots from /public/projects/<slug>.(png|jpg|webp) if present */
const ProjectThumbnail = ({
  slug,
  fallback,
  alt,
  className,
}: {
  slug: string;
  fallback: string;
  alt: string;
  className?: string;
}) => {
  const [idx, setIdx] = useState(0);
  const usingFallback = idx >= PROJECT_EXTS.length;
  const src = usingFallback ? fallback : `/projects/${slug}.${PROJECT_EXTS[idx]}`;

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      draggable={false}
      onError={() => {
        if (!usingFallback) setIdx((i) => i + 1);
      }}
      className={className}
    />
  );
};

const ProjectModal = ({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) => {
  const hasArch = Boolean(project && PROJECT_ARCHITECTURES[project.title]);
  const validLive = hasValidLiveUrl(project?.liveUrl);
  const [modalTab, setModalTab] = useState<'preview' | 'architecture'>('preview');

  useEffect(() => {
    if (!project) return;
    // Default to Architecture diagram when a flagship SaaS/AI project has no anonymous live iframe
    setModalTab(!hasValidLiveUrl(project.liveUrl) && PROJECT_ARCHITECTURES[project.title] ? 'architecture' : 'preview');
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        className="absolute inset-0 bg-[#05070F]/85 backdrop-blur-md"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-5xl max-h-[88vh] rounded-2xl bg-[#0D1224] border border-white/[0.12] shadow-[0_24px_80px_rgba(0,0,0,0.75)] flex flex-col overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-white/[0.08] bg-[#0A0E1C]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs text-[#818CF8]">{project.number}</span>
              <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                {project.title}
              </h3>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-primary/15 text-indigo-300 border border-primary/25">
                {project.status}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">{project.subtitle}</p>
          </div>

          <div className="flex items-center gap-2.5">
            {hasArch && (
              <div className="inline-flex items-center rounded-lg bg-white/[0.04] border border-white/[0.08] p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setModalTab('preview')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${modalTab === 'preview'
                    ? 'bg-primary text-white'
                    : 'text-slate-400 hover:text-white'
                    }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  {validLive ? 'Live Preview' : 'Visual'}
                </button>
                <button
                  type="button"
                  onClick={() => setModalTab('architecture')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${modalTab === 'architecture'
                    ? 'bg-primary text-white'
                    : 'text-slate-400 hover:text-white'
                    }`}
                >
                  <Cpu className="w-3.5 h-3.5" />
                  Architecture
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 flex-1 overflow-y-auto">
          <div className="lg:col-span-7 bg-[#070913] p-5 sm:p-6 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-white/[0.08]">
            {modalTab === 'architecture' && hasArch ? (
              <ProjectArchitectureDiagram projectTitle={project.title} />
            ) : validLive ? (
              <div className="w-full h-[320px] sm:h-[420px] rounded-xl overflow-hidden border border-white/[0.1] bg-[#0B0F1F] flex flex-col">
                <div className="px-3.5 py-2.5 bg-[#10162B] border-b border-white/[0.08] flex items-center justify-between gap-3">
                  <div className="flex gap-1.5 shrink-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/75" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/75" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/75" />
                  </div>
                  <span className="font-mono text-[11px] text-slate-400 truncate">
                    {project.liveUrl}
                  </span>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#818CF8] hover:text-white transition-colors shrink-0"
                    aria-label="Open live site in new tab"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
                <iframe
                  src={project.liveUrl}
                  title={`${project.title} live preview`}
                  className="w-full flex-1 border-0 bg-white"
                  loading="lazy"
                />
              </div>
            ) : (
              <div className="relative rounded-xl overflow-hidden border border-white/[0.1] bg-[#0B0F1F]">
                <ProjectThumbnail
                  slug={project.slug}
                  fallback={project.image}
                  alt={project.title}
                  className="w-full h-56 sm:h-72 object-cover opacity-55"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F1F] via-[#0B0F1F]/65 to-transparent" />
                <div className="relative p-6 -mt-20">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-primary/20 border border-primary/30 text-indigo-300 text-xs font-medium mb-3">
                    <Cpu className="w-3.5 h-3.5" />
                    System Architecture Overview
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 p-6 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#818CF8] mb-2.5 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" />
                  Key Highlights
                </h4>
                <ul className="space-y-2.5">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#818CF8] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#818CF8] mb-2.5">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-white/[0.04] border border-white/[0.08] text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/[0.08]">
              {validLive && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-indigo flex-1"
                >
                  <Globe className="w-4 h-4" />
                  Live Demo
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-dark flex-1"
                >
                  <Github className="w-4 h-4" />
                  Source Code
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProjectCard = ({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: () => void;
}) => (
  <article
    onClick={onSelect}
    className="surface-card-hover group cursor-pointer overflow-hidden flex flex-col h-full"
  >
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0E1D] border-b border-white/[0.07]">
      <ProjectThumbnail
        slug={project.slug}
        fallback={project.image}
        alt={project.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-85 group-hover:opacity-100"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D1224] via-transparent to-[#070913]/40" />

      <span className="absolute top-3.5 left-3.5 font-mono text-xs font-semibold px-2 py-0.5 rounded bg-[#070913]/80 text-slate-200 border border-white/[0.12] backdrop-blur-sm">
        {project.number}
      </span>

      <span className="absolute top-3.5 right-3.5 text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#070913]/80 text-indigo-300 border border-primary/30 backdrop-blur-sm">
        {project.status}
      </span>
    </div>

    <div className="p-5 flex-1 flex flex-col">
      <h3 className="font-display text-lg font-bold text-white group-hover:text-indigo-300 transition-colors mb-1.5">
        {project.title}
      </h3>

      <p className="text-sm text-slate-400 leading-relaxed line-clamp-2 mb-4 flex-1">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tags.slice(0, 4).map((tag) => (
          <span
            key={tag}
            className="text-[11px] px-2 py-0.5 rounded bg-white/[0.04] text-slate-300 border border-white/[0.06]"
          >
            {tag}
          </span>
        ))}
        {project.tags.length > 4 && (
          <span className="text-[11px] px-2 py-0.5 rounded bg-white/[0.03] text-slate-500">
            +{project.tags.length - 4}
          </span>
        )}
      </div>

      <div className="pt-3.5 border-t border-white/[0.06] flex items-center justify-between">
        <div className="flex items-center gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-slate-400 hover:text-white transition-colors"
              aria-label={`${project.title} GitHub`}
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          {hasValidLiveUrl(project.liveUrl) && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-slate-400 hover:text-white transition-colors"
              aria-label={`${project.title} Live Demo`}
            >
              <Globe className="w-4 h-4" />
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#818CF8] group-hover:text-[#A78BFA] transition-colors"
        >
          View Project
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </div>
  </article>
);

const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [slideIndex, setSlideIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [showAllGrid, setShowAllGrid] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const touchStartX = useRef<number | null>(null);

  const filtered = PROJECTS.filter(
    (p) => activeCategory === 'All' || p.category.includes(activeCategory)
  );

  // Sync responsive cardsPerView (1 mobile, 2 tablet, 3 desktop)
  useEffect(() => {
    const updateView = () => {
      if (window.innerWidth >= 1024) setCardsPerView(3);
      else if (window.innerWidth >= 768) setCardsPerView(2);
      else setCardsPerView(1);
    };
    updateView();
    window.addEventListener('resize', updateView);
    return () => window.removeEventListener('resize', updateView);
  }, []);

  const maxIndex = Math.max(0, filtered.length - cardsPerView);
  const safeIndex = Math.min(slideIndex, maxIndex);

  const goNext = useCallback(() => {
    setSlideIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const goPrev = useCallback(() => {
    setSlideIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  // Smooth auto-moving carousel (pauses on hover, modal open, reduced motion, or grid mode)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (
      !isAutoPlaying ||
      isHovered ||
      showAllGrid ||
      selectedProject ||
      maxIndex === 0 ||
      prefersReduced
    ) {
      return;
    }

    const timer = window.setInterval(goNext, 3800);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isHovered, showAllGrid, selectedProject, maxIndex, goNext]);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setSlideIndex(0);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 45) {
      if (delta > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  return (
    <section id="projects" className="section-band py-20 lg:py-24">
      <div className="container mx-auto">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#818CF8] mb-3">
            FEATURED PROJECTS
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-6">
            Some of My Recent Work
          </h2>

          {/* Clean Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 border ${active
                    ? 'bg-primary text-white border-primary shadow-[0_6px_18px_-4px_rgba(99,102,241,0.5)]'
                    : 'bg-white/[0.03] text-slate-400 border-white/[0.08] hover:text-white hover:border-white/[0.2]'
                    }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Moving Sliding Carousel OR Full Grid View */}
        {showAllGrid ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
                onSelect={() => {
                  trackVisitorAction(`Viewed ${project.title}`);
                  setSelectedProject(project);
                }}
              />
            ))}
          </div>
        ) : (
          <div
            className="relative overflow-hidden -mx-3 pl-3 pr-10 sm:pr-14 md:px-3 py-2"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
              style={{
                transform: `translate3d(-${(safeIndex * 100) / cardsPerView}%, 0, 0)`,
              }}
            >
              {filtered.map((project) => (
                <div
                  key={project.title}
                  className="shrink-0 px-3"
                  style={{ width: `${100 / cardsPerView}%` }}
                >
                  <ProjectCard
                    project={project}
                    onSelect={() => {
                      trackVisitorAction(`Viewed ${project.title}`);
                      setSelectedProject(project);
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Carousel Controls, Dots, Auto-Slide Toggle & Grid Switch */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          {!showAllGrid && maxIndex > 0 && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous project"
                className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.08] text-slate-400 hover:text-white hover:border-primary/40 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1.5">
                {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${idx === safeIndex
                      ? 'w-6 bg-gradient-to-r from-[#6366F1] to-[#A78BFA]'
                      : 'w-2 bg-white/[0.18] hover:bg-white/[0.38]'
                      }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next project"
                className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.08] text-slate-400 hover:text-white hover:border-primary/40 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                aria-label={isAutoPlaying ? 'Pause auto-slide' : 'Resume auto-slide'}
                title={isAutoPlaying ? 'Pause auto-slide' : 'Play auto-slide'}
                className={`p-2 rounded-lg border transition-colors ${isAutoPlaying
                  ? 'bg-primary/15 border-primary/35 text-indigo-300 hover:bg-primary/25'
                  : 'bg-white/[0.03] border-white/[0.08] text-slate-400 hover:text-white'
                  }`}
              >
                {isAutoPlaying ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          )}

          {filtered.length > cardsPerView && (
            <button
              type="button"
              onClick={() => setShowAllGrid((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-white bg-white/[0.03] border border-white/[0.08] hover:border-white/[0.2] transition-colors"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-[#818CF8]" />
              {showAllGrid ? 'Carousel view' : `View all ${filtered.length}`}
            </button>
          )}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default ProjectsSection;
