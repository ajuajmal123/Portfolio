import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
    title: "Projects | Ajmal",
    description: "A showcase of engineering projects focusing on scalable architecture, secure backend services, and robust APIs.",
};

export default function ProjectsPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />

            <main className="flex-1">
                <SectionWrapper className="pt-32 pb-24 md:pt-40 md:pb-32">
                    <div className="mb-12">
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                            Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-blue-400">Projects</span>
                        </h1>
                        <p className="text-lg text-secondary max-w-2xl leading-relaxed">
                            A deep dive into systems I've built. Each case study explores the problem domain, architectural decisions, and specific challenges overcome during development.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.map((project) => (
                            <ProjectCard key={project.slug} project={project} />
                        ))}
                    </div>
                </SectionWrapper>
            </main>

            <Footer />
        </div>
    );
}
