// Contact widget — links to email, GitHub, LinkedIn

import { ContactForm } from "./components/ContactForm";

export function Contact() {
    return (
        <section 
            id="contact" 
            className="min-h-screen flex flex-col items-center justify-center gap-20"
        >
            <h2 className="font-display font-bold text-6xl text-text-primary md:text-8xl">
                Contact
            </h2>
            <ContactForm/>
        </section>
    )
}