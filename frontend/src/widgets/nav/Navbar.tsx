// Nav widget — top navigation bar with section links and scroll behavior
import { useState } from "react";
import { RiCloseLine, RiInfinityFill, RiMenuLine } from "react-icons/ri";
import { HOME, NavLinks } from "./NavLinks";

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const closeMenu = () => setIsOpen(false);

    return (
        <nav className="sticky top-0 left-0 right-0 z-50 bg-background-secondary">
            <div className="flex items-center justify-between">
                <a href={HOME} onClick={closeMenu}>
                    <span className=" flex items-center gap-1 font-display font-bold text-4xl text-text-secondary hover:text-text-primary hover:scale-105 transition-all duration-300 px-4 py-2">
                        O<RiInfinityFill size={40} className="text-text-primary" />H
                    </span>
                </a>

                {/* Desktop navigation */}
                <div className="hidden md:flex items-center">
                    <NavLinks/>
                </div>

                {/* Hamburger button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    aria-expanded={isOpen}
                    className="md:hidden p-2 text-text-secondary hover-text-text-primary hover:cursor-pointer"
                >
                    {isOpen ? <RiCloseLine size={28} /> : <RiMenuLine size={28} />}
                </button>
            </div>
            {/* Menu */}
            {isOpen && (
                <div
                    className="md:hidden flex flex-col bg-background-secondary"
                >
                    <NavLinks handleClick={closeMenu}/>
                </div>
            )}
        </nav>
    )
}