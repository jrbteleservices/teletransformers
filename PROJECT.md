# TeleTransformers — Project Source of Truth

This document is the single source of truth for TeleTransformers' marketing website. It captures brand intent, engineering goals, design system decisions, technical standards, and the development roadmap. Treat this as the living reference for product, design, and engineering.

---

## Brand Vision

TeleTransformers brings human-quality voice and conversational intelligence to outbound and inbound customer interactions. We make it effortless for businesses to scale appointment setting, lead generation, cold calling, and customer support by combining modern telephony, real-time audio, and multimodal AI.

We position the brand as premium, trustworthy, and forward-looking — a leader in voice-first automation with clear business ROI and human-centered design.

## Business Goals

- Deliver high-quality qualified appointments and leads for clients.
- Reduce cost-per-conversion for outbound campaigns via AI voice agents.
- Provide a demonstrable demo experience that converts visitors into trials or meetings.
- Establish brand credibility for enterprise buyers (Fintech, Healthcare, SaaS).
- Enable rapid experimentation and onboarding for sales teams.

## Target Audience

- Head of Sales / RevOps in SMB and Mid-market SaaS & Fintech companies.
- Customer Support & Operations leaders who want to reduce handle time and headcount pressure.
- Early-adopter CTOs and engineering leads evaluating AI + telephony integrations.
- Agencies & resellers looking for scalable voice automation solutions.

## Website Objectives

- Clearly communicate product capabilities: Appointment Setting, Lead Generation, Cold Calling, Customer Support, AI Voice Agents.
- Convert visitors into leads through demo signups, contact forms, and scheduling flows.
- Demonstrate voice quality and product credibility with audio demos and an interactive (non-production) LiveKit demo.
- Position TeleTransformers as enterprise-ready with technical docs, case studies, and trust signals.

## Design Philosophy

- Clarity over decoration: typography, spacing, and motion should communicate hierarchy and purpose.
- Delight in details: subtle, high-quality motion and material surfaces (glass, depth) create premium feel without being noisy.
- Focused restraint: every element serves conversion, trust, or information transfer.
- Accessibility-first: design for keyboard & screen reader users, low-vision, and reduced-motion preferences.

---

## Color Palette

Primary palette (dark theme primary values used throughout the scaffold):

- Background: #02050A
- Surface: #071C35
- Primary: #167DFF
- Secondary: #53A7FF
- Accent Red: #E53935
- Accent Orange: #FF8F00
- White: #FFFFFF
- Neutral / Muted: #94A3B8

Usage notes:
- Primary / Secondary: CTA, progressive accents, small gradients.
- Surface: cards, navbars, footers — elevated surfaces use glass/shadow.
- Accent Red: destructive or urgent states.
- Accent Orange: highlights, micro-CTAs.
- Maintain accessible contrast ratios (WCAG AA minimum) for text and interactive controls.

## Typography

Primary font: Inter (variable) — versatile for UI and marketing copy.

Type scale (base = 16px):
- 2XL: 36px — hero headline on desktop
- XL: 28px — section headings
- LG: 20px — subhead / card titles
- Base: 16px — body copy
- SM: 14px — captions / metadata
- XS: 12px — micro text

Typography rules:
- Use responsive clamp-based sizes for large headings where appropriate.
- Use font-weight sparingly: heavy weights for headlines, medium for CTAs, regular for body.
- Limit the number of type sizes and ensure vertical rhythm using the spacing tokens.

---

## Component Inventory

Base primitives (atomic):
- Button
- Link
- Input / Textarea / Select
- Icon
- Heading / Text
- Container

Layout components:
- Header / Navbar
- Footer
- Section
- Grid / Row / Column

Marketing components:
- HeroShell (3D canvas placeholder + copy)
- FeatureCard / ServiceCard
- PricingCard
- TestimonialCard / Carousel
- TrustLogoRow

UI surface components:
- GlassCard
- Modal / Drawer
- Toast / Notification

