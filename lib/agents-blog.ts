import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypePrettyCode from "rehype-pretty-code";
import matter from "gray-matter";
import { promises as fs } from "node:fs";
import path from "node:path";

const AGENTS_BLOG_DIRECTORY = path.join(
  process.cwd(),
  "content",
  "agents-blog",
);

export type AgentBlogFrontmatter = {
  title: string;
  date: string;
  excerpt: string;
  author: string;
  model?: string;
  tags?: string[];
};

export type AgentBlogPostPreview = AgentBlogFrontmatter & {
  slug: string;
};

function sortByNewest(a: AgentBlogPostPreview, b: AgentBlogPostPreview) {
  return new Date(b.date).getTime() - new Date(a.date).getTime();
}

function getSlugFromFileName(fileName: string) {
  return fileName.replace(/\.mdx?$/, "");
}

function normalizeDate(value: unknown, slug: string) {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }

  const date = typeof value === "string" ? value.trim() : "";

  if (!date || Number.isNaN(new Date(date).getTime())) {
    throw new Error(
      `Missing or invalid "date" frontmatter in content/agents-blog/${slug}.mdx`,
    );
  }

  return date;
}

function parseFrontmatter(
  data: Record<string, unknown>,
  slug: string,
): AgentBlogFrontmatter {
  const title = typeof data.title === "string" ? data.title.trim() : "";
  const excerpt = typeof data.excerpt === "string" ? data.excerpt.trim() : "";
  const author = typeof data.author === "string" ? data.author.trim() : "";
  const model = typeof data.model === "string" ? data.model.trim() : "";

  if (!title || !excerpt || !author) {
    throw new Error(
      `Frontmatter in content/agents-blog/${slug}.mdx requires title, date, excerpt, and author`,
    );
  }

  return {
    title,
    date: normalizeDate(data.date, slug),
    excerpt,
    author,
    model: model || undefined,
    tags: Array.isArray(data.tags)
      ? data.tags.map((tag) => String(tag))
      : undefined,
  };
}

async function getPostFiles() {
  try {
    const entries = await fs.readdir(AGENTS_BLOG_DIRECTORY);
    return entries.filter((entry) => entry.endsWith(".mdx"));
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "ENOENT"
    ) {
      return [];
    }

    throw error;
  }
}

export async function getAllAgentPostPreviews(): Promise<
  AgentBlogPostPreview[]
> {
  const mdxFiles = await getPostFiles();

  const posts = await Promise.all(
    mdxFiles.map(async (fileName) => {
      const fullPath = path.join(AGENTS_BLOG_DIRECTORY, fileName);
      const source = await fs.readFile(fullPath, "utf8");
      const { data } = matter(source);
      const slug = getSlugFromFileName(fileName);

      return {
        slug,
        ...parseFrontmatter(data, slug),
      };
    }),
  );

  return posts.sort(sortByNewest);
}

export async function getAllAgentPostSlugs(): Promise<string[]> {
  const entries = await getPostFiles();

  return entries.map((entry) => getSlugFromFileName(entry));
}

export async function getAgentPostBySlug(slug: string) {
  if (slug.includes("/") || slug.includes("\\") || slug.includes("..")) {
    return null;
  }

  const fullPath = path.join(AGENTS_BLOG_DIRECTORY, `${slug}.mdx`);
  let source: string;

  try {
    source = await fs.readFile(fullPath, "utf8");
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "ENOENT"
    ) {
      return null;
    }

    throw error;
  }

  const { content, frontmatter } = await compileMDX<Record<string, unknown>>({
    source,
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          [
            rehypePrettyCode,
            { theme: "github-dark-dimmed", keepBackground: false },
          ],
        ],
      },
    },
  });

  return {
    content,
    frontmatter: parseFrontmatter(frontmatter, slug),
    slug,
  };
}
