import type { MetadataRoute } from "next";
import { tours } from "@/lib/data";
import { destinations } from "@/lib/places";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/destinations",
    "/ramayana-trail",
    "/packages",
    "/about",
    "/contact",
    ...destinations.map(({ id }) => `/destinations/${id}`),
    ...tours.map(({ slug }) => `/packages/${slug}`),
  ];

  return paths.map((path) => ({
    url: new URL(path, siteUrl).href,
  }));
}