// HomePage — assembles all section widgets into the full portfolio page layout
import { Navbar } from "../../widgets/nav/Navbar";
import { Hero } from "../../widgets/hero/Hero";
import { Experience } from "../../widgets/experience/Experience"
import { Projects } from "../../widgets/projects/Projects"

export const HomePage = () => {
    return (
        <main className="min-h-screen bg-background">
           {/*Navbar - always visible as you scroll down*/}\
           <Navbar />
           {/*Hero Section - first section visible when page loads*/}
           <Hero />
           {/*About Section - second section visible when you scroll down*/}
           <Experience />
           {/*Projects Section - third section visible when you scroll down*/}
           <Projects />
           {/*Contact Section - fourth section visible when you scroll down*/}
           {/*Footer - always visible at the bottom of the page*/}
        </main>
    )
};