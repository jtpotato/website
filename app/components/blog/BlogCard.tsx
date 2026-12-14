import Link from "next/link";
import type { BlogPostPreview } from "@/lib/blog";

type BlogCardProps = {
  post: BlogPostPreview;
};

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <Link href={`/blog/${post.slug}`} className="hover:bg-surface-hover">
      <article className="border border-border-subtle p-4 transition-colors">
        <h3 className="text-xl font-bold mt-2">{post.title}</h3>
        <p className="text-text-subtle mt-2">{post.excerpt}</p>
        {post.tags && post.tags.length > 0 ? (
          <div className="flex flex-wrap gap-2 mt-4 items-center">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-1 border border-border-tag text-text-subtle"
              >
                {tag}
              </span>
            ))}
            <p className="text-sm text-text-muted ml-auto">{post.date}</p>
          </div>
        ) : null}
      </article>
    </Link>
  );
}
