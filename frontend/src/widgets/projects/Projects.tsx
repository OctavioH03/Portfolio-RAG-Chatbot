// Projects widget — project cards grid (AiRise, GitHub Insights, OS Kernel, etc.)
import { useState } from "react";
import { ProjectCard } from "./components/ProjectCard";
import { PROJECTS } from "./loadProject";
import { ProjectsDetailed } from "./components/ProjectDetailed";

export function Projects() {
    const [openId, setOpenId] = useState<string | null>(null); // detailed view uses this

    const selectedProject = PROJECTS.find((p) => p.id === openId) ?? null;
    const handleOpen = (id: string) => {
        setOpenId(id);
    }
    const handleClose = () => {
        setOpenId(null)
    }

    return (
        <section
            id="projects"
            // className="min-h-screen"
            className="scroll-mt-20"
        >
            <div className="flex flex-col items-center gap-10 xl:px-30 lg:px-20 md:px-10">
                <h2 className="font-display font-bold text-text-primary text-6xl md:text-8xl">
                    Projects
                </h2>
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 p-12">
                    {PROJECTS.map((p) => (
                        <div
                            key={p.id}
                            className={p.featured ? "col-span-full" : ""}
                        >
                            <ProjectCard project={p} onOpen={handleOpen} />
                        </div>
                    ))}
                </div>

            </div>
            <ProjectsDetailed project={selectedProject} onClose={handleClose} />
        </section>
    )
}