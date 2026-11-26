import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/all';
import { SplitText } from 'gsap/SplitText';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger, Flip, SplitText, ScrambleTextPlugin);

/* ------------------------------------------------------------------ */
/*  Drop your own photos into /public/gallery/ with these filenames   */
/*  (.jpg, .png, .webp, or .jpeg) and they will replace the fallback. */
/* ------------------------------------------------------------------ */

type Category = 'App UI' | 'Builder Life' | 'Milestones';

interface VaultItem {
  id: string;
  src: string; // base path inside /public/gallery/
  fallbackSrc: string; // clean fallback until custom photo is dropped
  title: string;
  tag: string;
  category: Category;
  caption: string;
  span: string;
}

const ITEMS: VaultItem[] = [
  {
    id: '01',
    src: '/gallery/01-builder-setup',
    fallbackSrc: '/profile_preview.png',
    title: 'Builder Mode',
    tag: 'AGBOOLA ENOCH',
    category: 'Builder Life',
    caption:
      'Where RepoPilot, SocioBud, and BOBO AI come together — clean architecture, dark mode, and TypeScript end-to-end.',
    span: 'col-span-2 row-span-2',
  },
  {
    id: '02',
    src: '/gallery/02-runsa-defense',
    fallbackSrc:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1400',
    title: 'RUNSA Voting — Demo Day',
    tag: 'ADOPTED 2026',
    category: 'Milestones',
    caption:
      "Presenting the RUNSA Digital Voting System — adopted by Redeemer's University in 2026 for student elections.",
    span: 'col-span-2',
  },
  {
    id: '03',
    src: '/gallery/03-runsa-dashboard',
    fallbackSrc:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200',
    title: 'RUNSA Audit Log UI',
    tag: 'SHA-256 LOGS',
    category: 'App UI',
    caption:
      'Behind the login wall: live election tally, 4-role RBAC controls, and the tamper-evident hash-chain audit log.',
    span: '',
  },
  {
    id: '04',
    src: '/gallery/04-repopilot-editor',
    fallbackSrc:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1200',
    title: 'RepoPilot — Commit Scheduler',
    tag: 'CLAUDE API',
    category: 'App UI',
    caption:
      'Built-in code editor reviewing AI-generated commit plans before Octokit pushes real files to GitHub.',
    span: 'md:row-span-2',
  },
  {
    id: '05',
    src: '/gallery/05-sociobud-dashboard',
    fallbackSrc:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1400',
    title: 'SocioBud — 26-Screen UI',
    tag: 'DESIGN SYSTEM',
    category: 'App UI',
    caption:
      'Analytics dashboard and brand-aware Claude AI content assistant from SocioBud Design System v1.0.',
    span: 'md:col-span-2',
  },
  {
    id: '06',
    src: '/gallery/06-bsc-milestone',
    fallbackSrc: '/profile.png',
    title: "BSc Computer Science '26",
    tag: "REDEEMER'S UNI",
    category: 'Milestones',
    caption:
      "Graduating with a BSc in Computer Science from Redeemer's University, Ede, Osun State — Class of 2026.",
    span: '',
  },
];

const FILTERS = ['All', 'App UI', 'Builder Life', 'Milestones'] as const;
type Filter = (typeof FILTERS)[number];

const EXTENSIONS = ['jpg', 'png', 'webp', 'jpeg'];
const SCRAMBLE_CHARS = '01<>/[]{}#+-';
const CARD_CLIP_OPEN = 'inset(0% 0% 0% 0% round 14px)';
const CARD_CLIP_CLOSED = 'inset(100% 0% 0% 0% round 14px)';
const pad = (n: number) => String(n).padStart(2, '0');

