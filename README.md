# Dileep Rathor — Advanced Portfolio

A responsive, dark purple-and-silver portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, Three.js / React Three Fiber, GSAP and Lucide React.

## Requirements
- Node.js 20.19+ or 22.12+ recommended
- VS Code

## Run locally
1. Extract this ZIP.
2. Open the `dileep-portfolio` folder in VS Code.
3. Open **Terminal → New Terminal**.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Create a production build

```bash
npm run build
npm run preview
```

The production files are created in `dist/`.

## Personalize before publishing
Open `src/App.tsx` and replace:
- `your.email@example.com` with your real email (appears in Contact).
- `https://github.com/` with your GitHub profile URL.
- `https://linkedin.com/` with your LinkedIn profile URL.
- Add real project repository / live demo links when available.
- Check the project descriptions and experience details for accuracy.
- Add a PDF resume in `public/` and create a download link if you want a resume button.

## Notes
- Project cards currently show honest concept/academic descriptions and abstract visuals; they do not claim the projects are deployed.
- The 3D hero uses a procedural object, so no external 3D model is required.
- The Google Fonts import needs an internet connection. A system sans-serif fallback is provided.
- If 3D performance is slow on your device, reduce the Canvas `dpr` in `src/components/Orb.tsx` from `[1, 1.7]` to `[1, 1.2]`.
- The design respects `prefers-reduced-motion` for CSS animations; the WebGL hero may still animate.
