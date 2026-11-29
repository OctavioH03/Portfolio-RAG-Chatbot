import type { ProjectItem, ProjectStatus } from "../types";
import { RiArrowRightWideLine } from "react-icons/ri";

// const STATUS_LABEL = {
//     shipped: "Shipped",
//     "in-progress": "In progress",
//     archived: "Archived"
// } as const;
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
    const { id, title, summary, status, stack, cover, links, date_start, date_end, featured } = project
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
        <article
            onClick={() => onOpen(id)}
            // className="relative flex flex-col sm:flex-row group gap-4 bg-background-secondary rounded-2xl px-4 py-2 hover:scale-102"
            className={`group relative flex flex-col gap-4 bg-background-secondary rounded-2xl p-4 sm:p-6 transition-all duration-200 hover:scale-102 hover:cursor-pointer ${featured
                ? "lg:flex-row lg:items-stretch"
                : ""
                }`}
        >
            {cover && <img
                src={cover}
                alt={`${title} preview`}
                loading="lazy"
                // className="aspect-[3/2] h-2/3 sm:w-3/5 sm:h-100 object-cover inset-0 rounded-lg"
                className={`aspect-[16/10] w-full object-cover rounded-2xl z-0 ${featured
                    ? "lg:w-2/5 lg:h-auto"
                    : "h-48 sm:h-52 md:h-56 lg:h-60"
                    }`}
            />}
            <div className="relative flex flex-col justify-between font-body text-text-primary gap-4">
                <div className="flex flex-row xs:flex-col justify-between items-start">
                    {/* <button
                        className="cursor-pointer after:absolute after:inset-0 z-5"
                        onClick={() => onOpen(id)}
                    > */}
                    {/* <h3 className="text-left font-semibold text-3xl sm:text-4xl lg:text-5xl">{title}</h3> */}
                    <h3 className={`text-start font-display font-semibold leading-tight ${featured
                        ? "text-3xl sm:text-4xl lg:text-5xl"
                        : "text-2xl sm:text-3xl"
                        }`}
                    >
                        {title}
                        <p className="font-body text-text-secondary text-[0.65rem] sm:text-xs">
                            {date}
                        </p>
                    </h3>

                    {/* </button> */}

                    {github_url && (
                        <a
                            href={github_url}
                            onClick={(e) => e.stopPropagation()}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${title} source code on GitHub`}
                            className="relative z-10 sm:shrink-0 inline-flex items-center gap-2 rounded-full border border-accent-secondary/50 bg-background px-3 py-1.5 text-xs sm:text-sm font-semibold text-text-primary transition hover:border-accent-secondary hover:bg-accent-secondary/15"
                        >
                            <img
                                src={GITHUB_LOGO}
                                alt="Code Repository"
                                aria-hidden="true"
                                loading="lazy"
                                className="h-4 w-auto object-contain"
                            />
                        </a>
                    )}
                </div>


                {/* <p className="text-center text-text-primary text-xs sm:text-sm md:text-md lg:text-lg p-4"> */}
                <p className={`text-center py-6 ${featured
                    ? "text-sm sm:text-base lg:text-lg text-left"
                    : "text-xs sm:text-sm text-center px-2"
                    }`}
                >
                    {summary}
                </p>
                <ul className="flex flex-wrap whitespace-nowrap justify-center gap-2 text-center text-xs sm:text-sm lg:text-md ">
                    {stack.slice(0, MAX_STACK).map((t) => (
                        <li key={t} className="rounded-full border-1 font-semibold bg-background px-3 py-0.5">
                            {t}
                        </li>
                    ))}
                    {extra > 0 && (
                        <li className="rounded-full border border-dashed border-text-secondary/35 bg-background/50 px-2.5 py-0.5 text-text-secondary">
                            +{extra}
                        </li>
                    )}
                </ul>
                <p className="flex items-center justify-end text-md md:text-lg text-text-secondary gap-1 group-hover:text-text-primary transition-transform">
                    More details<RiArrowRightWideLine className="" />
                </p>
            </div>
        </article>
    );
}