const VaultImage = ({
  src,
  fallbackSrc,
  alt,
  className,
}: {
  src: string;
  fallbackSrc: string;
  alt: string;
  className?: string;
}) => {
  const [extIdx, setExtIdx] = useState(0);
  const usingFallback = extIdx >= EXTENSIONS.length;
  const resolvedSrc = usingFallback ? fallbackSrc : `${src}.${EXTENSIONS[extIdx]}`;

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      loading="lazy"
      draggable={false}
      onError={() => {
        if (!usingFallback) setExtIdx((i) => i + 1);
      }}
      className={cn('w-full h-full object-cover object-top', className)}
    />
  );
};

const getCard = (id: string) =>
  document.querySelector<HTMLElement>(`.vault-item[data-id="${id}"] .vault-card`);

const setCardsHidden = (hiddenId: string | null) => {
  document.querySelectorAll<HTMLElement>('.vault-card').forEach((card) => {
    const itemId = card.closest<HTMLElement>('.vault-item')?.dataset.id;
    card.style.visibility = hiddenId && itemId === hiddenId ? 'hidden' : '';
  });
};

const fromCardRect = (s: DOMRect, t: DOMRect) => {
  const k = Math.max(s.width / t.width, s.height / t.height);
  const insetX = ((1 - s.width / (t.width * k)) / 2) * 100;
  const insetY = ((1 - s.height / (t.height * k)) / 2) * 100;
  return {
    x: s.left + s.width / 2 - (t.left + t.width / 2),
    y: s.top + s.height / 2 - (t.top + t.height / 2),
    scale: k,
    clipPath: `inset(${insetY}% ${insetX}% ${insetY}% ${insetX}% round ${14 / k}px)`,
  };
};

