# Portfolio

A personal developer portfolio built around a cinematic black-hole
experience. See [`AGENTS.md`](./AGENTS.md) for project vision, design
rules, architecture boundaries, and the milestone plan.

**Experience map**

- **Home / exterior:** outside the black hole — welcome/identity,
  restrained navigation, resume/social links, the supplied scene.
- **Singularity / interior:** Skills, Work, Contact inside a near-black
  void with subtle tonal variation.
- **About / separate environment:** quiet deep-navy/blue cosmic
  environment, portrait, personal introduction.

## Stack

- [Vite](https://vite.dev) + React + TypeScript
- [Three.js](https://threejs.org) — WebGPU/TSL black-hole scene
  (`src/blackhole/`), with automatic WebGL2 fallback + deliberate UI
  fallback
- [GSAP](https://gsap.com) + ScrollTrigger — controlled transition
  choreography + section reveals (`src/animations/`)
- [Tailwind CSS](https://tailwindcss.com) + CSS variables + custom CSS
- [Lucide React](https://lucide.dev) — interface icons

## Standalone black-hole reference (read-only)

The owner's final standalone model is preserved untouched at:

```text
reference/blackhole-standalone/blackhole.html
```

Treat it as read-only source material. It is for inspection/comparison,
not automatically a production asset, and is not shipped to production.
Production integration lives in `src/blackhole/` and preserves shader
math, uniforms, framing, palette, rotation, pointer parallax, bloom, and
renderer setup verbatim.

## Structure

```text
src/
├── main.tsx
├── App.tsx                  # high-level composition
├── styles/                  # globals.css + theme.css (CSS variables)
├── components/              # navbar, dock, cards, headings
├── sections/                # Home, Skills, Work, Contact, About
├── blackhole/               # BlackHoleCanvas, BlackHoleScene, config, TSL shader
├── animations/              # home transition, section reveals
├── data/                    # typed projects + skills
└── utils/                   # motion helpers
```

## Content integrity

Represent the real owner. Never invent achievements, metrics, awards,
employment, client names, or external links. Use supplied details or
clearly labeled `TODO`. Do not publish private contact details without
approval.

## Commands

```bash
npm run dev       # development server
npm run build     # type-check + production build
npm run preview   # preview production build
npm run lint      # oxlint
```

## Milestones

Built incrementally per `AGENTS.md` §13. Currently: Milestone 0
(foundation) + Milestone 1 (black-hole integration). Personal content
(name, biography, projects, links, portrait, resume) is added from
owner-supplied details or clearly labeled TODOs.
