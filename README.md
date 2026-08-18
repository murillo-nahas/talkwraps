# TalkWraps

**Professional wraps. Powerful impact.**

Storefront for a Jacksonville, FL wrap studio — commercial vehicles, fleets, color change, decals, and storefront graphics. Designed as a dark, high-contrast lookbook: print, wrap, install.

[talkwraps.com](https://talkwraps.com) · [904-566-9773](tel:+19045669773) · [talkwraps904@gmail.com](mailto:talkwraps904@gmail.com) · [@talkwraps](https://instagram.com/talkwraps)

---

## Pages

| Route | What it is |
| --- | --- |
| `/` | Hero, studio highlights, value props |
| `/services` | Full wraps, fleets, color change, storefronts, decals, design |
| `/gallery` | Masonry of real installs — hover for the story, click for preview |
| `/about` | Studio, owner, shop photo |
| `/contact` | Phone, email, Instagram, and a quote draft via `mailto:` |

English, Spanish, and Portuguese are spoken in the shop.

## Stack

- [Next.js](https://nextjs.org) 16 — App Router, React Server Components
- [React](https://react.dev) 19
- [Tailwind CSS](https://tailwindcss.com) 4
- [TypeScript](https://www.typescriptlang.org)
- Geist via `next/font`

Shared copy, nav, services, and gallery metadata live in one place: [`lib/site.ts`](lib/site.ts). UI chrome lives in [`components/`](components/). Routes stay in [`app/`](app/).

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build    # production build
npm run start    # serve the build
npm run lint
```

Requires Node.js 20.9 or newer.

## Content

**Copy and contact** — edit [`lib/site.ts`](lib/site.ts). Phone, email, Instagram, services, and gallery captions all come from there.

**Install photos** — drop files in [`public/assets/`](public/assets/) and register them on `galleryItems` (title, description, vehicle type, width, height). Filters are derived from those vehicle types.

**Favicon** — [`public/favicon/`](public/favicon/), wired in [`app/layout.tsx`](app/layout.tsx).

The quote form opens an email draft to the studio. It does not send mail from the server.

## Deploy

The site is static. Any Next host works; [Vercel](https://vercel.com) is the path of least resistance:

```bash
npx vercel
```

Set `site.url` in `lib/site.ts` to the production domain before you care about Open Graph previews.