const Lightbox = ({
  items,
  index,
  onIndexChange,
  onClose,
}: {
  items: VaultItem[];
  index: number;
  onIndexChange: (i: number) => void;
  onClose: () => void;
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const prevIndexRef = useRef<number | null>(null);
  const dirRef = useRef<1 | -1>(1);
  const closingRef = useRef(false);
  const item = items[index];

  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useLayoutEffect(() => {
    const root = rootRef.current;
    const slot = slotRef.current;
    const media = mediaRef.current;
    if (!root || !slot || !media) return;

    const isOpening = prevIndexRef.current === null;

    const ctx = gsap.context(() => {
      if (isOpening) {
        const tl = gsap.timeline();
        tl.fromTo(
          '.lb-backdrop',
          { opacity: 0 },
          { opacity: 1, duration: 0.45, ease: 'power2.out' },
          0
        );

        const card = getCard(item.id);
        if (card && !reduceMotion) {
          const from = fromCardRect(
            card.getBoundingClientRect(),
            slot.getBoundingClientRect()
          );
          tl.fromTo(
            media,
            from,
            {
              x: 0,
              y: 0,
              scale: 1,
              clipPath: CARD_CLIP_OPEN,
              duration: 0.85,
              ease: 'expo.inOut',
            },
            0
          );
        } else {
          tl.fromTo(
            media,
            { opacity: 0, scale: 0.94 },
            { opacity: 1, scale: 1, duration: 0.45 },
            0
          );
        }

        tl.from(
          '.lb-chrome',
          { opacity: 0, y: 20, stagger: 0.06, duration: 0.6, ease: 'power3.out' },
          0.45
        );
      } else if (!reduceMotion) {
        const dir = dirRef.current;
        gsap.fromTo(
          '.lb-img-fg',
          {
            clipPath:
              dir > 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)',
            scale: 1.1,
          },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            duration: 0.85,
            ease: 'expo.out',
          }
        );
      }

      if (!reduceMotion) {
        gsap.to('.lb-title', {
          duration: 0.85,
          delay: isOpening ? 0.5 : 0.08,
          scrambleText: { text: item.title, chars: SCRAMBLE_CHARS, speed: 0.65 },
        });

        const split = new SplitText('.lb-caption', { type: 'words', mask: 'words' });
        gsap.from(split.words, {
          yPercent: 110,
          opacity: 0,
          stagger: 0.015,
          duration: 0.6,
          ease: 'power3.out',
          delay: isOpening ? 0.55 : 0.12,
        });
      }
    }, root);

    setCardsHidden(item.id);
    prevIndexRef.current = index;

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  const close = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;

    const root = rootRef.current;
    const slot = slotRef.current;
    const media = mediaRef.current;
    if (!root || !slot || !media) {
      setCardsHidden(null);
      onClose();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setCardsHidden(null);
        onClose();
      },
    });

    gsap.killTweensOf(media);
    tl.to(
      root.querySelectorAll('.lb-chrome'),
      { opacity: 0, y: 12, duration: 0.22, stagger: 0.03 },
      0
    );

    const card = getCard(item.id);
    if (card && !reduceMotion) {
      const to = fromCardRect(
        card.getBoundingClientRect(),
        slot.getBoundingClientRect()
      );
      tl.to(media, { ...to, duration: 0.72, ease: 'expo.inOut' }, 0.04);
    } else {
      tl.to(media, { opacity: 0, scale: 0.94, duration: 0.3 }, 0);
    }

    tl.to(
      root.querySelector('.lb-backdrop'),
      { opacity: 0, duration: 0.45, ease: 'power2.in' },
      0.25
    );
  }, [item.id, onClose, reduceMotion]);

  const go = useCallback(
    (dir: 1 | -1) => {
      if (closingRef.current) return;
      dirRef.current = dir;
      onIndexChange((index + dir + items.length) % items.length);
    },
    [index, items.length, onIndexChange]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close, go]);

  useEffect(() => {
    const body = document.body;
    const prevOverflow = body.style.overflow;
    body.style.overflow = 'hidden';
    return () => {
      body.style.overflow = prevOverflow;
      setCardsHidden(null);
    };
  }, []);

  return createPortal(
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <div
        className="lb-backdrop absolute inset-0 bg-[#05070F]/92 backdrop-blur-xl"
        onClick={close}
      />

      {/* Top HUD */}
      <div className="lb-chrome absolute top-4 md:top-6 left-4 md:left-8 right-4 md:right-8 flex items-center justify-between font-mono text-xs z-20">
        <span className="text-[#818CF8] tracking-widest">
          GALLERY // {item.id}
          <span className="text-slate-500 ml-2">
            {pad(index + 1)} / {pad(items.length)}
          </span>
        </span>
        <button
          type="button"
          onClick={close}
          aria-label="Close gallery"
          className="p-2.5 rounded-full bg-white/[0.05] border border-white/[0.12] text-slate-200 hover:text-white hover:border-primary/50 hover:rotate-90 transition-all duration-300"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="relative z-10 flex flex-col items-center w-full max-w-5xl pointer-events-none">
        <div ref={slotRef} className="relative w-full h-[52vh] md:h-[62vh]">
          <div
            ref={mediaRef}
            className="absolute inset-0 rounded-2xl overflow-hidden border border-white/[0.12] bg-[#0D1224] shadow-[0_24px_80px_rgba(0,0,0,0.8)] will-change-transform pointer-events-auto"
          >
            <VaultImage
              key={`bg-${item.id}`}
              src={item.src}
              fallbackSrc={item.fallbackSrc}
              alt=""
              className="absolute inset-0 object-cover blur-2xl scale-110 opacity-25"
            />
            <VaultImage
              key={`fg-${item.id}`}
              src={item.src}
              fallbackSrc={item.fallbackSrc}
              alt={item.title}
              className="lb-img-fg absolute inset-0 object-contain object-center"
            />
          </div>
        </div>

        <div className="lb-chrome mt-6 w-full flex flex-col md:flex-row md:items-end md:justify-between gap-5 pointer-events-auto">
          <div className="max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A78BFA]">
              {item.category}
            </span>
            <h3
              key={`t-${item.id}`}
              className="lb-title font-display text-2xl md:text-3xl font-bold text-white mt-1"
            >
              {item.title}
            </h3>
            <p
              key={`c-${item.id}`}
              className="lb-caption text-sm text-slate-400 mt-2 leading-relaxed"
            >
              {item.caption}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="p-2.5 rounded-lg bg-white/[0.05] border border-white/[0.12] text-slate-200 hover:text-white hover:border-primary/50 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-1.5">
              {items.map((it, i) => (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => {
                    if (i === index) return;
                    dirRef.current = i > index ? 1 : -1;
                    onIndexChange(i);
                  }}
                  aria-label={`Go to ${it.title}`}
                  className={cn(
                    'h-1.5 rounded-full transition-all duration-300',
                    i === index
                      ? 'w-6 bg-gradient-to-r from-[#6366F1] to-[#A78BFA]'
                      : 'w-1.5 bg-white/[0.2] hover:bg-white/[0.4]'
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className="p-2.5 rounded-lg bg-white/[0.05] border border-white/[0.12] text-slate-200 hover:text-white hover:border-primary/50 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

const revealCards = (els: HTMLElement[]) => {
  const fresh = els.filter((el) => el.dataset.revealed !== '1');
  if (!fresh.length) return;
  fresh.forEach((el) => (el.dataset.revealed = '1'));

  gsap.to(fresh, {
    clipPath: CARD_CLIP_OPEN,
    y: 0,
    duration: 1.15,
    ease: 'expo.out',
    stagger: 0.1,
  });
  gsap.to(
    fresh.map((el) => el.querySelector('.vault-img')),
    { scale: 1, duration: 1.5, ease: 'expo.out', stagger: 0.1 }
  );
  fresh.forEach((el, i) => {
    const tag = el.querySelector<HTMLElement>('.vault-tag');
    if (!tag) return;
    gsap.to(tag, {
      duration: 0.9,
      delay: 0.25 + i * 0.1,
      scrambleText: { text: tag.dataset.text || '', chars: SCRAMBLE_CHARS, speed: 0.6 },
    });
  });
};

const GallerySection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<Filter>('All');
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const visibleItems =
    filter === 'All' ? ITEMS : ITEMS.filter((i) => i.category === filter);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const split = new SplitText('.vault-title-split', {
          type: 'chars',
          mask: 'chars',
        });

        gsap
          .timeline({
            scrollTrigger: { trigger: section, start: 'top 78%', once: true },
          })
          .from('.vault-eyebrow', { y: 12, opacity: 0, duration: 0.5 })
          .from(
            split.chars,
            {
              yPercent: 110,
              rotateX: -75,
              stagger: 0.03,
              duration: 0.9,
              ease: 'expo.out',
            },
            '<0.08'
          )
          .from(
            '.vault-title-accent',
            {
              clipPath: 'inset(0% 100% 0% 0%)',
              x: -18,
              duration: 0.95,
              ease: 'expo.inOut',
            },
            '<0.2'
          )
          .from(
            '.vault-sub',
            { y: 18, opacity: 0, duration: 0.7, ease: 'power3.out' },
            '<0.15'
          )
          .from(
            '.vault-filter',
            {
              y: 14,
              opacity: 0,
              stagger: 0.06,
              duration: 0.5,
              ease: 'back.out(1.6)',
            },
            '<0.1'
          );

        const cards = gsap.utils.toArray<HTMLElement>('.vault-card');
        gsap.set(cards, { clipPath: CARD_CLIP_CLOSED, y: 70 });
        gsap.set('.vault-img', { scale: 1.35 });

        ScrollTrigger.batch(cards, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) => revealCards(batch as HTMLElement[]),
        });

        gsap.utils.toArray<HTMLElement>('.vault-item').forEach((item) => {
          const media = item.querySelector('.vault-media');
          if (!media) return;
          gsap.fromTo(
            media,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: 'none',
              scrollTrigger: {
                trigger: item,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.5,
              },
            }
          );
        });

        return () => {
          gsap.utils
            .toArray<HTMLElement>('.vault-card')
            .forEach((c) => delete c.dataset.revealed);
        };
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleFilter = (next: Filter) => {
    const grid = gridRef.current;
    if (next === filter || !grid) return;

    const items = gsap.utils.toArray<HTMLElement>('.vault-item', grid);
    const cards = items
      .map((i) => i.querySelector<HTMLElement>('.vault-card'))
      .filter((c): c is HTMLElement => Boolean(c));

    cards.forEach((c) => (c.dataset.revealed = '1'));
    gsap.set(cards, { clipPath: CARD_CLIP_OPEN, y: 0 });
    gsap.set(
      items.map((i) => i.querySelector('.vault-img')),
      { scale: 1 }
    );

    const state = Flip.getState(items);

    items.forEach((item) => {
      const match = next === 'All' || item.dataset.cat === next;
      item.style.display = match ? '' : 'none';
    });

    Flip.from(state, {
      duration: 0.8,
      ease: 'expo.inOut',
      absolute: true,
      stagger: 0.04,
      onEnter: (els) =>
        gsap.fromTo(
          els,
          { opacity: 0, scale: 0.72 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.7,
            ease: 'back.out(1.4)',
            delay: 0.2,
          }
        ),
      onLeave: (els) =>
        gsap.to(els, { opacity: 0, scale: 0.72, duration: 0.4, ease: 'power2.in' }),
      onComplete: () => ScrollTrigger.refresh(),
    });

    setFilter(next);
  };

  const isHoverDevice = () => window.matchMedia('(hover: hover)').matches;

  const handleEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!isHoverDevice()) return;
    const card = e.currentTarget;
    gsap.to(card.querySelector('.vault-img'), {
      scale: 1.07,
      duration: 0.85,
      ease: 'power3.out',
      overwrite: 'auto',
    });
    const tag = card.querySelector<HTMLElement>('.vault-tag');
    if (tag) {
      gsap.to(tag, {
        duration: 0.55,
        overwrite: 'auto',
        scrambleText: {
          text: tag.dataset.text || '',
          chars: SCRAMBLE_CHARS,
          speed: 0.8,
        },
      });
    }
  };

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!isHoverDevice()) return;
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;

    gsap.to(card, {
      rotationY: px * 8,
      rotationX: -py * 8,
      transformPerspective: 1000,
      duration: 0.55,
      ease: 'power3.out',
      overwrite: 'auto',
    });
    gsap.to(card.querySelector('.vault-glare'), {
      x: e.clientX - r.left,
      y: e.clientY - r.top,
      opacity: 1,
      duration: 0.45,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  };

  const handleLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    const card = e.currentTarget;
    gsap.to(card, {
      rotationX: 0,
      rotationY: 0,
      duration: 0.9,
      ease: 'elastic.out(1, 0.5)',
      overwrite: 'auto',
    });
    gsap.to(card.querySelector('.vault-glare'), {
      opacity: 0,
      duration: 0.35,
      overwrite: 'auto',
    });
    gsap.to(card.querySelector('.vault-img'), {
      scale: 1,
      duration: 0.85,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  };

  const openItem = (id: string) => {
    const idx = visibleItems.findIndex((v) => v.id === id);
    if (idx >= 0) setActiveIdx(idx);
  };

  const countFor = (f: Filter) =>
    f === 'All' ? ITEMS.length : ITEMS.filter((i) => i.category === f).length;

  return (
    <section id="gallery" ref={sectionRef} className="py-20 lg:py-24 relative overflow-hidden">
      <div
        className="pointer-events-none absolute top-1/3 -left-40 w-[440px] h-[440px] bg-[#6366F1]/10 rounded-full blur-[140px]"
        aria-hidden="true"
      />

      <div className="container mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <p className="vault-eyebrow text-[11px] font-semibold uppercase tracking-[0.18em] text-[#818CF8] mb-3">
              VISUAL GALLERY
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-[1.1] [perspective:600px]">
              <span className="vault-title-split inline-block">Behind the</span>{' '}
              <span className="vault-title-accent text-gradient-indigo inline-block">
                Builds
              </span>
            </h2>
            <p className="vault-sub text-slate-400 text-sm sm:text-base mt-3 max-w-xl">
              App screens, build milestones, and moments along the way — click
              any frame to inspect full screen.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => handleFilter(f)}
                className={cn(
                  'vault-filter px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200 flex items-center gap-2',
                  filter === f
                    ? 'bg-primary text-white border-primary shadow-[0_6px_18px_-4px_rgba(99,102,241,0.5)]'
                    : 'bg-white/[0.03] text-slate-400 border-white/[0.08] hover:border-white/[0.2] hover:text-white'
                )}
              >
                {f}
                <span
                  className={cn(
                    'text-[10px] px-1.5 py-0.5 rounded-full font-mono',
                    filter === f
                      ? 'bg-white/20 text-white'
                      : 'bg-white/[0.06] text-slate-400'
                  )}
                >
                  {countFor(f)}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Bento Grid (True 2-col Bento on Mobile, 4-col on Desktop) */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-4 auto-rows-[160px] sm:auto-rows-[200px] md:auto-rows-[230px] grid-flow-dense gap-3 sm:gap-4 md:gap-5"
        >
          {ITEMS.map((item) => (
            <div
              key={item.id}
              data-id={item.id}
              data-cat={item.category}
              className={cn('vault-item relative', item.span)}
            >
              <button
                type="button"
                onClick={() => openItem(item.id)}
                onMouseEnter={handleEnter}
                onMouseMove={handleMove}
                onMouseLeave={handleLeave}
                aria-label={`Open ${item.title}`}
                className="vault-card group relative block w-full h-full rounded-[14px] overflow-hidden border border-white/[0.09] hover:border-primary/50 bg-[#0D1224] text-left transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary will-change-transform [transform-style:preserve-3d]"
              >
                <div className="vault-media absolute inset-x-0 -top-[10%] -bottom-[10%]">
                  <VaultImage
                    src={item.src}
                    fallbackSrc={item.fallbackSrc}
                    alt={item.title}
                    className="vault-img"
                  />
                </div>

                {/* Subtle Indigo Cinematic Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#070913] via-[#070913]/35 to-transparent opacity-90 group-hover:opacity-75 transition-opacity duration-400" />
                <div className="vault-glare absolute top-0 left-0 w-64 h-64 -ml-32 -mt-32 rounded-full bg-[radial-gradient(circle,rgba(129,140,248,0.32),transparent_65%)] opacity-0 pointer-events-none mix-blend-screen" />

                {/* Top Tag + Expand Icon */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                  <span
                    className="vault-tag font-mono text-[10px] tracking-[0.14em] text-indigo-300 bg-[#070913]/80 backdrop-blur px-2.5 py-1 rounded-md border border-white/[0.1]"
                    data-text={`${item.id} // ${item.tag}`}
                  >
                    {`${item.id} // ${item.tag}`}
                  </span>
                  <span className="p-1.5 rounded-md bg-[#070913]/80 border border-white/[0.12] text-indigo-300 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>

                {/* Bottom Metadata */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 [transform:translateZ(24px)]">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A78BFA]">
                    {item.category}
                  </span>
                  <h3 className="font-display text-base sm:text-lg font-bold text-white mt-0.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-300/85 mt-1 line-clamp-2 max-w-md opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    {item.caption}
                  </p>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>

      {activeIdx !== null && (
        <Lightbox
          items={visibleItems}
          index={activeIdx}
          onIndexChange={setActiveIdx}
          onClose={() => setActiveIdx(null)}
        />
      )}
    </section>
  );
};

export default GallerySection;
