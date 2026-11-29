import { RiGithubFill, RiLinkedinBoxFill, RiMailFill } from "react-icons/ri"

const SOCIAL_LINKS = [
    {
        label: "GitHub",
        logo: <RiGithubFill size={32} />,
        href: "https://github.com/OctavioH03",
        external: true
    },
    {
        label: "LinkedIn",
        logo: <RiLinkedinBoxFill size={32} />,
        href: "https://www.linkedin.com/in/octavio-h-8o8/",
        external: true
    },
    {
        label: "Email",
        logo: <RiMailFill size={32} />,
        href: "mailto:octaviohernandez.h2@gmail.com",
        external: false
    },
]


export function SocialLinks() {

    return (
        SOCIAL_LINKS.map((social) => (
            <a
                href={social.href}
                title={social.label}
                target={social.external ? "_blank" : undefined}
                rel={social.external ? "noopener noreferrer" : undefined}
                className="text-text-secondary rounded-full drop-shadow-xs drop-shadow-accent hover:scale-110 transition-all duration-200 focus-visible:outline-none focus-visible:ring"
            >
                {social.logo}
            </a>
        ))
    )
}