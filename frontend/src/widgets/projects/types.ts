export type ProjectStatus = "shipped" | "archived" | "in-progress";
export type LinkKind = "github" | "live" | "demo" | "writeup";

export interface ProjectLink {
    label: string;
    url: string;
    kind?: LinkKind;
}

export type MediaItem = {
    type: "image" | "video" | "gif";
    src: string;
    alt: string;
    caption: string;
    poster?: string; // thumbnail for videos
    role?: "architecture"; // detail view pulls this one into the technical section
};

export interface ProjectFrontmatter {
    id: string;
    section: string;
    title: string;
    status: ProjectStatus;
    featured?: boolean;
    date_start: string; // "2025-01"
    date_end?: string;
    role?: string;
    summary: string;
    stack: string[]; // ordered by importance, cards show the first 5
    skills?: string[];
    tags?: string[];
    links: ProjectLink[];
    cover?: string; 
    media?: MediaItem[];
    stats?: { value: string; label: string }[];
}

export interface ProjectItem extends ProjectFrontmatter {
    body: string; // raw markdown
}

export interface ProjectSection {
    title: string;
    text: string;
}