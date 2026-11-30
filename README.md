# BlushWithAjita: website v2 (React + Vite, static)

Same pages and URLs as the live blushwithajita.com, rebuilt with a modern design, plus a Blog. Address: Rishikesh, Uttarakhand. All enquiries go to WhatsApp (+91 81789 36014); there is no backend.

## Run locally
```
npm install
npm run dev        # http://localhost:5173 (live editing)
npm run build      # builds + pre-renders every page into dist/
npm run preview    # http://localhost:4173 (serves dist/ exactly as hosting will)
```

## Edit content
- **`src/data/site.js`**: phone, address, courses, package prices, testimonials and gallery photos
- **`src/data/blog.js`**: blog stories (add an entry and it gets its own page and sitemap entry)
- **`src/data/seo.js`**: page titles, descriptions and Google schema

## Pages
| URL | Page |
|---|---|
| `/` | Home |
| `/about` | About |
| `/makeup-academy` | Makeup Academy |
| `/makeup-courses` | Courses |
| `/online-makeup-course` | Online courses & brush kit |
| `/makeup-packages` | Bridal / Engagement / Party packages |
| `/contact` | Contact (WhatsApp form) |
| `/blog`, `/blog/<slug>` | Blog: stories from the makeup chair |

## SEO built in
- Every page is pre-rendered to real HTML (Google sees full text without running JS)
- Unique title, description, canonical URL, Open Graph and Twitter tags per page
- JSON-LD schema: BeautySalon (Rishikesh address), Course, OfferCatalog, BlogPosting, BreadcrumbList
- `sitemap.xml` and `robots.txt` generated on build
- Images compressed to web size (originals kept in `images-original/`, not deployed)

## Deploy
Upload the **`dist/`** folder to any static host (Netlify, Vercel, Cloudflare Pages, Hostinger, GoDaddy). On Netlify/Cloudflare you can drag-drop `dist/`.
After going live: add the site in **Google Search Console**, submit `https://www.blushwithajita.com/sitemap.xml`, and update your **Google Business Profile** address to Rishikesh.

## Images
New photos go in `public/images/`; then run `node scripts/optimize-images.js` to shrink them and `node scripts/make-webp.js` to make the fast phone-size WebP copies (commit the new files in `public/images/w/`).
