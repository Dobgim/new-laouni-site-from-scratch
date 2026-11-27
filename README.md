# Event & Party Hire Website

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion. Every page is statically generated.

```bash
npm install
npm run dev      # http://localhost:5350
npm run build && npm start
```

## Where to edit (no page code needed)

| What | File |
| --- | --- |
| Business name, phone, WhatsApp, email, address, hours, currency, socials, Google profile, live domain, homepage stats | `config/site.ts` |
| Every image (hero, cards, gallery) + alt text | `config/images.ts` |
| Equipment categories, products, prices, tips, FAQs | `data/equipment.ts` |
| Event types (weddings, corporate…) | `data/events.ts` |
| Packages, booking terms, setup fee % | `data/packages.ts` |
| Service areas, suburbs, delivery fees | `data/areas.ts` |
| FAQ page questions | `data/faqs.ts` |
| Gallery photos and categories | `data/gallery.ts` |
| Google reviews (real ones only; placeholders until filled) | `data/reviews.ts` |
| Blog articles | `data/blog.ts` |

To use your own photos, put them in `public/images/` and change the `src` in `config/images.ts` to e.g. `"/images/my-tent.jpg"`.

Before going live, also replace the placeholder story and team in `app/about/page.tsx`, and have the privacy policy and terms reviewed.

## Notes

- The quote is saved in the visitor's browser (localStorage) and sent via WhatsApp (`wa.me`) or email (`mailto:`). There is no server or database.
- SEO: unique titles and descriptions per page, LocalBusiness / BreadcrumbList / FAQPage / Article JSON-LD, Open Graph and Twitter cards, `/sitemap.xml` and `/robots.txt`. Set `site.url` to your real domain.
- Building locally from a folder whose path contains an apostrophe (e.g. `Laouni's`) breaks Next's sitemap/robots/icon loader. This is a Next.js path bug; Vercel and other paths are unaffected.
