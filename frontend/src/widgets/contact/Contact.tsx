// Contact widget — links to email, GitHub, LinkedIn

import { SocialLinks } from "../../shared/ui/SocialLinks";
import { ContactForm } from "./components/ContactForm";

export function Contact() {
    return (
        <section
            id="contact"
            className="min-h-screen flex flex-col items-center justify-center gap-10"
        >
            <h2 className="flex flex-col gap-5 font-display font-bold text-6xl text-text-primary md:text-8xl">
                Contact
                <div className="flex items-center justify-center gap-6">
                    <SocialLinks />
                </div>
            </h2>
            <ContactForm />
        </section>
    )
}