Animation & visuals:
- AnimatedBackground
- Hero3DScene (React Three Fiber)
- Micro-interaction primitives (hover, focus, press) implemented through Framer Motion

Data & integration helpers:
- ContactForm / LeadCapture
- CMS adapters (Sanity/GROQ) — adapter interface in lib/

Developer utilities:
- ThemeProvider
- MotionProvider (or unified MotionContext)
- usePrefersReducedMotion hook

Each component must:
- Consume typed token values from constants/theme.ts
- Expose a minimal, well-typed prop surface
- Have a Storybook story (in later sprint)

---

## Animation Guidelines

Principles:
- Framer Motion for UI and route-level animations, layout transitions, and micro-interactions.
- GSAP (with ScrollTrigger) only for large scroll-driven sequences that demand timeline control; loaded lazily and only on desktop.
- React Three Fiber / three.js exclusively for 3D visuals; always provide a static image fallback for LCP and mobile.
- Respect prefers-reduced-motion: provide no-motion alternatives for all non-essential animations.

Timing and easing:
- Fast: 150ms (micro interactions)
- Medium: 300ms (modal / simple entrance)
- Slow: 600ms (page transitions / important reveals)
- Standard easing: cubic-bezier(.2, .9, .2, 1) for natural motion; use easeOutQuad for subtle decays.

Ownership rules:
- Do not animate the same DOM property with both Framer Motion and GSAP. Assign ownership per component.
- Keep animation logic co-located with components and expose hooks for coordination.

Performance:
- Prefer transforms (translate, scale) and opacity only.
- Avoid layout-triggering properties for animated elements.
- Lazy-load heavy animation libraries and 3D only on interaction or idle.

---

## Folder Structure

Root layout (canonical):

```
app/
components/
  ui/
  layout/
  navbar/
  footer/
  hero/
  sections/
  cards/
  forms/
  animations/
  three/
constants/
data/
hooks/
lib/
styles/
types/
utils/
public/
  fonts/
  icons/
  images/
  logo/
  models/
  videos/
PROJECT.md
README.md
ARCHITECTURE.md
package.json
tailwind.config.cjs
next.config.js
```

Guidelines:
- app/ contains App Router entry (layout.tsx + pages added in later sprints).
- components/ contains focused component directories; each component is colocated with its styles and tests.
- constants/ hosts theme tokens, navigation, and site metadata.
- data/ hosts placeholder content or static fixtures for local development.
- lib/ contains API clients and server utilities (CMS, LiveKit, Deepgram adapters).
- public/ is strictly for static assets. Assets that need processing should be in an assets pipeline.

---

## Coding Standards

TypeScript & Linting:
- Strict TypeScript (strict: true). NoImplicitAny and full types for public props.
- ESLint (Next.js config) + Prettier for consistent style.
- Avoid default exports for components; prefer named exports where practical.

Commit & PR conventions:
- Branching: feature/<sprint>-<short-desc>
- PR Title format: `[S#] Short description — area` (example: `[S1] Repo scaffold & CI`) 
- PR body must include: summary, files changed, how to test, checklist (build, types, lint, unit tests, storybook)
- Require at least one reviewer and passing CI.

Code layout and APIs:
- Components receive typed props; prefer small prop surfaces.
- Keep components pure and side-effect free; side-effects live in hooks or lib/.
- Centralize tokens (constants/theme.ts); components read tokens, do not hardcode raw values.

Testing:
- Unit: Vitest + React Testing Library for components and hooks.
- E2E: Playwright for critical flows (lead capture, demo, contact form).
- Visual tests: Storybook + Chromatic or Playwright snapshot tests.

---

## Accessibility Standards

