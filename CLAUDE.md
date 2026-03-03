# CLAUDE.md — Project Guide & Design System

## Project Overview

**Stack:** Nuxt 4 · Vue 3 · TypeScript · Tailwind CSS v4 · pnpm
**Type:** Web3 / Crypto product
**Aesthetic:** Light iridescent, frosted glass, spacious & elegant

### Commands

```bash
pnpm generate     # Static site generation
pnpm typecheck    # TypeScript type checking (run before commits)
pnpm lint:fix     # ESLint auto-fix
```

Always use `pnpm` — never `npx`, `npm`, or `yarn`.

### Key Libraries

| Package | Purpose |
|---------|---------|
| `v-gsap-nuxt` | GSAP animation directives + composable |
| `@nuxt/fonts` | Bricolage Grotesque, Plus Jakarta Sans, Noto Serif |
| `@nuxt/icon` | Icon component — `heroicons` + `hugeicons` sets |
| `tailwindcss` v4 | CSS with `@theme` design tokens in `app/assets/css/main.css` |

---

## Code Conventions

- **SFC order:** `<template>` → `<script lang="ts" setup>` → `<style lang="scss" scoped>`
- **Fully type-safe.** No `any`. Use `defineProps<{}>()` / `defineEmits<{}>()` with TS generics. Use `import type { ... }`.
- **Components:** PascalCase. **Composables:** `use` prefix. **Types:** PascalCase + purpose suffix.
- Prefer Tailwind utilities. Scoped styles only when needed.

---

## Design Philosophy

1. **Light Iridescent** — White base + shifting holographic accents (violet → cyan → pink). Glass panels over soft gradient mesh.
2. **Spacious & Elegant** — Generous whitespace, large touch targets, unhurried layout. Centered, symmetrical compositions.
3. **Frosted Glass** — `.glass` / `.glass-elevated` / `.glass-subtle` for all surfaces. Glass over `bg-mesh` = signature look.
4. **Decorative Depth** — Oversized parallax blurred blobs (`bg-iris-*/8`, `blur-3xl`) float behind content for ambient color.
5. **Motion with Purpose** — Timeline-sequenced entrances, scroll-triggered reveals, magnetic buttons. No gratuitous animation.
6. **No Generic AI Slop** — No Inter/Roboto, no system fonts, no flat unstyled sections. Every surface has glass or mesh.

---

## Color System

Tokens defined in `app/assets/css/main.css` via `@theme`. Key classes:

