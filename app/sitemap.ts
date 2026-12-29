import type { MetadataRoute } from "next";
import { getAllPostPreviews } from "@/lib/blog";

const SITE_URL = "https://www.jtpotato.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPostPreviews();
  const latestPostDate = posts[0]?.date;

  const entries: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/blog`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  if (latestPostDate) {
    entries[0].lastModified = latestPostDate;
    entries[1].lastModified = latestPostDate;
  }

  return [
    ...entries,
    ...posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: post.date,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
