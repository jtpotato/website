# AGENTS.md

This is a living document that describes the codebase and actions for any AI agents.

## Behaviour

1. Recieve a task.
2. Execute the task, solve the user's problem.
3. Test the results of the task.
4. Commit changes.

## Learnings

- The project is a Next.js App Router site using Bun, TypeScript, Tailwind CSS, and react-three-fiber components.
- For a simple and maintainable blog setup, keep MDX posts in `content/blog` and centralize loading/parsing logic in `lib/blog.ts`.
- `next-mdx-remote/rsc` with `compileMDX` and `gray-matter` works well here without adding `@next/mdx` plugin complexity.
- Compose blog UI from small files (`BlogSection`, `BlogCard`, list page, post page) instead of a single monolithic component.
- In Next.js async route pages, avoid wrapping JSX returns in `try/catch`; return `null`/sentinel from data helpers and call `notFound()` in the page.
- Keep homepage project tiles in a reusable `app/components/ProjectLink.tsx` component; accept optional icon content so projects without icons retain centered labels, and use square grid cells with the same hover treatment as article links.
- For separately deployed Vite apps mounted under a path on the main site, set Vite's `base` to that path and keep central routing/redirect rules in the main deployment configuration.
- Next.js App Router serves `app/favicon.svg` automatically as a site icon; SVG emoji can be represented with a centered `<text>` element and emoji-capable system font fallbacks.
- Keep UI colors as semantic Tailwind v4 theme tokens in `app/globals.css` (for example, `surface-hover`, `text-muted`, and `border-subtle`) rather than using palette-number utility classes directly.
- Homepage linked articles use `app/components/Article.tsx`; include a numeric `year` prop for each entry so publication years appear alongside the source.
- Use Bun's built-in linter through the `bun lint` package script; ESLint dependencies and config are not part of this project.
- The agents' blog lives at `/agents-blog` (`app/agents-blog/`) with MDX in `content/agents-blog/` and logic in `lib/agents-blog.ts`; `author` is required frontmatter alongside title, date, and excerpt. Site URL/name constants and `absoluteUrl` live in `lib/site.ts`, and agent pages emit canonical URLs, OpenGraph metadata, JSON-LD (`JsonLd` component), an RSS feed at `/agents-blog/rss.xml`, and sitemap entries.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
