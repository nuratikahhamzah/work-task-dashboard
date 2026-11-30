# Work Task Board

Milestone 1: render a three-column board using plain TypeScript, HTML, and CSS. The tasks are fictional and hard-coded for the first exercise. Task editing, browser storage, and a focus timer are later milestones.

## First TypeScript exercise

Open `src/main.ts`, find the three demo tasks, and change the status of “Draft a test plan” to `'In Progress'`. The board puts it in the other column because it calls `filter()` for each status. Try a made-up status such as `'Started'` and watch TypeScript reject it, then undo that change.

## Commands

- `npm ci` installs the exact dependencies from the lockfile.
- `npm run dev` opens a local development server.
- `npm run build` checks TypeScript and builds the site into `dist/`.
- `npm run preview` serves the production build locally.
