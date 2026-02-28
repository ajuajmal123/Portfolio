import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-card border-t border-border py-12">
            <Container className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex flex-col items-center md:items-start gap-2">
                    <Link href="/" className="text-xl font-bold text-primary">
                        Muhammed Ajmal K K<span className="text-accent">.</span>
                    </Link>
                    <p className="text-sm text-secondary text-center md:text-left max-w-xs">
                        Full Stack Engineer specializing in secure, scalable web applications and strong backend architecture.
                    </p>
                </div>

                <div className="flex items-center gap-6">
                    <a
                        href="https://github.com/ajuajmal123"
                        target="_blank"
                        rel="noreferrer"
                        className="text-secondary hover:text-primary transition-colors"
                        aria-label="GitHub"
                    >
                        <Github size={24} />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/muhammed-ajmal-k-k-750700296"
                        target="_blank"
                        rel="noreferrer"
                        className="text-secondary hover:text-[#0A66C2] transition-colors"
                        aria-label="LinkedIn"
                    >
                        <Linkedin size={24} />
                    </a>
                    <a
                        href="mailto:ajmalkunjammed@gmail.com"
                        className="text-secondary hover:text-accent transition-colors"
                        aria-label="Email"
                    >
                        <Mail size={24} />
                    </a>
                </div>

                <div className="text-sm text-secondary text-center md:text-right">
                    <p>&copy; {currentYear} Muhammed Ajmal K K. All rights reserved.</p>
                    <p className="mt-1 text-xs text-gray-500">Built with Next.js & Tailwind CSS.</p>
                </div>
            </Container>
        </footer>
    );
}
