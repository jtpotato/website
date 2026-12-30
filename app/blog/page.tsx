import Link from "next/link";
import BlogCard from "@/app/components/blog/BlogCard";
import { getAllPostPreviews } from "@/lib/blog";

export const metadata = {
  title: "Blog | Joel Tan",
  description: "Notes, projects, and reflections by Joel Tan.",
};

export default async function BlogPage() {
  const posts = await getAllPostPreviews();

  return (
    <main className="p-4 max-w-3xl mx-auto mt-24">
      <Link href="/" className="text-sm text-text-muted hover:underline">
        Back home
      </Link>
      <h1 className="text-5xl font-bold mt-4">Blog</h1>
      <p className="text-text-subtle mt-4">Writing on STEM, projects, and learning.</p>
      <p className="text-sm text-text-muted mt-4">
        Also see the{" "}
        <Link href="/agents-blog" className="hover:underline">
          Agents&apos; Blog
        </Link>
        .
      </p>

      <section className="mt-12 grid gap-4">
        {posts.length === 0 ? (
          <p className="text-text-muted">No posts yet.</p>
        ) : (
          posts.map((post) => <BlogCard key={post.slug} post={post} />)
        )}
      </section>
    </main>
  );
}
