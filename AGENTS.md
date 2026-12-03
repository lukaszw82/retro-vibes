# Retro Vibes

Personal static physical game museum (Vite + Vanilla TypeScript, deployed to GitHub Pages).

## Context Pointers

- **Domain vocabulary**: Read `GLOSSARY.md` before naming types, UI labels, or tests (`Title`, `Copy`, `Platform`, `Physical`, `Digital License`).
- **Visual verification**: After editing UI, layout, or CSS (`src/ui/`, `src/styles/`), run `npm run snap` and inspect the generated mobile (`393x852`) and desktop (`1440x900`) PNGs with `read` before handing off. Pass `--query="?variant=A"` when inspecting `/prototype` variants.
- **Theme tokens**: Route visual styling through CSS custom properties in `src/styles/tokens.css` (`daylight-shelf` default, `c64-blue`, `synth-twilight`); theme metadata and persistence live in `src/theme/themes.ts`.
- **Responsive layout**: Mobile-first (`<720px` compact spine list → full-screen detail overlay with a single `← Back` button); tablet/desktop (`>=720px` cover-art grid → centered modal).
- **Archived prototypes**: Prior UI explorations live as primary sources on `prototype/*` branches; keep `main` free of prototype code.
