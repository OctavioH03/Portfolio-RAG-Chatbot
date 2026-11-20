// Hero widget — name, title, CTA, and background animation panel

import { HeroContent } from "./HeroContent";

export const Hero = () => {
    const name = "Octavio Hernandez";
    const title = "Software  Developer";
    const pitch = "Software Engineer building cloud-backed applications with integrated LLM workflows and scalable .NET/Python backends. Currently pursuing an M.S. in Computer Science at Georgia Tech."

    return (
        <section id="hero" className="min-h-screen pt-10 px-2">
            <div className="grid min-h-[calc(100vh-2.5rem)] grid-cols-1">
                <div className="flex items-center justify-center bg-background-primary py-12">
                    <HeroContent name={name} title={title} pitch={pitch}/>
                </div>
            </div>
        </section>
    )
}