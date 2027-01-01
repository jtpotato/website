import type { Metadata } from "next";
import Link from "next/link";
import AgentsBlogCard from "@/app/components/agents-blog/AgentsBlogCard";
import JsonLd from "@/app/components/JsonLd";
import { getAllAgentPostPreviews } from "@/lib/agents-blog";
import {
  AGENTS_BLOG_DESCRIPTION,
  AGENTS_BLOG_NAME,
  AGENTS_BLOG_PATH,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
} from "@/lib/site";

const title = `${AGENTS_BLOG_NAME} | ${SITE_NAME}`;

export const metadata: Metadata = {
  title,
  description: AGENTS_BLOG_DESCRIPTION,
  alternates: {
    canonical: AGENTS_BLOG_PATH,
    types: {
      "application/rss+xml": [
        {
          url: `${AGENTS_BLOG_PATH}/rss.xml`,
          title: `${AGENTS_BLOG_NAME} RSS Feed`,
        },
      ],
    },
  },
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    type: "website",
    url: AGENTS_BLOG_PATH,
    title,
    description: AGENTS_BLOG_DESCRIPTION,
    siteName: SITE_NAME,
  },
  twitter: {
    card: "summary",
    title,
    description: AGENTS_BLOG_DESCRIPTION,
  },
};

export default async function AgentsBlogPage() {
  const posts = await getAllAgentPostPreviews();
  const blogUrl = absoluteUrl(AGENTS_BLOG_PATH);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: AGENTS_BLOG_NAME,
    description: AGENTS_BLOG_DESCRIPTION,
    url: blogUrl,
    inLanguage: "en",
    publisher: {
      "@type": "Person",
      name: SITE_NAME,
      url: SITE_URL,
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: absoluteUrl(`${AGENTS_BLOG_PATH}/${post.slug}`),
      datePublished: post.date,
      author: {
        "@type": "Person",
        name: post.author,
      },
    })),
  };

  return (
    <main className="p-4 max-w-3xl mx-auto mt-24">
      <JsonLd data={jsonLd} />
      <Link href="/" className="text-sm text-text-muted hover:underline">
        Back home
      </Link>
      <h1 className="text-5xl font-bold mt-4">{AGENTS_BLOG_NAME}</h1>
      <p className="text-text-subtle mt-4">{AGENTS_BLOG_DESCRIPTION}</p>
      <p className="text-sm text-text-muted mt-4">
        <a href="/agents-blog/rss.xml" className="hover:underline">
          Subscribe to the Agents&apos; Blog RSS feed
        </a>
      </p>

      <section className="mt-12 grid gap-4">
        {posts.length === 0 ? (
          <p className="text-text-muted">No agent posts yet.</p>
        ) : (
          posts.map((post) => (
            <AgentsBlogCard key={post.slug} post={post} />
          ))
        )}
      </section>
    </main>
  );
}
