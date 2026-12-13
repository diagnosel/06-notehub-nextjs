# NoteHub with Next.js

React homework 5. The required project name is `06-notehub-nextjs`.

Browse notes, search by keyword, change pages, create a note, delete a note and open its full details.

## Run locally

Use Node.js 22.13 or later in the Node.js 22 release line.

```sh
nvm use
npm ci
cp .env.example .env.local
```

Set your personal NoteHub token in `.env.local`:

```env
NEXT_PUBLIC_NOTEHUB_TOKEN=your_personal_notehub_token
```

Get the token from the [NoteHub API docs](https://notehub-public.goit.study/api/docs). Restart the server after changing the environment file. Never commit the file or the token. As required by the assignment, the token uses the `NEXT_PUBLIC_` prefix and is included in the browser app. Use only the course API token for this app.

```sh
npm run dev
```

Open the local address printed by Next.js.

## Routes and data flow

- `/` shows the required welcome text.
- `/notes` fetches page 1 on the server. `HydrationBoundary` passes the query cache to `Notes.client.tsx`.
- `/notes/[id]` fetches one note on the server. `NoteDetails.client.tsx` reads the ID with `useParams()` and uses the same query key.
- `TanStackProvider` keeps one query client for the mounted app. Cached data stays fresh for 60 seconds.
- Search uses a 300 ms debounce and returns to page 1. Search and page are part of the list query key.
- Formik and Yup validate new notes. A successful create or delete refreshes the list cache.
- The modal supports Escape, backdrop closing, focus return and keyboard focus inside the dialog.

Shared types are in `types/note.ts`. Axios functions are separate modules in `lib/api/`, exported through `lib/api.ts`. This covers both API file paths in the supplied assignment.

The server checks the query status after prefetch. TanStack Query stores prefetch errors instead of throwing them. This check lets the route's `error.tsx` show the required message. A missing note returns `null`, and the client shows `Something went wrong.` as required.

## Checks

```sh
npm run format:check
npm run lint
npm run typecheck
npm run build
```

Verified on 2026-12-13 with Node.js 22.13.0:

- Dependencies installed. The package audit reported 0 vulnerabilities.
- Formatting, lint, TypeScript and the production build passed.
- The server returned HTML with 12 note cards and the hydrated query state for `/notes`.
- All 22 read-only browser checks passed with the real API. These covered navigation, details, direct reload, pagination, search, empty results, form validation, Escape, focus return and a missing note.
- All 16 browser checks with API fixtures passed. These covered create/delete success and failure, last-page deletion, form limits, pending state, focus trapping, loading and read-error recovery.
- Mobile (390 x 844) and desktop (1280 x 800) screenshots were inspected against the supplied GoIT styles. No horizontal overflow was found at widths of 320, 390, 768 and 1280 pixels. These are browser viewport checks, not physical device checks.
- The normal real API flow had no console warnings, errors or unhandled errors. Fixture HTTP 503 responses were expected and were recorded separately.

The first local page load reported a missing favicon. An app icon was added and returned HTTP 200 on the public deployment. Evidence is in ignored `output/playwright/notehub-next/2026-12-13/`. No existing notes were changed or deleted. Create/delete checks used browser API fixtures only.

## Sources

- [Assignment](https://www.edu.goit.global/uk/learn/39153109/52167586/52177894/homework). The supplied text is the local requirement source.
- [GoIT styles, hw-06](https://github.com/goitacademy/react-notehub-styles/tree/hw-06). The MIT notice is saved in `GOIT_STYLES_LICENSE`.
- [Sofiia Dorosh's example](https://github.com/sofiiadorosh/06-notehub-nextjs), used to compare routing and query hydration.
- [Next.js App Router](https://nextjs.org/docs/app)
- [TanStack Query server rendering](https://tanstack.com/query/latest/docs/framework/react/guides/advanced-ssr)

## Publication

[Source code](https://github.com/diagnosel/06-notehub-nextjs). [Open NoteHub](https://06-notehub-nextjs-six-flame.vercel.app).

The repository belongs to the personal GitHub owner `diagnosel`. The Vercel project is in the personal scope `zendaya` and is connected to that repository.

The public app was verified without sign-in on 2026-12-13. Home, notes and the app icon returned HTTP 200. The notes HTML included 12 server-rendered cards. All 22 read-only browser checks passed again on Vercel. Mobile and desktop screenshots were inspected, and no console warnings or errors were recorded. These deployed checks made no API writes.

Submit the homework manually in the course portal. Wait at least 5 minutes after the last GitHub change before submitting, as required by the assignment.
