// Hero widget — name, title, CTA, and background animation panel

import { HeroContent } from "./HeroContent";

export const Hero = () => {
    const name = "Octavio Hernandez";
    const title = "Software  Developer";
    const pitch = "Software Engineer building cloud-backed applications with integrated LLM workflows and scalable .NET/Python backends. Currently pursuing an M.S. in Computer Science at Georgia Tech."

    return (
        <section id="hero" className="min-h-screen px-4">
            <div className="grid min-h-[calc(100vh-2.5rem)]">
                <div className="flex items-center justify-center">
                    <HeroContent name={name} title={title} pitch={pitch}/>
                </div>
            </div>
        </section>
    )
}