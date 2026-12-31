# Nitisha Anchor Website

## Where to edit the site

Most editable content and links are centralised in [`lib/site-data.ts`](./lib/site-data.ts). Update the name, tagline, descriptions, social links, contact details, testimonials, category introductions and video URLs there.

## Replacing placeholder photography

- **Three homepage hero photos:** edit `siteData.heroImages` in `lib/site-data.ts`. The current files are `public/images/nitisha-hero-1.webp`, `public/images/IMG-20261125-WA0246.jpg` and `public/images/IMG-20261125-WA0254.jpg`. Replace these files or point each `src` at another local image. Keep all three entries to retain the automatic crossfade.
- **Event category cards:** change each category's `image` in `siteData.categories`. These same images are used as the event page hero photos.
- **Event page galleries:** change each category's `gallery` array. Add the image file under `public/images/`, then add its path to that category's array. The layout adapts to the number of images.
- **About portrait:** replace `public/images/nitisha-hero-1.webp`, or change the image path in `app/about/page.tsx` and the homepage `about-band` in `components/home-page.tsx`.
- **Testimonial portraits:** set each testimonial's `image` in `siteData.testimonials`. Square or portrait crops work best.

Use WebP or AVIF for new photographs where possible. Images are rendered with Next.js `Image` for responsive sizing and optimisation.

## Adding video

- Set `siteData.showreelUrl` to a direct video file URL to enable the homepage showreel player.
- Set a category's `videoUrl` to a direct video file URL to enable that event page's film player.
- Leave either value as an empty string to show the image-based video placeholder instead.
- Change `siteData.videoPoster` to replace the homepage's showreel thumbnail. Event placeholders use the first gallery image as their poster.

The native video player uses controls and does not autoplay.

## Contact and social links

Edit `instagramUrl`, `instagramHandle`, `phone`, `whatsappUrl` and `location` in `lib/site-data.ts`. The current social links and phone details are configured there. The contact page, footer and floating WhatsApp link use those shared values.

## Changing website text

Edit the home page copy in `components/home-page.tsx`, the about page in `app/about/page.tsx`, and the contact page in `app/contact/page.tsx`. Event titles, descriptions, gallery image paths and page copy are in `siteData.categories` in `lib/site-data.ts`.

## Adding an event category

1. Add a category entry to `siteData.categories` in `lib/site-data.ts`, including a unique URL-safe `slug`, copy, a booking prompt, local image paths, a `gallery` array and a `videoUrl` (empty until a video is ready).
2. Add the placeholder or final image files to `public/images/`.
3. The homepage category card, marquee entry, static route and event page are generated from the category data. The page route will be `/events/<slug>`.

## Project commands

- `npm run dev` — start the development server.
- `npm run build` — create a production build.
- `npm start` — serve the production build.
