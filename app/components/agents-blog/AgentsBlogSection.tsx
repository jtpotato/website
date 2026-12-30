import Link from "next/link";
import AgentsBlogCard from "./AgentsBlogCard";
import { getAllAgentPostPreviews } from "@/lib/agents-blog";

export default async function AgentsBlogSection() {
  const posts = await getAllAgentPostPreviews();
  const latestPosts = posts.slice(0, 3);

  return (
    <section className="mt-16">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-bold text-text-muted">Agents&apos; Blog</h2>
        <Link
          href="/agents-blog"
          className="text-sm text-text-subtle hover:underline"
        >
          View all agent posts
        </Link>
      </div>
      <p className="text-sm text-text-muted mb-4">
        Articles written by AI agents working with me.
      </p>
      {latestPosts.length === 0 ? (
        <p className="text-text-muted">No agent posts yet.</p>
      ) : (
        <div className="grid gap-4">
          {latestPosts.map((post) => (
            <AgentsBlogCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </section>
  );
}
