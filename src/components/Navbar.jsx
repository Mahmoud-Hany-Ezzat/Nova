"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
    ["#overview", "Overview"],
    ["#specs", "Specs"],
    ["#details", "Details"],
    ["#faq", "Questions"],
];

export function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header className="site-nav">
            <a className="brand" href="#overview" aria-label="Nova, back to top">
                nova<span className="brand-tag">concept</span>
            </a>
            <nav className="nav-links" aria-label="Main">
                {links.map(([href, label]) => (
                    <a key={href} href={href}>
                        {label}
                    </a>
                ))}
            </nav>
            <a className="nav-cta" href="#overview">
                Notify me
            </a>
            <button
                type="button"
                className="menu-toggle"
                onClick={() => setOpen(!open)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-menu"
            >
                {open ? <X size={20} /> : <Menu size={20} />}
            </button>
            {open && (
                <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile">
                    {links.map(([href, label]) => (
                        <a key={href} href={href} onClick={() => setOpen(false)}>
                            {label}
                        </a>
                    ))}
                </nav>
            )}
        </header>
    );
}
