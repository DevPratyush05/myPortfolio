# AGENTS.md

Project instructions for the AI agents. Read this before making
changes.

This is a personal portfolio built around a cinematic black-hole
experience. The owner's final standalone black-hole model is the source
of truth.

## 1. Project vision

Build a polished, immersive, responsive personal developer portfolio. It
should feel like a directed cosmic journey, not a conventional template.

### Experience map

- **Home / exterior:** visitor begins outside the black hole. Include
  welcome/identity content, restrained navigation, resume/social
  links, and the supplied black-hole scene.
- **Singularity / interior:** Skills, Work, and Contact live inside
  the black hole. Use a near-black void with subtle tonal variation.
  Keep content readable.
- **About / separate environment:** About is not inside the
  singularity. Use a quiet deep-navy/blue cosmic environment,
  portrait, and personal introduction.
- **Optional future transition:** a white-hole-style exit from the
  interior to About may be explored only after the core experience is
  complete, stable, and performant.

The black-hole transition is an entry from Home into the interior. Do
not make the black hole continuously grow or engulf the page during
ordinary scrolling unless the owner explicitly requests it.

## 2. Non-negotiable design rules

- Preserve the owner's final standalone black-hole model. It is a
  reference implementation, not a prompt to invent a replacement.
- Do not redesign, recolor, simplify, or replace it without explicit
  approval.
- Preserve its slow rotation, subtle mouse interaction/parallax, tilt,
  accretion-disk appearance, starfield, shader behavior, and color
  grading during integration.
- The standalone model does not itself respond to scroll. Scroll
  choreography belongs to the website transition layer.
- Keep Home, Singularity, and About visually distinct.
- Use a slim top identity/navigation area on Home and a fixed bottom
  dock for Home, Skills, Work, Contact, and About. Avoid competing
  duplicate navigation systems.
- Direct section navigation must work. Motion must never be the only
  way to access content.
- Do not animate every element constantly. Animation should
  communicate state, depth, or transition.
- Prefer readability and hierarchy over decoration. Avoid generic
  template styling and gratuitous glass/gradient effects.

## 3. Performance and accessibility

Aim for stable, smooth interaction and 60 FPS where practical on the
owner's laptop. Do not promise 60 FPS on every device.

- Prefer transforms and opacity for DOM animation.
- Avoid layout-triggering animation on large elements.
- Avoid huge DOM particle systems and unnecessary continuously-running
  effects.
- Do not run multiple animation loops for one scene.
- Use `requestAnimationFrame` appropriately and clean up
  loops/listeners on unmount.
- Avoid repeated geometry, material, texture, or object allocation
  inside render loops.
- Dispose Three.js resources when their owner unmounts.
- Avoid React state updates every animation frame; use refs or shader
  uniforms for frame-level values.
- Isolate the black-hole scene from ordinary React UI updates.
- Lazy-load non-critical assets where useful.
- Provide a fallback if WebGPU is unavailable or initialization fails.
  Never leave a blank page.
- Respect `prefers-reduced-motion`.
- Maintain keyboard navigation, visible focus, semantic HTML,
  accessible names, and sufficient contrast.
- Remove or simplify an effect if it causes sustained lag, jitter,
  overheating, or poor interaction.

## 4. Technology decisions

Use this stack unless the owner explicitly changes it:

- Vite
- React + TypeScript
- Three.js for the black-hole visual
- GSAP + ScrollTrigger for controlled transition choreography and
  section reveals
- Tailwind CSS, plus a small set of CSS variables and custom CSS
- Lucide React for interface icons

The supplied model uses Three.js WebGPU/TSL. Integrate it carefully; do
not automatically convert it to React Three Fiber. Keep dependencies
lean. Do not add a state-management library, UI kit, or 3D abstraction
without a concrete need.

## 5. Initialize the project

Run from the directory where the repository should live:

```bash
npm create vite@latest portfolio -- --template react-ts
cd portfolio
npm install
npm install three gsap lucide-react
npm run dev
```

When adding Tailwind, follow the current official Vite integration
instructions and install compatible dependencies. Do not copy obsolete
setup instructions.

Initialize Git if needed:

```bash
git init
git add .
git commit -m "chore: initialize portfolio"
```

Useful commands:

```bash
npm run dev       # development server
npm run build     # production build
npm run preview   # preview production build
npm run           # list available scripts
```

Inspect `package.json` before assuming a script exists. Do not invent
lint or type-check commands unless their configuration and dependencies
are installed.

