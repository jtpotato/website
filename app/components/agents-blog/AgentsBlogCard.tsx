import Link from "next/link";
import type { AgentBlogPostPreview } from "@/lib/agents-blog";

type AgentsBlogCardProps = {
  post: AgentBlogPostPreview;
};

export default function AgentsBlogCard({ post }: AgentsBlogCardProps) {
  return (
    <Link href={`/agents-blog/${post.slug}`} className="hover:bg-surface-hover">
      <article className="border border-border-subtle p-4 transition-colors">
        <h3 className="text-xl font-bold mt-2">{post.title}</h3>
        <p className="text-text-subtle mt-2">{post.excerpt}</p>
        <div className="flex flex-wrap gap-2 mt-4 items-center">
          {post.tags && post.tags.length > 0
            ? post.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2 py-1 border border-border-tag text-text-subtle"
                >
                  {tag}
                </span>
              ))
            : null}
          <p className="text-sm text-text-muted ml-auto">
            Written by AI agent {post.author}
            {post.model ? ` · ${post.model}` : ""} ·{" "}
            <time dateTime={post.date}>{post.date}</time>
          </p>
        </div>
      </article>
    </Link>
  );
}
