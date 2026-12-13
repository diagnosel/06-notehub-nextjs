# NoteHub

A notes app built with Next.js App Router, TypeScript, Axios, TanStack Query and CSS Modules. Search, create and delete notes, change pages and open note details.

[Live app](https://06-notehub-nextjs-six-flame.vercel.app)

## Run locally

Use Node.js 22.13 or later in the Node.js 22 release line.

```sh
nvm use
npm ci
cp .env.example .env.local
```

Get a personal token from the [NoteHub API docs](https://notehub-public.goit.study/api/docs) and set it in `.env.local`:

```env
NEXT_PUBLIC_NOTEHUB_TOKEN=your_personal_notehub_token
```

Do not commit `.env.local`. The `NEXT_PUBLIC_` token is included in the browser app, so use only the course API token.

```sh
npm run dev
```

## Routes

- `/`: home page.
- `/notes`: notes with search and pagination.
- `/notes/[id]`: full note details.

## Checks

```sh
npm run format:check
npm run lint
npm run typecheck
npm run build
```

## References

- [Assignment](https://www.edu.goit.global/uk/learn/39153109/52167586/52177894/homework)
- [GoIT styles, hw-06](https://github.com/goitacademy/react-notehub-styles/tree/hw-06). MIT notice: `GOIT_STYLES_LICENSE`.
- [Sofiia Dorosh's example](https://github.com/sofiiadorosh/06-notehub-nextjs), used as a reference for routing and hydration.
