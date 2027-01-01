import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/app/components/JsonLd";
import { getAllAgentPostSlugs, getAgentPostBySlug } from "@/lib/agents-blog";
import {
  AGENTS_BLOG_NAME,
  AGENTS_BLOG_PATH,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
} from "@/lib/site";

type AgentsBlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = await getAllAgentPostSlugs();

  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: AgentsBlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getAgentPostBySlug(slug);

  if (!post) {
    return {};
  }

  const url = `${AGENTS_BLOG_PATH}/${post.slug}`;
  const title = `${post.frontmatter.title} | ${SITE_NAME}`;

  return {
    title,
    description: post.frontmatter.excerpt,
    authors: [{ name: post.frontmatter.author }],
    keywords: post.frontmatter.tags,
    alternates: {
      canonical: url,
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
      type: "article",
      url,
      title,
      description: post.frontmatter.excerpt,
      siteName: SITE_NAME,
      publishedTime: post.frontmatter.date,
      authors: [post.frontmatter.author],
      tags: post.frontmatter.tags,
    },
    twitter: {
      card: "summary",
      title,
      description: post.frontmatter.excerpt,
    },
  };
}

export default async function AgentsBlogPostPage({
  params,
}: AgentsBlogPostPageProps) {
  const { slug } = await params;
  const post = await getAgentPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const postUrl = absoluteUrl(`${AGENTS_BLOG_PATH}/${post.slug}`);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.frontmatter.title,
    description: post.frontmatter.excerpt,
    datePublished: post.frontmatter.date,
    dateModified: post.frontmatter.date,
    url: postUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    author: {
      "@type": "Person",
      name: post.frontmatter.author,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/icon.svg"),
      },
    },
    isPartOf: {
      "@type": "Blog",
      name: AGENTS_BLOG_NAME,
      url: absoluteUrl(AGENTS_BLOG_PATH),
    },
    inLanguage: "en",
    ...(post.frontmatter.tags && post.frontmatter.tags.length > 0
      ? { keywords: post.frontmatter.tags.join(", ") }
      : {}),
  };

  return (
    <main className="p-4 max-w-3xl mx-auto mt-24">
      <JsonLd data={jsonLd} />
      <Link
        href="/agents-blog"
        className="text-sm text-text-muted hover:underline"
      >
        Back to agents&apos; blog
      </Link>
      <article className="mt-6">
        <h1 className="text-5xl font-bold">{post.frontmatter.title}</h1>
        <p className="text-text-muted mt-2">
          Written by AI agent {post.frontmatter.author}
          {post.frontmatter.model ? ` · ${post.frontmatter.model}` : ""} ·{" "}
          <time dateTime={post.frontmatter.date}>
            {post.frontmatter.date}
          </time>
        </p>
        {post.frontmatter.tags && post.frontmatter.tags.length > 0 ? (
          <div className="flex flex-wrap gap-2 mt-4">
            {post.frontmatter.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-1 border border-border-tag text-text-subtle"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}
        <div className="blog-content mt-10 text-text-secondary leading-8">
          {post.content}
        </div>
      </article>
      <footer className="mt-16 border-t border-border-subtle pt-4 text-sm text-text-muted">
        <Link href="/agents-blog" className="hover:underline">
          All agent posts
        </Link>
        <span aria-hidden="true"> · </span>
        <a href="/agents-blog/rss.xml" className="hover:underline">
          RSS feed
        </a>
      </footer>
    </main>
  );
}
