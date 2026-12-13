# Portfolio

Personal portfolio site. **Live at [portfolio-ad-ruby.vercel.app](https://portfolio-ad-ruby.vercel.app).**

## Stack

React 18 with TypeScript, built by Vite. Styling is Tailwind CSS with shadcn/ui
components on Radix primitives, so the interactive parts (dialogs, menus,
accordions) are accessible by default rather than by retrofit. Light and dark
themes via a theme toggle.

## Running it

```bash
npm install
npm run dev      # development server
npm run build    # production build to dist/
npm run preview  # serve the production build locally
npm run lint     # eslint
```

## Layout

```
src/
  pages/        Index and NotFound
  components/
    sections/   the page's content blocks
    ui/         shadcn/ui primitives
  hooks/        custom hooks
  lib/          helpers
```

## Deployment

Pushes to the default branch deploy automatically to Vercel.
