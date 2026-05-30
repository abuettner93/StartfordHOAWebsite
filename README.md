# Stratford Place HOA

Static site for the Stratford Place Homeowners Association in Pelham, Alabama.

## Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router
- Framer Motion
- Deployed to Netlify (static build)

## Local development

```bash
npm install
npm run dev
```

The dev server runs on http://localhost:5173.

## Build

```bash
npm run build
```

Outputs to `dist/`. Netlify is configured to run this command and publish `dist/`.

## Editing content

All page content lives in `src/content/`:

- `board.json` — board members (name + role)
- `announcements.json` — homepage announcements
- `events.json` — calendar events (static; will be replaced by Google Calendar later)
- `faq.json` — FAQ entries grouped by category
- `documents.json` — document list (PDFs referenced from `public/docs/`)

Edit a JSON file, commit, push — Netlify rebuilds.

## Adding a document

1. Add the PDF to `public/docs/`.
2. Add an entry to `src/content/documents.json`.

## Contact form

Uses Netlify Forms. The static form definition lives in `public/__forms.html` so Netlify detects it during the build. Form submissions appear in the Netlify dashboard under Forms.

## Calendar — future GCal swap

When the community Google Workspace is ready, `src/pages/Calendar.tsx` can be swapped to either an iframe embed of the public calendar or a fetch of calendar events via the GCal API. The current `events.json` list can stay as a fallback or be removed.
