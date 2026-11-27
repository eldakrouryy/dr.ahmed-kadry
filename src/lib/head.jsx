import { createContext, useContext, useEffect } from "react";
import { SITE } from "../data/site.js";

const HeadCtx = createContext(null);
export const HeadProvider = ({ store, children }) => <HeadCtx.Provider value={store}>{children}</HeadCtx.Provider>;

const esc = (s = "") => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const clinicLD = () => ({
  "@context": "https://schema.org",
  "@type": ["Dentist", "MedicalClinic"],
  "@id": SITE.domain + "/#clinic",
  name: `${SITE.nameEn} — Orthodontist | ${SITE.shortAr} لتقويم الأسنان`,
  alternateName: SITE.nameAr,
  url: SITE.domain + "/",
  image: SITE.domain + "/assets/img/og.jpg",
  logo: SITE.domain + "/assets/img/logo-mark.png",
  ...(SITE.phone ? { telephone: SITE.phone } : {}),
  address: { "@type": "PostalAddress", ...(SITE.streetAr ? { streetAddress: SITE.streetAr } : {}), addressLocality: "Mohandessin", addressRegion: "Giza", addressCountry: "EG" },
  ...(SITE.geo ? { geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng } } : {}),
  areaServed: ["Cairo", "Giza", "Saudi Arabia", "Kuwait", "United Arab Emirates", "Qatar", "Bahrain", "Oman"],
  availableLanguage: ["ar", "en"],
  employee: { "@type": "Person", name: SITE.nameEn, jobTitle: "Orthodontist" },
  sameAs: [SITE.facebook, SITE.instagram, SITE.tiktok].filter(Boolean),
});
export const faqLD = (list) => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: list.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });
export const crumbLD = (items) => ({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map(([url, name], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE.domain + url })) });

/** Per-page SEO. SSR: written into the store for prerender. Client: updates document head on navigation. */
export function Seo({ title, description, path, image = "/assets/img/og.jpg", type = "website", ld = [] }) {
  const store = useContext(HeadCtx);
  const data = { title, description, path, image, type, ld: [clinicLD(), ...ld] };
  if (store) Object.assign(store, data);
  useEffect(() => {
    document.title = title;
    const set = (sel, attr, val) => {
      let el = document.head.querySelector(sel);
      if (!el) { el = document.createElement(sel.startsWith("link") ? "link" : "meta"); const m = sel.match(/\[(\w+(?::\w+)?)="([^"]+)"\]/); if (m) el.setAttribute(m[1], m[2]); document.head.appendChild(el); }
      el.setAttribute(attr, val);
    };
    set('meta[name="description"]', "content", description);
    set('link[rel="canonical"]', "href", SITE.domain + path);
    set('meta[property="og:title"]', "content", title);
    set('meta[property="og:description"]', "content", description);
    set('meta[property="og:url"]', "content", SITE.domain + path);
  }, [title, description, path]);
  return null;
}

export function renderHead(s) {
  if (!s.title) return "";
  const url = SITE.domain + s.path;
  return [
    `<title>${esc(s.title)}</title>`,
    `<meta name="description" content="${esc(s.description)}">`,
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:type" content="${s.type}">`,
    `<meta property="og:locale" content="ar_AR">`,
    `<meta property="og:site_name" content="${esc(SITE.shortAr)} | تقويم الأسنان">`,
    `<meta property="og:title" content="${esc(s.title)}">`,
    `<meta property="og:description" content="${esc(s.description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${SITE.domain}${s.image}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    ...s.ld.map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`),
  ].join("\n    ");
}
