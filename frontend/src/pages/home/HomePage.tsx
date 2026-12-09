// HomePage — assembles all section widgets into the full portfolio page layout
import { Navbar } from "../../widgets/nav/Navbar";
import { Hero } from "../../widgets/hero/Hero";
import { Experience } from "../../widgets/experience/Experience"
import { Projects } from "../../widgets/projects/Projects"
import { Contact } from "../../widgets/contact/Contact";
import { Chat } from "../../widgets/chat/Chat";

const SectionDivider = () => (
    <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        <hr className="border-2 border-t border-text-secondary/20" />
    </div>
);

export const HomePage = () => {

    return (
        <main className="flex flex-col gap-20">
            <Navbar />

            <Hero />
            <SectionDivider />

            <Experience />
            <SectionDivider />

            <Projects />
            <SectionDivider />

            <Contact />

            <Chat />
        </main>
    )
};