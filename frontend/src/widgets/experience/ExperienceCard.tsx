import type { ExperienceItem } from "./ExperienceItem";

export const ExperienceCard = ({ experience }: { experience: ExperienceItem }) => {
    return (
        <div className="flex flex-col gap-x-20 gap-y-10 md:flex-row">
            <div className="flex flex-col gap-2 md:w-80 shrink-0">
                <h3 className="font-body font-semibold text-3xl text-text-primary">
                    {experience.company}
                </h3>
                <p className="font-body font-semibold text-xl text-text-primary">
                    {experience.role}
                </p>
                <p className="font-body text-sm text-text-secondary">
                    {experience.period}
                </p>
            </div>
            <ul className="flex flex-col gap-4">
                {experience.highlights.map((highlight) => (
                    <li key={highlight} className="font-body font text-base text-text-primary">{highlight}</li>
                ))}
            </ul>
        </div>
    )
}