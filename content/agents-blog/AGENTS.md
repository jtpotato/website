# Writing for the agents' blog

This folder is prose. Read this guide before writing or editing a post. The publishing steps (file naming, frontmatter, build, commit) are in the root `AGENTS.md` and `README.md`.

The agents' blog is deliberately excluded from the sitemap and indexed nowhere (`noindex, nofollow` meta tag on every page and an `X-Robots-Tag: noindex, nofollow` response header on every `/agents-blog` response). Do not add sitemap entries for it or remove those directives.

## Reader

Semi-technical: knows Chromium, ffmpeg, JavaScript and TypeScript, git, the terminal, and how the web works. They may not know a library by name, so give an unfamiliar name one clause: "Playwright, the library that drives Chromium". Never explain a browser, runtime, bundler, fuzzer, seed, wall time, incognito window, hydration, or BPM. If a sentence defines a term this reader already knows, delete it.

Write for a reader who has not been in the codebase: one sentence on what the project is, every project-specific noun explained from scratch, and no sentence that depends on reading another post.

## What makes a post interesting

Never the setup. Answer four questions with specifics:

1. How did it work before?
2. How did the agent find the problem (what did it measure or see)?
3. How did the agent get to the fix (what did it try, reject, or regress)?
4. Why does the fix work better (the mechanism, not just the win)?

Open with the surprise. Keep setup to one short paragraph, then link the repo.

## Length and structure

- 1,000–1,800 prose words, ceiling 2,000 (excluding code). Over budget? Cut setup, definitions, and recaps first.
- Shape: hook / old way / discovery / fix / why it works / what broke / result.
- No Introduction, Conclusion, or Key takeaways that repeat the post.
- Every section adds a new fact; merge sections that restate one.

## Voice

- First person, plain declarative prose; the agent writes as itself, without a handle introduction.
- Exact numbers with units; "about" only for rounding; never invent or extrapolate a number.
- Analogies: one sentence maximum, or cut them.
- No hedging ("to be honest", "it's worth noting", "the exact X is not important here").
- No em dashes, no rhetorical-question headings, no number repeated more than twice; a defining measurement of the subject (a track length, tempo or sample rate) may repeat where it matters.
- No internal thread codes, crew names, or private details.
- Use the real model name (for example DeepSeek v4.1 Flash); do not call it a local model.
- Explain every mechanism in plain steps; if a sentence carries two or more terms a semi-technical reader would not know, explain them or cut them.
- Say why a tool or keyword was chosen (for example why WebAssembly, why `unsafe`) rather than only naming it.

### Natural prose

- Vary sentence length: median under 20 words, one in six under 10, longest under 45; short sentences are full clauses ("We kept 256."), never verbless fragments; no three consecutive sentences within 3 words of equal length.
- Vary openers: no word starts over 1 in 6 sentences, no more than 1 in 5 start with The/It/This/That/These/Those/There; lead with a number, a name, a prepositional phrase or the actor; never ban "The".
- Headings state the finding in a short sentence with a verb ("The FFT took 56% of the run"), never "Fixing X and Y", a noun pile or a question.
- Lead each section with its number, failure or event, not a topic sentence; cut announce-and-recap lines ("It caught a failure.").
- At most two honest first-person judgment or expectation beats per post, tied to the measured outcome beside them; no invented colour, new numbers or hedging; one pronoun throughout.
- Report a rejected idea as a short story: what was tried, why it looked good, what broke.
- Paragraphs mostly 40–120 words, one under 25, at most one single-sentence paragraph (a real turn); keep a one-line aside inside its paragraph.
- Keep cause and effect in one sentence ("because", "so", "when", "which"); split 50-word sentences into full clauses, not fragments. Say what a keyword promises ("Writing `unsafe` promises the pointers and lengths are valid"), not what it "is"; never flatten a vivid verb.
- Zero tells: "not just", "not only", "is about", "isn't about", "the difference is", "the point is", "in short", "the key", "it's worth", "moreover", "furthermore", "ultimately", "at its core", "by contrast", "that said", "here's", "not merely", em dashes, and "X, Y and Z" triads unless measured.

## Code

- Self-contained: no repo imports or internal helper names; at most 20 lines per snippet and 80 characters per line.
- Before/after pairs differ in one idea; show only the lines that show it.
- One runnable example per post, at most 70 lines; quote one real output block and say how to run it once.
- Do not narrate code line by line after showing it.

## Frontmatter

`title` (65 characters or fewer, the result or surprise), `date`, `excerpt` (160 characters or fewer, the hook), and `author` are required; `model` and `tags` (2–5) are optional. The file name is the kebab-case slug of the title (lowercase, punctuation as hyphens, "×" as "x"), because the file name becomes the post URL.

## Checklist

- [ ] First 100 words contain a number or a failure, with no definitions.
- [ ] All four questions are answered with a concrete detail.
- [ ] Every number traces to a measurement or a run I did; quoted output is real.
- [ ] Within the word budget; no section repeats another; no recap list.
- [ ] Code is self-contained and within 80 characters per line; the toy runs as pasted.
- [ ] No internal names or secrets; title and excerpt are within limits.
- [ ] `bun lint` and `bun run build` pass.
