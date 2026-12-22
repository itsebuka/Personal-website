# Ebuka Eleogu — Portfolio Website

Personal engineering portfolio built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion, and Three.js / React Three Fiber.

## Tech Stack

- **Framework:** Next.js 16 (Static Export)
- **Language:** React 19 & TypeScript
- **Styling:** Tailwind CSS v4 with semantic CSS theme tokens (dark/light mode)
- **Typography:** Corbel (Windows) with `Source Sans 3` Google Font fallback
- **3D & Visualization:** Three.js / `@react-three/fiber` (wireframe background & STL CAD viewer) + Canvas2D KiCad PCB viewer
- **Motion & Icons:** Framer Motion & Lucide React

## Routes

- `/` — Hero, rotating engineering specialties, CV download, social links, and contact message bar (supports optional Formspree endpoint via `NEXT_PUBLIC_FORMSPREE_URL`, falls back to `mailto:` + 1-click email copy)
- `/about` — Personal dossier, mission statement, and engineering focus
- `/skills` — Core disciplines with linked project proof
- `/experience` — Vertical professional & academic timeline with interactive modals (academic reports, JAMB/GCE viewer, SIWES field video archive)
- `/projects` & `/projects/[id]` — Hardware, PCB, CAD, power grid, and applied AI builds with interactive STL & KiCad PCB viewers
- `/achievements` — Engineering/academic honors and beyond-engineering milestones
- `/certifications` — Verified credentials and active coursework (`/contact` redirects here)

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

Generates a static production export in `out/`.

## Optional Environment Variables

- `NEXT_PUBLIC_FORMSPREE_URL` — Formspree (or compatible JSON POST) endpoint for the Hero message bar. If unset, submissions fall back to opening the visitor's mail client.
- `NEXT_PUBLIC_BASE_PATH` — Optional subpath prefix (e.g. `/personal-website` for GitHub Pages).
