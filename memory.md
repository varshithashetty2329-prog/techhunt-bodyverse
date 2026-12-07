# Project memory

## Product intent & audience

- **Bodyverse Twin** by team Tech Hunt: a Human Digital Twin web app (demo tool, no persistence).
- Left panel: interactive SVG human body with 6 clickable regions mapped to systems — head → neural, chest → cardio, lungs → respiratory, belly → digestive, arms+legs → muscular, spine → skeletal. Each region shows a 0–100 score, colored red/amber/green.
- Right panel: Overall Vitals summary card, six region cards with mini progress bars, and 7 habit sliders (sleep hrs, steps, water L, meal quality 0–10, hrs seated, stress 0–10, deep-focus hrs). Any slider change instantly re-scores and recolors the whole figure.
- Region click shows a short explanation card; selected region glows gold. "Reset demo" button restores defaults.

## Brand personality & voice

- Health-tech demo with a bold, energetic feel; friendly explanatory copy for each body system.

## Visual design & UX direction

- Palette: navy background, crimson accents, gold highlights (selected state, slider fills).
- Typography: Archivo Black for bold headings.
- Sliders use gold-filled tracks with lucide-react icons; state held in React, no database.

## Decisions, constraints & rationale

- Scoring logic isolated in `src/scoring.js` (per user request); each system weights inputs differently (e.g. neural ← sleep/stress; digestive ← meal quality/water).
- Demo defaults: sleep 7h, steps 8,000, water 2.5L, meal quality 6, seated 8h, stress 5, deep focus 3h.
- In-memory state only; persistence (e.g. Supabase) intentionally deferred as a possible future feature.
- TS/JS interop: project uses TypeScript; `scoring.js` kept as plain JS with JSDoc type hints and `allowJs` enabled (wildcard declarations failed to match the `@/` alias).
- Production build verified passing.

## Open questions & assumptions

- Scoring weights/formulas are heuristic demo values; real thresholds not yet defined.
- No persistence or multi-user profiles yet; may be added later.
- Red/amber/green score cutoffs not explicitly specified — inferred thresholds used in `scoring.js`.