- Follow WCAG 2.1 AA as baseline.
- Semantic HTML: use landmarks (header, main, footer), proper heading order, and ARIA where necessary.
- Keyboard support for all interactive components (nav, modals, sliders, carousels).
- Color contrast: text and interactive elements must meet 4.5:1 for normal text and 3:1 for large text.
- Focus states: visible focus rings for keyboard navigation.
- Reduced motion: respect prefers-reduced-motion; allow user toggle for motion in settings.
- Screen reader testing for critical flows (demo, contact form).

---

## SEO Standards

Metadata:
- Use Next.js metadata API in app/layout.tsx and per-page metadata blocks.
- Title template: `%s — TeleTransformers` with unique page titles and concise meta descriptions.
- Open Graph and Twitter card metadata including og:image pointing to either a static OG or a dynamic OG route (/api/og).

Structured data:
- Add JSON-LD Organization, WebSite, BreadcrumbList, and Service where appropriate.

Sitemap & robots:
- Generate sitemap.xml route from app/ routes or CMS data.
- robots.txt with staging vs production rules.

Performance-related SEO:
- Optimize LCP by ensuring hero image or fallback is prioritized, preload critical fonts, and minimize render-blocking CSS.

Tracking & privacy:
- Consent banner that defers analytics and third-party scripts until consent is given. Server-side event fallback for conversions.

---

## Performance Goals

Targets (user-centric):
- LCP: <= 1.8s on 3G/slow-4G simulated devices (desktop & mobile targets separately)
- TTFB: < 200ms for cached pages from CDN/Edge
- TTI: under 3s on modern mid-range devices
- CLS: < 0.01

Budgets:
- Initial JS bundle per route: <= 160KB gzipped (target lower for non-demo pages)
- Avoid loading three.js / GSAP in initial bundle; lazy-load when needed.

Optimization strategies:
- next/image for responsive images + AVIF/WEBP
- next/font or self-hosted variable fonts with preload and font-display swap strategy
- ISR and Edge caching for marketing pages
- Code-splitting & dynamic imports for heavy libs
- Audit third-party scripts and defer behind consent

---

## Development Roadmap (ten-sprint plan)

Sprint 1 — Architecture (complete)
- Repo scaffold, theme tokens, global layout, and placeholder components.

Sprint 2 — Theme
- Finalize theme tokens, Tailwind integration, fonts, and Storybook stories for primitives.

Sprint 3 — Navbar
- Implement full responsive Navbar with mobile drawer, accessibility, and focus management.

Sprint 4 — Hero
- Implement Hero shell with R3F placeholder and LCP fallback image.

Sprint 5 — Services
- Service cards grid and content; connect to CMS adapter or local fixtures.

Sprint 6 — Remaining Home Page
- Testimonials, pricing CTA, trust logos, footer polish.

Sprint 7 — Remaining Pages
- About, Demo scaffold, Contact page + server lead capture endpoint.

Sprint 8 — 3D Robot
- Integrate compressed GLB + R3F scene with mobile fallback and progressive loading.

Sprint 9 — Animations
- Framer Motion micro-interactions, GSAP scroll timeline (desktop only), MotionProvider.

Sprint 10 — SEO & Performance
- Dynamic OG, sitemap, robots, Lighthouse CI, accessibility audit, performance tuning.

---

## Future Features (longer-term)

- Live interactive demo using LiveKit and a gated demo environment.
- Real-time transcription & analysis with Deepgram (demo & backend processing).
- Admin dashboard for clients: campaign management, call logs, and analytics.
- Integrations: HubSpot/CRMs, Calendly, Zapier, and phone carriers / telephony abstracts.
- Localization and multi-language support.
- A/B testing & personalization for CTA optimization.
- Billing and self-serve trial flows.

---

## Governance & Decision Log

Add a `DECISIONS.md` (future) to record major architectural decisions (CMS choice, 3D asset pipeline, animation libraries and ownership, hosting choices). The Project Owner should record any deviations from this PROJECT.md here.

---

If anything in this document should be changed, updated the next time a decision is made. This file is intentionally prescriptive to ensure product and engineering converge on a strong, consistent execution.
