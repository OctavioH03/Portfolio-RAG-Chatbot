import type { MouseEventHandler } from "react";

export const HOME = "#hero";

const NAV_LINKS = [
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
];

type NavLinksProps = {
    handleClick?: MouseEventHandler<HTMLAnchorElement>;
};

export const NavLinks = ({ handleClick }: NavLinksProps) => {
    return (
        NAV_LINKS.map((link) => (
            <a
                key={link.href}
                href={link.href}
                className="font-body font-semibold text-xl text-text-secondary border-transparent hover:text-text-primary px-4 py-2 border-b-2 hover:border-border-primary hover:border-border-secondary"
                onClick={handleClick}
            >
                {link.label}
            </a>
        ))
    )
}