## 6. Standalone black-hole model: exact location and rules

Place the untouched original here:

```text
reference/
└── blackhole-standalone/
    ├── blackhole.html       # owner's final standalone model
    ├── assets/              # only if original uses local assets
    └── README.md             # source notes, attribution/license, known behavior
```

Preserve the original filename if it differs, and document it in the
README.

### Reference-copy rules

- Treat `reference/blackhole-standalone/` as read-only source
  material.
- Never edit the reference file in place, delete it, overwrite it, or
  replace it with a generated approximation.
- Keep it runnable as a standalone page where possible.
- Do not place secrets or unrelated downloaded files here.
- The reference is for inspection/comparison, not automatically a
  production asset. Do not copy it wholesale into public deployment.
- Production integration belongs in `src/blackhole/`.
- If a source change is explicitly requested, make a backup and
  explain the exact change.
- Before modifying the integration, inspect shader, uniforms, renderer
  initialization, resize logic, pointer handling, animation loop, and
  cleanup.
- Compare the integrated scene with the reference at the same viewport
  size.

### Integration approach

The original may use import maps/CDN imports and direct DOM setup. In
Vite:

1.  Inspect the complete source first.
2.  Identify renderer, shader/material, uniforms, scene, resize, pointer
    interaction, and animation loop.
3.  Port reusable scene logic into `src/blackhole/`, preserving shader
    math and behavior.
4.  Use the installed `three` package rather than a CDN import map in
    production.
5.  Mount the renderer in a dedicated React canvas/container component.
6.  Initialize and dispose inside a React effect with correct cleanup.
7.  Prevent duplicate renderers/loops during React Strict Mode remounts.
8.  Do not replace the visual with a static image, CSS imitation,
    particle-only effect, or different shader without approval.
9.  Show a deliberate fallback if WebGPU initialization fails.

## 7. Simple, extendable structure

Create folders when files need them. Do not create empty abstractions
just to match the diagram.

```text
portfolio/
├── AGENTS.md
├── README.md
├── package.json
├── package-lock.json
├── index.html
├── public/
│   ├── images/
│   │   ├── portrait.webp
│   │   └── projects/
│   ├── icons/
│   └── resume.pdf
├── reference/
│   └── blackhole-standalone/
│       ├── blackhole.html
│       └── README.md
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── styles/
    │   ├── globals.css
    │   └── theme.css
    ├── components/
    │   ├── Navbar.tsx
    │   ├── BottomDock.tsx
    │   ├── SectionHeading.tsx
    │   └── ProjectCard.tsx
    ├── sections/
    │   ├── Home.tsx
    │   ├── Skills.tsx
    │   ├── Work.tsx
    │   ├── Contact.tsx
    │   └── About.tsx
    ├── blackhole/
    │   ├── BlackHoleCanvas.tsx
    │   ├── BlackHoleScene.ts
    │   ├── blackHoleConfig.ts
    │   └── shaders/
    │       ├── blackhole.vert.glsl
    │       └── blackhole.frag.glsl
    ├── animations/
    │   ├── homeTransition.ts
    │   └── sectionReveal.ts
    ├── data/
    │   ├── projects.ts
    │   └── skills.ts
    └── utils/
        └── motion.ts
```

- `App.tsx` handles high-level composition, not every page detail.
- Keep project/skill content in typed data files.
- Keep shader/configuration separate from React presentation.
- Use `public/` for stable URL assets such as resume and project
  screenshots.
- Do not add a backend unless an approved feature requires it.

## 8. Architecture boundaries

### React UI owns

Navbar, dock, welcome content, buttons, Skills, project cards, About,
Contact, and accessible UI state/navigation.

React must not own per-frame shader calculations or update state every
frame.

### Black-hole scene owns

Three.js renderer/scene, shader/material, uniforms, slow time/rotation,
subtle pointer parallax, resize, rendering quality, cleanup, and
fallback.

Expose a small documented component interface. Do not expose every
shader uniform as a React prop without a real need.

### Animation layer owns

Home-to-interior choreography, section reveals, and optional future
white-hole transition.

It must not duplicate scene initialization or manipulate unrelated UI
internals. Transitions should be reversible and should not break direct
section navigation.

### Content data owns

Project titles, descriptions, technologies, links, featured status, and
skill categories.

Never invent achievements, metrics, awards, or external links. Use
supplied details or clearly labeled TODOs.

## 9. Branding and content integrity

