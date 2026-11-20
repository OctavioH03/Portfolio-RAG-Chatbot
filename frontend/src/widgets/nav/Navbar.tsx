// Nav widget — top navigation bar with section links and scroll behavior
import { RiInfinityFill } from "react-icons/ri";

const NAV_LINKS = [
    {label: "Home", href: "#home"},
    {label: "About", href: "#about"},
    {label: "Projects", href: "#projects"},
    {label: "Contact", href: "#contact"},
]

export const Navbar = () => {
    return (
        <nav className= "fixed top-0 left-0 right-0 z-50 bg-background-secondary border-b border-border-primary py-2">
            <div className= "flex items-center justify-between">
                <div className= "items-center">
                    {/* TODO: Add logo here as a link to the home page */}
                    <span href="#home" className= " flex items-center gap-1 font-display font-bold text-4xl text-text-secondary hover:text-text-primary hover:text-5xl hover:scale-105 transition-all duration-300 px-4 py-2">
                        O<RiInfinityFill size={40} className="text-text-primary" />H
                    </span>
                </div>          
                <div className= "flex items-center">
                    {/* TODO: Make navigation links clickable, scrolling to corresponding section on page */}
                    {NAV_LINKS.map((link) => (
                        <a 
                        key={link.href} 
                        href={link.href} 
                        className= "font-body font-semibold text-xl text-text-secondary border-transparent hover:text-text-primary px-4 py-2 border-b-2 hover:border-border-primary hover:border-border-secondary">
                            {link.label}
                        </a>
                    ))}
                </div>
            </div>
        </nav>
    )
}