**Surfaces:** `bg-base` · `bg-surface` · `bg-surface-elevated` · `bg-surface-sunken`
**Text:** `text-text-primary` (#1A1A2E) · `text-text-secondary` · `text-text-muted` · `text-text-inverse`
**Iridescent:** `iris-violet` · `iris-cyan` · `iris-pink` · `iris-blue` · `iris-teal` (use as `text-*` / `bg-*`)
**Interactive:** `bg-interactive` · `hover:bg-interactive-hover` · `active:bg-interactive-active`
**Semantic:** `success` · `warning` · `error` · `info`

### Utility Classes

| Class | Effect |
|-------|--------|
| `.bg-iridescent` | Animated shifting gradient |
| `.text-iridescent` | Gradient text with animated shift |
| `.bg-mesh` / `.bg-mesh-dense` | Gradient mesh background (use behind glass) |
| `.border-glass` | Semi-transparent white border |

### Shadows

`shadow-soft` (cards) · `shadow-medium` (dropdowns) · `shadow-elevated` (modals) · `shadow-glow-iris` (glow)

---

## Typography

| Role | Font | Class | Usage |
|------|------|-------|-------|
| Display | Bricolage Grotesque | `font-display` | Headings, hero text |
| Body | Plus Jakarta Sans | `font-body` | Body, labels, UI |
| Accent | Noto Serif | `font-accent` | Quotes, callouts |

Scale (responsive): `text-5xl sm:text-6xl md:text-7xl` hero → `text-4xl md:text-5xl` section → `text-2xl` subsection → `text-lg md:text-xl` body large → `text-lg` body → `text-sm` small

---

## Icons

**Heroicons** (outline) for everything — UI chrome, feature cards, buttons. **Hugeicons** (stroke-rounded) available for specialized product icons.

```html
<Icon name="heroicons:shield-check" size="24" />
<Icon name="hugeicons:blockchain-01" size="24" />
```

Sizes: `14` inline-small · `16` inline · `18` buttons · `20` large buttons · `24` cards/feature icons · `32-48` hero

---

## Glass Effect

Pure CSS frosted glass via `backdrop-filter: blur()` + SVG noise. SSR-safe.

| Class | Use For |
|-------|---------|
| `.glass` | General cards, panels, containers |
| `.glass-elevated` | Hero cards, modals, featured elements |
| `.glass-subtle` | Nav bars, pills, badges |
| `.glass-iris` | Accent cards, CTAs (iridescent border) |
| `.glass-interactive` | Modifier: adds hover lift + press feedback |

> `.glass` uses `position: relative; overflow: hidden` + `::before` for noise. Absolute-positioned children inside glass need `z-index: 1`.

---

## Animation — v-gsap-nuxt

GSAP via `v-gsap` directive. `useGSAP()` composable also available.

### Modifier Reference

| Modifier | Description |
|----------|-------------|
| `.from` / `.to` / `.fromTo` | Animation direction |
| `.whenVisible` | ScrollTrigger |
| `.once` | Play once on scroll |
| `.stagger` | Stagger children |
| `.entrance.{preset}` | Presets: `slide-left/right/top/bottom`, `fade`, `scale`, `scale-full` |
| `.splitText.{chars\|words\|lines}` | Text split animation |
| `.mask` | Reveal mask (with splitText) |
| `.parallax.{slower\|faster}` | Parallax scroll |
| `.timeline` / `.add` / `.withPrevious` | Timeline sequencing |
| `.whileHover` | Hover animation |
| `.magnetic` / `.magnetic.strong` | Cursor attraction |
| `.draggable` / `.draggable.x` | Draggable element |
| `.infinitely` | Loop |
| `.delay-{ms}` | Delay |
| `.fromInvisible` | Start at opacity: 0 |
| `.desktop` / `.mobile` | Responsive |
| `.pinned` | Pin during scroll |

### GSAPTransition

```html
<GSAPTransition :hidden="{ x: -32 }"><div v-if="open">...</div></GSAPTransition>
<GSAPTransition group :stagger="0.1" :hidden="{ opacity: 0, y: 16 }">...</GSAPTransition>
```

### Easing

`power1.inOut` (gentle) · `power2.out` (snappy) · `back.out(1.7)` (overshoot) · `elastic.out(1, 0.3)` (springy) · `expo.out` (ultra-snappy)

---

## Layout

**Spacing:** `py-section` (8rem) · `py-section-sm` (5rem) · `mb-16` header-to-content
**Max widths:** `max-w-content` (1200px) · `max-w-narrow` (800px) · `max-w-wide` (1440px)
**Radius:** `rounded-glass` (24px) · `rounded-card` (20px) · `rounded-button` (14px) · `rounded-pill` (999px)

---

## Page Patterns

**Nav:** Floating centered `glass-subtle rounded-pill` with logo + links + CTA button. `fixed top-5 left-1/2 -translate-x-1/2 z-50`.

**Sections:** Centered heading + subtitle + content grid in `max-w-content mx-auto px-6`. Alternate backgrounds: `bg-mesh-dense` (hero/CTA) → `bg-mesh` (features) → `bg-base` (stats/footer).

**Decorative blobs:** 2-3 per section. `absolute ... rounded-full bg-iris-*/5-10 blur-3xl pointer-events-none` with `v-gsap.parallax.slower-N`. Parent needs `relative overflow-hidden`.

**Buttons:** Primary = `glass-iris glass-interactive` + `v-gsap.magnetic`. Secondary = `glass glass-interactive` + `v-gsap.magnetic.weak`. Tertiary = text-only with `hover:text-text-primary`. All use `rounded-button font-body font-semibold`.

**Cards:** `glass glass-interactive rounded-card p-9` with icon in `w-12 h-12 rounded-2xl bg-iris-violet/10` container. Stats use `glass rounded-card p-8 text-center` with `text-iridescent` values.

**Animation patterns (prefer over raw modifiers):**
- Hero: `v-gsap.timeline` parent → `.add.fromInvisible.fromTo="[{ y: 30 }, { y: 0 }]"` children
- Section headings: `v-gsap.timeline.whenVisible` → `.add.splitText.words.fromInvisible.fromTo="[{ y: 30, stagger: 0.08 }, { y: 0 }]"`
- Card grids: `v-gsap.whenVisible.fromInvisible.once.fromTo="[{ y: 32 }, { y: 0, delay: index * 0.1 }]"`
- Loops: `v-gsap.infinitely.to="{ y: 8, duration: 1.5, ease: 'power1.inOut', yoyo: true, repeat: -1 }"`

---

## Do's and Don'ts

**DO:** Use `bg-mesh`/`bg-mesh-dense` behind glass · `.glass-interactive` on clickable glass · `.fromInvisible.fromTo` with manual `y`/`scale` values for entrances · `.splitText.words` for heading reveals · `v-gsap.timeline` + `.add` for sequenced hero reveals · `v-gsap.whenVisible.once` for scroll-triggered cards · decorative parallax blobs for ambient depth · generous whitespace (`p-8`/`p-9` in cards) · `font-display` headings + `font-body` buttons/body · `text-iridescent` sparingly (one word in hero, stat values) · `glass-iris` for primary CTAs only

**DON'T:** Use `#000000` (use `text-text-primary`) · flat backgrounds without mesh/glass · over-animate · Inter/Roboto/system fonts · small padding in glass cards · nest glass inside glass · absolute children in `.glass` without `z-index: 1` · use `.entrance.*` presets (use explicit `.fromTo` values instead) · apply `text-iridescent` to full sentences · skip `overflow-hidden` on sections with decorative blobs
