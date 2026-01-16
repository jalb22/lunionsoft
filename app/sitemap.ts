import type { MetadataRoute } from "next";
import { hotelPages, flightPages } from "@/data/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tudominio.com";
  const now = new Date();

  const staticRoutes = [
    { url: `${siteUrl}/`, lastModified: now },
  ];

  const hotelRoutes = hotelPages.map(p => ({
    url: `${siteUrl}/hoteles/${p.slug}`,
    lastModified: now,
  }));

  const flightRoutes = flightPages.map(p => ({
    url: `${siteUrl}/vuelos/${p.slug}`,
    lastModified: now,
  }));

  return [...staticRoutes, ...hotelRoutes, ...flightRoutes];
}
