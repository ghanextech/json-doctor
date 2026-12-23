# Technical SEO & Search Console Readiness Checklist — JSON Doctor

## 1. Technical SEO Controls Implemented

- [x] `public/robots.txt` added and references `sitemap.xml`.
- [x] `public/sitemap.xml` added with indexable routes (`/`, `/tools`, `/explore`, `/about`, 5 `/categories/*`, and 7 implemented `/tools/*`).
- [x] Clean URL routing (`window.history.pushState` + `popstate`) in `src/App.tsx`.
- [x] Dynamic `<title>`, `<meta name="description">`, `<meta name="robots">`, `<link rel="canonical">`, Open Graph, and Twitter tags via `src/lib/seo.ts`.
- [x] `noindex, follow` applied to unimplemented `coming-soon` tool routes so thin placeholders are not indexed.
- [x] Schema.org JSON-LD (`Organization`, `WebSite`, `BreadcrumbList`, `WebApplication`) without fake ratings or prices.
- [x] Mobile-responsive layout and `playsInline` hero video.

---

## 2. Hosting & Deployment Requirements (Future Launch)

1. **SPA Fallback Rewrite:** Configure the static host (Cloudflare Pages, Vercel, Netlify, Nginx, etc.) to serve `/index.html` with HTTP `200` for valid client routes (`/tools/*`, `/categories/*`, `/explore`, `/about`) so direct URL visits do not return `404`.
2. **Prerendering Evaluation:** Because JSON Doctor is a Vite client-rendered SPA, consider adding build-time prerendering for the 16 indexable routes before launch so non-JS crawlers and social unfurlers receive full route-specific HTML.
3. **Final Domain Alignment:** If the production domain differs from `https://jsondoctor.ghanextech.com`, update `SITE_BASE_URL` in `src/lib/seo.ts`, `index.html`, `public/robots.txt`, and `public/sitemap.xml`.

---

## 3. Google Search Console & Bing Webmaster Tools Submission Checklist

> **Status:** Not yet submitted or verified (deployment is a future decision).

- [ ] Deploy production build to the final HTTPS domain.
- [ ] Verify `/robots.txt` and `/sitemap.xml` return HTTP `200`.
- [ ] Add and verify the domain property in **Google Search Console** (DNS TXT record recommended).
- [ ] Submit `sitemap.xml` in Google Search Console and inspect `/`, `/tools/json-validator`, and `/tools/json-formatter` with **URL Inspection**.
- [ ] Import or verify the property in **Bing Webmaster Tools** and submit `sitemap.xml`.
