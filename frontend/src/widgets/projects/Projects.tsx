// Projects widget — project cards grid (AiRise, GitHub Insights, OS Kernel, etc.)
import { useState } from "react";
import { ProjectCard } from "./components/ProjectCard";
import { PROJECTS } from "./loadProject";

export function Projects() {
    const [openId, setOpenId] = useState<string | null>(null); // detailed view uses this

    return (
        <section id="projects" className="min-h-screen pt-20">
            <div className="flex flex-col items-center gap-20">
                <h2 className="font-display font-bold text-text-primary text-6xl md:text-7xl">Projects</h2>
                <div className="grid grid-col-2 p-10">
                    {PROJECTS.map((p) => (
                        <ProjectCard key={p.id} project={p} onOpen={setOpenId} />
                    ))}
                </div>
            </div>

        </section>
    )
}