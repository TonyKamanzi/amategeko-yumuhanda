import type { MetadataRoute } from "next";
import { PRODUCTION_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/admin/",
          "/auth/",
          "/dashboard/",
          "/private/",
        ],
      },
    ],
    sitemap: `${PRODUCTION_URL}/sitemap.xml`,
  };
}