- Represent the real owner, not a fictional persona.
- Use supplied name, biography, projects, contributions, and links.
- Do not fabricate awards, employment, client names, metrics, or
  outcomes.
- Do not publish private contact details without approval.
- Keep the resume easy to find.
- Project cards should explain purpose, owner's contribution,
  technologies, and genuine source/live links.
- Feature a few substantial projects first, then supporting projects.
- Avoid lorem ipsum in final UI.

## 10. Responsive work policy

Current priority is the laptop/desktop black-hole composition and
website foundation. A dedicated mobile black-hole composition is
deferred by the owner.

- Do not implement a separate mobile camera/framing design in the
  current milestone.
- Do not claim mobile responsiveness is complete.
- Keep general layout adaptable and avoid hard-coded widths that break
  the document.
- When approved, treat mobile as a separate design/optimization
  milestone.
- Test desktop framing at the owner's laptop viewport and a narrower
  desktop window.

## 11. Agent workflow

For every task:

1.  Read this file and inspect relevant existing code.
2.  Identify files and behavior affected.
3.  Give a concise plan before substantial changes.
4.  Make the smallest coherent change that satisfies the request.
5.  Preserve working behavior unless explicitly asked to change it.
6.  Do not refactor unrelated files or rename established components
    without need.
7.  Explain dependency additions before installing them.
8.  Do not change the stack without asking.
9.  Do not delete files, replace assets, or rewrite the standalone model
    without permission.
10. Report files changed, behavior changed, commands run, and anything
    not verified.

If ambiguity affects visual direction, architecture, or the source
model, ask one focused question rather than guessing.

## 12. Verification checklist

Before marking a milestone complete:

- [ ] `npm run build` succeeds.
- [ ] No new TypeScript errors.
- [ ] No new unexplained browser-console errors.
- [ ] Renderer initializes and cleans up correctly.
- [ ] Black-hole appearance remains faithful to the standalone
      reference.
- [ ] Laptop framing has no unintended clipping.
- [ ] Mouse interaction remains subtle and smooth.
- [ ] Navigation works by mouse and keyboard.
- [ ] Content remains readable against backgrounds.
- [ ] Reduced-motion behavior is respected.
- [ ] WebGPU fallback is usable.
- [ ] No unrelated functionality was removed.

Do not claim a check passed unless it was actually run or manually
verified.

## 13. Milestones

Work in order. Do not build every effect at once.

### Milestone 0: Foundation

Create Vite/React/TypeScript, install core dependencies, add
instructions/README/theme, and verify development and production builds.

### Milestone 1: Black-hole integration

Inspect and port the standalone reference. Render it on Home. Match
desktop framing, slow rotation, pointer parallax, tilt, and palette.
Verify resize, cleanup, and fallback. Do not add scroll transition yet.

### Milestone 2: Home

Add welcome/identity, slim navbar, resume and social links. Keep text
legible and composition balanced.

### Milestone 3: Transition and interior

Add the one-time Home-to-interior transition. Build Skills, Work, and
Contact in the dark interior. Add direct navigation and graceful jump
behavior.

### Milestone 4: Work gallery

Add typed project data and cards. Use intentional asymmetry with a few
featured projects and supporting cards. Add technology tags and real
links.

### Milestone 5: About

Build About in a separate quiet deep-navy environment. Add portrait and
personal introduction.

### Milestone 6: Polish

Tune timing, contrast, typography, layout, loading, and reduced motion.
Profile performance and remove effects that cause lag. Test production
build and fallback.

### Future scope, only after core stability

- Optional white-hole exit to About.
- Optional spaghetti effect inside the singularity, only if stable and
  performant.
- Optional chatbot/portfolio assistant after content/navigation are
  complete.
- Dedicated mobile composition and quality scaling.
- Additional effects only when they reinforce the journey.

## 14. Git discipline

- Keep changes focused and reviewable.
- Use meaningful commit messages,
  e.g. `feat: add black hole home scene` or
  `fix: correct desktop shader framing`.
- Do not commit build output, secrets, or machine-specific files.
- Commit the lockfile.
- Never force-push, reset, or discard owner work.
- Explain destructive commands and ask before running them.

## 15. Definition of success

The portfolio succeeds when it feels like one coherent cosmic journey,
preserves the supplied black-hole model, communicates genuine projects
clearly, remains navigable and accessible, transitions feel purposeful
rather than gimmicky, runs smoothly on the owner's laptop, and stays
understandable and extendable for both the owner and coding agents.
