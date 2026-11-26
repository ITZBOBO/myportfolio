# Design System — ITZBOBO Portfolio (2026 Redesign)

## 1. Visual Direction
Clean midnight-indigo developer portfolio modeled after modern SaaS product surfaces: restrained ambient depth, strong typographic hierarchy, crisp 1px borders, and zero decorative clutter (no scanlines, floating cars, or particle noise).

## 2. Color Tokens (`src/index.css`)
| Token | HSL | Hex Approx | Usage |
| :--- | :--- | :--- | :--- |
| `--background` | `230 48% 5%` | `#070913` | Base page background (Hero, Skills, Experience, Footer) |
| `--surface` | `229 40% 8%` | `#0C101E` | Alternating section bands (About, Projects, Contact) |
| `--card` | `229 36% 10%` | `#101526` | Elevated cards and dialogs |
| `--foreground` | `210 40% 98%` | `#F8FAFC` | Primary headings and body emphasis |
| `--muted-foreground` | `218 18% 66%` | `#94A3B8` | Body copy, captions, secondary metadata |
| `--primary` | `245 86% 67%` | `#6366F1` | Primary brand indigo, CTA buttons, active states |
| `--secondary` | `263 85% 68%` | `#8B5CF6` | Gradient partner for indigo accents and progress fills |
| `--border` | `228 24% 16%` | `rgba(255,255,255,0.08)` | Hairline borders and stat grid dividers |

## 3. Typography (`index.html`, `tailwind.config.ts`)
- **Display / Headings:** `Plus Jakarta Sans` (600, 700, 800) with `-0.025em` tight tracking.
- **Body / UI:** `Inter` (400, 500, 600, 700), clean anti-aliased rendering.
- **Code & Technical Metadata:** `JetBrains Mono` (400, 500, 600) reserved for the Hero floating `</> Code` snippet, project numbers (`01`, `02`), skill percentages, and optional interactive terminal.

## 4. Component Standards
- **Section Rhythm:** Strict alternation between `--background` and `.section-band` (`bg-surface border-y border-white/[0.06]`) with `py-20 lg:py-24`.
- **Container:** Max width `1240px`, responsive horizontal padding (`1.25rem` mobile → `2rem` desktop).
- **Primary Button (`.btn-indigo`):** Linear gradient `#6366F1 → #8B5CF6`, `rounded-lg`, subtle indigo drop shadow, `active:scale-[0.98]`.
- **Secondary Button (`.btn-outline-dark`):** `bg-white/[0.03] border-white/[0.14]`, crisp hover elevation.
- **Cards (`.surface-card-hover`):** `rounded-xl`, `border-white/[0.08]`, subtle hover border highlight to `primary/40` and `-translate-y-0.5`.

## 5. Responsive Rules
- **Desktop (`1280px–1440px`):** 2-column Hero, 2-column About + 2×2 hairline stats grid, 3×3 Skills grid, 3-column Projects grid, 7/5 Experience & Education split, 3-column Contact band.
- **Tablet (`768px`):** Centered header navigation, 2-column Projects & Skills grids, balanced vertical stacking on Hero & About.
- **Mobile (`360px–390px`):** Single-column layout, accessible hamburger menu with direct `Hire Me` and `Download CV` actions, zero horizontal overflow (`overflow-x-clip`).
