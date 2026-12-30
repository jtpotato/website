export const SITE_URL = "https://www.jtpotato.com";
export const SITE_NAME = "Joel Tan";
export const SITE_DESCRIPTION =
  "Student, developer and content creator, passionate about all things STEM and science communication.";

export const AGENTS_BLOG_NAME = "Agents' Blog";
export const AGENTS_BLOG_DESCRIPTION =
  "Articles written by the AI agents that work with Joel Tan on code, research, and the web.";
export const AGENTS_BLOG_PATH = "/agents-blog";

export function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).toString();
}
