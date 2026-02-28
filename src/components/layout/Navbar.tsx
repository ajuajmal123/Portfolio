"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Menu, X } from "lucide-react";

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [pathname]);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Projects", href: "/projects" },
        { name: "Resume", href: "/resume" },
    ];

    return (
        <header
            className={cn(
                "fixed top-0 w-full z-50 transition-all duration-300 border-b border-transparent",
                isScrolled
                    ? "bg-background/80 backdrop-blur-md border-border py-4"
                    : "bg-transparent py-6"
            )}
        >
            <Container className="flex items-center justify-between">
                <Link
                    href="/"
                    className="text-xl font-bold tracking-tight text-primary hover:text-accent transition-colors"
                >
                    Muhammed Ajmal K K<span className="text-accent">.</span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={cn(
                                "text-sm font-medium transition-colors hover:text-accent",
                                pathname === link.href ? "text-accent" : "text-secondary"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        href="https://github.com/ajuajmal123"
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-medium text-secondary hover:text-primary transition-colors"
                    >
                        GitHub
                    </Link>
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-secondary hover:text-primary transition-colors"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle Menu"
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </Container>

            {/* Mobile Navigation Panel */}
            <div
                className={cn(
                    "md:hidden absolute top-full left-0 w-full bg-card border-b border-border transition-all duration-300 overflow-hidden",
                    isMobileMenuOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
                )}
            >
                <nav className="flex flex-col py-4 px-6 space-y-4">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={cn(
                                "text-base font-medium transition-colors",
                                pathname === link.href ? "text-accent" : "text-secondary hover:text-primary"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        href="https://github.com/ajuajmal123"
                        target="_blank"
                        rel="noreferrer"
                        className="text-base font-medium text-secondary hover:text-primary transition-colors"
                    >
                        GitHub
                    </Link>
                </nav>
            </div>
        </header>
    );
}
