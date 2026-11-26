import type { MetadataRoute } from "next";

const SITE = "https://ascensionnewsapp.com";

// Article pages (/news/[id]) are left out on purpose: they currently hold only
// a headline and short teaser, are marked noindex, and the backend has no
// lookup-by-id route yet. Add them here once they carry substantial content.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE, changeFrequency: "hourly", priority: 1 },
    { url: `${SITE}/about`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE}/contact`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE}/privacy-policy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE}/terms`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
