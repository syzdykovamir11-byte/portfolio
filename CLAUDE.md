# CLAUDE.md — Portfolio Codebase Guide

## Project Overview

Personal portfolio for Amir Hamidov. Single-page Next.js application with hash-based navigation, Framer Motion animations, and a brutalist/minimal dark design aesthetic.

**Live URL:** Deployed on Vercel  
**Owner:** syzdykovamir11@gmail.com

---

## Tech Stack

| Tool | Version | Role |
|------|---------|------|
| Next.js | 16.2.4 | Framework (App Router) |
| React | 19.2.4 | UI |
| TypeScript | ^5 | Strict typing (no `any`) |
| Tailwind CSS | ^4 | Utility-first styling |
| Framer Motion | ^12 | All animations |
| Geist | bundled | Primary typeface (sans + mono) |

---

## Directory Structure

```
portfolio/
├── app/
│   ├── layout.tsx        # Root layout: metadata, Geist fonts, viewport
│   ├── page.tsx          # Home page — composes all section components
│   └── globals.css       # CSS variables, Tailwind import, base styles
├── components/
│   ├── About/index.tsx
│   ├── Contact/index.tsx
│   ├── CustomCursor/index.tsx
│   ├── Hero/index.tsx
│   ├── Navbar/index.tsx
│   ├── Projects/index.tsx
│   ├── Skills/index.tsx
│   └── ThemeProvider/index.tsx
├── public/               # Static SVG assets (Next.js defaults)
├── skills/               # Skill documentation (page.md)
├── CLAUDE.md             # This file
├── AGENTS.md             # Next.js agent rules
├── next.config.ts        # Minimal Next.js config
├── tailwind.config.json  # Tailwind v4 via @tailwindcss/postcss
├── tsconfig.json         # Strict TS, path alias @/* → root
└── package.json
```

There are **no** `/lib`, `/utils`, `/hooks`, or `/api` directories. All logic is component-local.

---

## Page Architecture

`app/page.tsx` is a single composition file — no logic, just component assembly:

```tsx
<ThemeProvider>
  <CustomCursor />  {/* desktop-only: className="hidden md:block" */}
  <Navbar />
  <main>
    <Hero />
    <About />
    <Projects />
    <Skills />
    <Contact />
  </main>
  <footer>...</footer>
</ThemeProvider>
```

Navigation uses **hash anchors** (`#hero`, `#about`, `#projects`, `#skills`, `#contact`). There are no additional routes.

---

## Component Map

| Component | Section ID | Key Features |
|-----------|-----------|--------------|
| `ThemeProvider` | — | Context for dark/light, localStorage persistence, `data-theme` on `<html>` |
| `CustomCursor` | — | Spring-physics follower cursor, ring on hover, desktop only |
| `Navbar` | — | Fixed, scroll-triggered backdrop blur, hamburger mobile menu, theme toggle |
| `Hero` | `#hero` | Parallax scroll, animated name reveal, stats counter, CTA buttons |
| `About` | `#about` | 2-col responsive, offset border design, floating badge, skill tags |
| `Projects` | `#projects` | 6 project cards in 2×3 grid, per-card accent colors, hover animations |
| `Skills` | `#skills` | Animated progress bars (0–100%), 3 categories: Design / Dev / Tools |
| `Contact` | `#contact` | Form with loading/success states, social links, email link |

---

## Styling System

### CSS Variables (in `globals.css`)

Always use CSS variables for color — never hardcode hex values in components.

**Dark mode (default, `:root`):**
```css
--background: #0a0a0a
--foreground: #ededed
--accent: #00ff88
--accent-dim: rgba(0, 255, 136, 0.1)
--surface: #111111
--surface-2: #1a1a1a
--border: #222222
--text-muted: #666666
```

**Light mode (`[data-theme="light"]`):**
```css
--background: #f5f5f0
--foreground: #0a0a0a
--accent: #00b85a
--accent-dim: rgba(0, 184, 90, 0.1)
--surface: #ebebeb
--surface-2: #e0e0e0
--border: #d0d0d0
--text-muted: #888888
```

### Tailwind v4 Theme Mapping

In `@theme inline` block, CSS vars are mapped so Tailwind classes like `text-foreground`, `bg-background`, `text-accent` work:

```css
--color-background: var(--background);
--color-foreground: var(--foreground);
--color-accent: var(--accent);
```

### Applying Colors

**Prefer Tailwind utilities** when a CSS variable is mapped:
```tsx
<p className="text-foreground">...</p>
```

**Use inline style only** for unmapped variables (e.g., `--accent-dim`, `--surface`, `--border`):
```tsx
<div style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
```

