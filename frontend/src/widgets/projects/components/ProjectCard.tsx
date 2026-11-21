import type { ProjectItem, ProjectStatus, LinkKind } from "../types";

const STATUS_LABEL = {
    shipped: "Shipped",
    "in-progress": "In progress",
    archived: "Archived"
} as const;
const MAX_STACK = 5 // How much of the tech stack shows up on card
const GITHUB_LOGO = "GitHub_Lockup_White.png"

interface Props {
    project: ProjectItem;
    onOpen: (id: string) => void;   // Open to view more detailed project info
}

// Format the date from the writeups
function formatDate(start: string, end?: string, status?: ProjectStatus): string {
    const [startYear, startMonth] = start.split("-").map(Number);
    const newStart = new Date(startYear, startMonth - 1).toLocaleDateString("en-US", { month: "short", year: "numeric" });

    if (end) {
        const [endYear, endMonth] = end.split("-").map(Number);
        const newEnd = new Date(endYear, endMonth - 1).toLocaleDateString("en-us", { month: "short", year: "numeric" });
        return `${newStart} to ${newEnd}`;
    }

    return status === "in-progress" ? `${newStart} to Present` : newStart;
}

export function ProjectCard({ project, onOpen }: Props) {
    const { id, title, summary, status, stack, cover, links, featured, date_start, date_end } = project
    const extra = stack.length - MAX_STACK;

    // console.log(project)
    let github_url = null;
    if (links) {
        for (let i = 0; i < links.length; i++) {
            const linkKind = links[i].kind
            if (linkKind === "github") {
                github_url = links[i].url
            }
        }
    }

    const date = formatDate(date_start, date_end, status);

    return (
        <article className="relative flex flex-col sm:flex-row gap-4 overflow-hidden bg-background-secondary border-solid border-2 rounded-2xl p-4">
            {cover && <img
                src={cover}
                alt=""
                loading="lazy"
                className="aspect-[3/2] h-2/3 sm:w-2/5 sm:h-full object-cover inset-0 rounded-lg"
            />}
            <div className="relative flex flex-col justify-between font-body text-text-primary">
                <div className="flex flex-row justify-between items-start">
                    <button
                        className="cursor-pointer after:absolute after:inset-0"
                        onClick={() => console.log(id)}
                    >
                        <h3 className="text-left font-semibold text-3xl sm:text-4xl">{title}</h3>
                        <p className="text-left text-text-secondary text-[0.65rem] sm:text-xs">{date}</p>
                    </button>

                    {github_url && <a
                        href={github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pt-4 z-10"
                    >
                        <img
                            src={GITHUB_LOGO}
                            alt=""
                            loading="lazy"
                            className="h-4"
                        />
                    </a>}                
                </div>


                <p className="text-center text-text-primary text-xs sm:text-sm p-4">{summary}</p>
                <ul className="flex flex-wrap whitespace-nowrap gap-2">
                    {stack.slice(0, MAX_STACK).map((t) => (
                        <li key={t} className="rounded-full border-1 bg-background text-center text-xs sm:text-sm px-3 py-0.5">
                            {t}
                        </li>
                    ))}
                </ul>
            </div>
        </article>
    );
}

