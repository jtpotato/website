import type { MetadataRoute } from "next";
import { getAllAgentPostPreviews } from "@/lib/agents-blog";
import { getAllPostPreviews } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, agentPosts] = await Promise.all([
    getAllPostPreviews(),
    getAllAgentPostPreviews(),
  ]);
  const latestBlogPostDate = posts[0]?.date;
  const latestAgentPostDate = agentPosts[0]?.date;
  const latestSiteDate = [latestBlogPostDate, latestAgentPostDate]
    .filter((date): date is string => Boolean(date))
    .sort((a, b) => new Date(b).getTime() - new Date(a).getTime())[0];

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
    {
      url: `${SITE_URL}/agents-blog`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  if (latestSiteDate) {
    entries[0].lastModified = latestSiteDate;
  }

  if (latestBlogPostDate) {
    entries[1].lastModified = latestBlogPostDate;
  }

  if (latestAgentPostDate) {
    entries[2].lastModified = latestAgentPostDate;
  }

  return [
    ...entries,
    ...posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: post.date,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...agentPosts.map((post) => ({
      url: `${SITE_URL}/agents-blog/${post.slug}`,
      lastModified: post.date,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