> Note: `page.tsx` itself uses inline styles for `var(--border)` — this is an accepted exception for the layout shell. Components should prefer the CSS variable approach.

---

## Component Conventions

### File Location
```
components/ComponentName/index.tsx
```

### Structure Template
```tsx
'use client'

import { motion } from 'framer-motion'

interface ComponentNameProps {
  className?: string
  // other typed props
}

export default function ComponentName({ className }: ComponentNameProps) {
  return (
    <section id="section-id" className={className}>
      {/* content */}
    </section>
  )
}
```

### Rules
- Always `'use client'` — all components are client components
- Export as `default`
- Type all props with `interface`, never `type` alias for props
- Always accept `className?: string` as a prop
- No inline styles except for CSS variable references not mapped in Tailwind
- No hardcoded color values (`#hex`, `rgb()`, named colors)
- No TypeScript `any`

---

## Animation Conventions (Framer Motion)

### Standard Easing
```tsx
ease: [0.22, 1, 0.36, 1]  // custom cubic-bezier used throughout
```

### Duration Range
- Fast interactions: `0.3s`
- Section reveals: `0.6s`
- Theme transitions: `0.4s` (in CSS)

### Scroll-Triggered Animations
Use `whileInView` + `viewport={{ once: true }}`:
```tsx
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
>
```

### Staggered Children
```tsx
<motion.div variants={containerVariants}>
  {items.map((item, i) => (
    <motion.div
      key={item.id}
      variants={itemVariants}
      transition={{ delay: i * 0.1 }}
    >
```

### Spring Physics (CustomCursor)
```tsx
useSpring(value, { stiffness: 400, damping: 30 })
```

---

## ThemeProvider Pattern

```tsx
// Access theme anywhere with:
const { theme, toggleTheme } = useTheme()

// theme is 'dark' | 'light'
// ThemeProvider sets data-theme="light" on <html> for light mode
// Dark mode is the default (:root CSS vars)
```

Persistence via `localStorage` key `'theme'`. Initial value read on mount to avoid hydration mismatch.

---

## TypeScript Configuration

- **Strict mode:** enabled (no implicit `any`, strict null checks)
- **Path alias:** `@/` maps to the project root
- **Target:** ES2017
- **Module resolution:** bundler
- **No `any`** — enforced by rule and TS strict mode

```tsx
// Correct — use @/ alias for all imports
import Hero from '@/components/Hero'
import type { SomeType } from '@/types'
```

---

## Development Commands

```bash
npm run dev      # Start dev server at localhost:3000
npm run build    # Production build (runs type checking)
npm run start    # Serve production build
npm run lint     # ESLint check
```

---

## Hard Rules for AI Assistants

1. **No inline styles** — only exception: referencing CSS variables not mapped in Tailwind (`var(--border)`, `var(--surface)`, etc.)
2. **No hardcoded colors** — every color must come from a CSS variable
3. **No TypeScript `any`** — use proper types or `unknown` + type guards
4. **No new routes** — this is a single-page portfolio; add sections as new components, not new pages
5. **No new dependencies** without strong justification — the stack is intentionally minimal
6. **No `/lib` or `/utils` folders** — keep logic component-local
7. **Mobile-first** — start with mobile Tailwind classes, extend with `md:`, `lg:` prefixes
8. **Framer Motion for all animation** — no CSS animations or keyframes for interactive elements
9. **Component path:** always `components/Name/index.tsx`, never flat files
10. **Every new section** needs an `id` attribute for hash navigation

---

## Design Language

- **Aesthetic:** Brutalist/minimal — sparse, geometric, high-contrast
- **Primary accent:** Neon green (`#00ff88` dark / `#00b85a` light)
- **Typography:** Large, bold display text with `clamp()` for responsive scaling; monospace for labels/metadata/tags
- **Spacing:** Generous padding sections (`py-20 md:py-32`), constrained width (`max-w-7xl mx-auto px-6`)
- **Borders:** Thin (`1px`), always `var(--border)` colored
- **Cards:** `var(--surface)` background, hover lifts with `translateY(-4px)` + box-shadow accent glow
- **Custom cursor:** Desktop only (`hidden md:block`) — hides default OS cursor on pointer devices

---

## Accessibility Notes

- Semantic HTML: `<section>`, `<nav>`, `<main>`, `<footer>`, `<article>`
- ARIA labels on icon-only buttons
- `role="contentinfo"` on footer
- Proper heading hierarchy per section
- Focus management in mobile nav (closes on `Escape` key)
- Custom cursor disabled on touch/non-pointer devices
