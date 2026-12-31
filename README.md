# Nitisha — Anchor Portfolio Website

## Stack
Next.js App Router, TypeScript, React, Tailwind CSS, Framer Motion and Lucide icons.

## Run locally
1. Install Node.js LTS (18.18+; Node 20 LTS recommended).
2. Open this folder in VS Code.
3. Open Terminal and run:

```bash
npm install
npm run dev
```

4. Visit http://localhost:3000

## Build check
```bash
npm run build
npm start
```

## Folder map
- `app/` routes, layout and global styles
- `app/events/[slug]/` individual event category pages
- `components/` reusable navigation, footer, reveal and homepage sections
- `public/images/` Nitisha's images

## Replace before launch
- `public/images/nitisha-hero-1.webp`: replace with the best hero portrait.
- `components/home-page.tsx`: replace the second and third hero gradient placeholders with real images.
- `app/events/[slug]/page.tsx`: replace gallery tiles with event photos/videos.
- `components/home-page.tsx`: update the six category labels if needed, add real testimonials and client cutouts.
- `app/contact/page.tsx`: update email, Instagram URL and WhatsApp number.
- `app/layout.tsx`: update metadataBase to the real domain.
- `components/site-footer.tsx`: update Instagram URL.

## Performance notes
The first hero image is loaded with `priority`; other visual placeholders are CSS backgrounds. Keep gallery assets compressed as WebP/AVIF, avoid autoplaying multiple large videos, and use poster thumbnails with click-to-play embeds. A short branded microphone intro runs once per browser session, then stays out of the way on subsequent navigation.
