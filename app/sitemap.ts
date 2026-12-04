import type { MetadataRoute } from "next";

/**
 * نقشهٔ سایت برای موتورهای جست‌وجو.
 * دامنهٔ نهایی با متغیر محیطی NEXT_PUBLIC_SITE_URL قابل بازنویسی است.
 */
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://drmina-dental.ir";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
