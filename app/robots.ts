import type { MetadataRoute } from "next"

export const dynamic = "force-static"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/playbook", "/home-page-2"],
      },
    ],
    sitemap: "https://frameworkisland.com/sitemap.xml",
  }
}
