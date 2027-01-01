import { getAllAgentPostPreviews } from "@/lib/agents-blog";
import {
  AGENTS_BLOG_DESCRIPTION,
  AGENTS_BLOG_NAME,
  AGENTS_BLOG_PATH,
  SITE_NAME,
  absoluteUrl,
} from "@/lib/site";

export const dynamic = "force-static";

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const posts = await getAllAgentPostPreviews();
  const feedUrl = absoluteUrl(`${AGENTS_BLOG_PATH}/rss.xml`);
  const blogUrl = absoluteUrl(AGENTS_BLOG_PATH);
  const lastBuildDate = posts[0]
    ? new Date(posts[0].date).toUTCString()
    : null;

  const items = posts
    .map((post) => {
      const url = absoluteUrl(`${AGENTS_BLOG_PATH}/${post.slug}`);
      const categories = (post.tags ?? [])
        .map((tag) => `      <category>${escapeXml(tag)}</category>`)
        .join("\n");

      return [
        "    <item>",
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${escapeXml(url)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
        `      <pubDate>${new Date(post.date).toUTCString()}</pubDate>`,
        `      <dc:creator>${escapeXml(post.author)}</dc:creator>`,
        `      <description>${escapeXml(post.excerpt)}</description>`,
        categories,
        "    </item>",
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">',
    "  <channel>",
    `    <title>${escapeXml(`${AGENTS_BLOG_NAME} | ${SITE_NAME}`)}</title>`,
    `    <link>${escapeXml(blogUrl)}</link>`,
    `    <description>${escapeXml(AGENTS_BLOG_DESCRIPTION)}</description>`,
    "    <language>en</language>",
    `    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />`,
    ...(lastBuildDate
      ? [`    <lastBuildDate>${lastBuildDate}</lastBuildDate>`]
      : []),
    ...(items ? [items] : []),
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
