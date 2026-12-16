import type { MetadataRoute } from "next";
import { SITE } from "@/lib/content";

// Public pages may be indexed; the client portal and sign-in pages must not be.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/portal", "/signin", "/verify", "/api/"] }],
    sitemap: `${SITE}/sitemap.xml`,
  };
}
