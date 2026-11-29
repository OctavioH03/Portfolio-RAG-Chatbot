// Experience widget — work and teaching experience timeline/cards
import { EXPERIENCES } from "./ExperienceItem";
import { ExperienceCard } from "./ExperienceCard";

export const Experience = () => {
    return (
        <section
            id="experience"
            // className="min-h-screen"
            className="scroll-mt-20"
        >
            <div className="flex items-center flex-col gap-20">
                <h2 className="font-display font-bold text-6xl text-text-primary md:text-8xl">
                    Experience
                </h2>
                <div className="flex flex-col gap-16 w-7/8">
                    {EXPERIENCES.map((experience) => (
                        <ExperienceCard key={experience.role} experience={experience} />
                    ))}
                </div>
            </div>
        </section>
    )
}