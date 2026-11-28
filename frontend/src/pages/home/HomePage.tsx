// HomePage — assembles all section widgets into the full portfolio page layout
import { Navbar } from "../../widgets/nav/Navbar";
import { Hero } from "../../widgets/hero/Hero";
import { Experience } from "../../widgets/experience/Experience"
import { Projects } from "../../widgets/projects/Projects"

const SectionDivider = () => (
    <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        <hr className="border-0 border-t border-text-secondary/20" />
    </div>
);

export const HomePage = () => {
    return (
        <main className="flex flex-col min-h-screen bg-background gap-20">
            <Navbar />

            <Hero />
            <SectionDivider />

            <Experience />
            <SectionDivider/>

            <Projects />
            <SectionDivider/>
            {/*Contact Section - fourth section visible when you scroll down*/}
            {/*Footer - always visible at the bottom of the page*/}
        </main>
    )
};