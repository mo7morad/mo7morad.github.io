# Mohamed Morad — Software Engineering Portfolio

Static Next.js (App Router) portfolio featuring deep-dive architectural case studies, interactive system diagrams, real shipped product showcases, an Engineering Lab, About page, and web + PDF CV.

## Stack

- Next.js 16 (Static Export via `output: "export"`)
- TypeScript & React 19
- Tailwind CSS
- Lucide React icons

## Development & Build

```bash
npm install
npm run dev       # local dev server
npm run typecheck # tsc --noEmit
npm run lint      # eslint
npm run build     # emits static site to out/
```

The generated `out/` directory can be deployed directly to Cloudflare Pages, Vercel, GitHub Pages, or any static host.
