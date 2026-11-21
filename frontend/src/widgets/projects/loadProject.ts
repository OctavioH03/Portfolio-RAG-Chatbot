import fm from "front-matter";
import type { ProjectFrontmatter, ProjectItem, ProjectSection } from "./types";

const files = import.meta.glob("./content/*.md", {
    query: "?raw",
    import: "default",
    eager: true,
}) as Record<string, string>;

function parse(path: string, raw: string): ProjectItem {
    const { attributes, body } = fm<ProjectFrontmatter>(raw);
    const missing = (["id", "title", "summary", "status", "date_start", "stack"] as const)
        .filter((k) => !attributes[k]);
    if (missing.length) {
        throw new Error(`${path} is missing frontmatter: ${missing.join(", ")}`);
    }
    return { ...attributes, body };
}

export const PROJECTS: ProjectItem[] = Object.entries(files)
    .map(([path, raw]) => parse(path, raw))
    .sort((a, b) => b.date_start.localeCompare(a.date_start));

// Splits the body at "## " headings. The "# Title" line is dropped.
export function splitSections(body: string): ProjectSection[] {
    return body
      .split(/^## /m)
      .slice(1)
      .map((chunk) => {
        const i = chunk.indexOf("\n");
        return { title: chunk.slice(0, i).trim(), text: chunk.slice(i + 1).trim() };
      });
}