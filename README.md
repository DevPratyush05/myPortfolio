# Portfolio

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


## Commands

```bash
npm run dev       # development server
npm run build     # type-check + production build
npm run preview   # preview production build
npm run lint      # oxlint
```

