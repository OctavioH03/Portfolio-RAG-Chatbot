import { RiCloseLargeFill } from "react-icons/ri";
import type { ProjectItem } from "../types";
import { useEffect, useRef } from "react";
import Markdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import { ProjectMarkdown } from "./ProjectMarkdown";

interface Props {
    project: ProjectItem | null;
    onClose: () => void;
};

export function ProjectsDetailed({ project, onClose }: Props) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (project && !dialog.open) {
            dialog.showModal();
        } else if (!project && dialog.open) {
            dialog.close();
        }
    }, [project]);

    return (
        <dialog ref={dialogRef}
            onClose={onClose}
            onClick={(e) => {
                // Close when clicking the backdrop outside the inner box
                if (e.target === dialogRef.current) {
                    onClose();
                }
            }}
            className="m-auto w-full max-w-2xl rounded-2xl bg-background-secondary p-6 backdrop:bg-black/70"
        >
            {project && (
                <div className="flex flex-col gap-4">
                    <div className="flex items-start justify-end gap-4">
                        {/* <h3 className="text-2xl font-semibold">{project.title}</h3> */}
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Close project details"
                            className="cursor-pointer rounded-lg p-1.5 text-text-secondary transition hover:bg-background hover:text-text-primary"
                        >
                            <RiCloseLargeFill/>
                        </button>
                    </div>
                    
                    <ProjectMarkdown content={project.body}/>
                </div>
            )}
        </dialog>
    )
}