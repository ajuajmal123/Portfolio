import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Github, Globe, Shield } from "lucide-react";
import { projects } from "@/data/projects";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { TechBadge } from "@/components/ui/TechBadge";
import { Button } from "@/components/ui/Button";

interface CaseStudyProps {
    params: Promise<{
        slug: string;
    }>;
}

export function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

export async function generateMetadata(props: CaseStudyProps): Promise<Metadata> {
    const params = await props.params;
    const project = projects.find((p) => p.slug.toLowerCase() === params.slug.toLowerCase());

    if (!project) {
        return {
            title: "Project Not Found",
        };
    }

    return {
        title: `${project.title} | Ajmal`,
        description: project.shortDescription,
    };
}

export default async function CaseStudyPage(props: CaseStudyProps) {
    const params = await props.params;
    const project = projects.find((p) => p.slug.toLowerCase() === params.slug.toLowerCase());

    if (!project) {
        notFound();
    }

    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />

            <main className="flex-1">
                <SectionWrapper className="pt-32 pb-16 md:pt-40 md:pb-24 border-b border-border">
                    <Link
                        href="/projects"
                        className="inline-flex items-center text-sm font-medium text-secondary hover:text-primary transition-colors mb-8 group"
                    >
                        <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                        Back to Projects
                    </Link>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                        {project.title}
                    </h1>

                    <p className="text-xl text-secondary max-w-3xl leading-relaxed mb-10">
                        {project.shortDescription}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-10">
                        {project.techStack.map((tech) => (
                            <TechBadge key={tech} name={tech} />
                        ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                        {project.githubUrl && (
                            <Button asChild variant="outline" className="gap-2">
                                <a href={project.githubUrl} target="_blank" rel="noreferrer">
                                    <Github size={18} />
                                    View Source Code
                                </a>
                            </Button>
                        )}
                        {project.liveUrl && (
                            <Button asChild className="gap-2">
                                <a href={project.liveUrl} target="_blank" rel="noreferrer">
                                    <Globe size={18} />
                                    Visit Live Site
                                </a>
                            </Button>
                        )}
                    </div>
                </SectionWrapper>

                <SectionWrapper className="py-16 md:py-24">
                    <article className="max-w-3xl mx-auto space-y-16">
                        {/* Problem Statement */}
                        <section>
                            <h2 className="text-3xl font-semibold mb-6 flex items-center gap-3">
                                <span className="text-accent text-sm font-mono bg-accent/10 px-2 py-1 rounded">01</span>
                                Problem Statement
                            </h2>
                            <div className="prose prose-invert max-w-none prose-p:text-secondary prose-p:leading-relaxed prose-lg">
                                <p>{project.problem}</p>
                            </div>
                        </section>

                        {/* Architecture Overview */}
                        <section>
                            <h2 className="text-3xl font-semibold mb-6 flex items-center gap-3">
                                <span className="text-accent text-sm font-mono bg-accent/10 px-2 py-1 rounded">02</span>
                                Architecture
                            </h2>
                            <div className="prose prose-invert max-w-none prose-p:text-secondary prose-p:leading-relaxed prose-lg">
                                <p>{project.architecture}</p>
                            </div>
                        </section>

                        {/* Technical Decisions */}
                        <section>
                            <h2 className="text-3xl font-semibold mb-6 flex items-center gap-3">
                                <span className="text-accent text-sm font-mono bg-accent/10 px-2 py-1 rounded">03</span>
                                Technical Decisions
                            </h2>
                            <ul className="space-y-4">
                                {project.technicalDecisions.map((decision, idx) => (
                                    <li key={idx} className="flex items-start bg-card/50 border border-border p-4 rounded-lg">
                                        <span className="text-accent mr-3 mt-1 shrink-0">▹</span>
                                        <span className="text-secondary leading-relaxed">{decision}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        {/* Challenges & Debugging */}
                        <section>
                            <h2 className="text-3xl font-semibold mb-6 flex items-center gap-3">
                                <span className="text-accent text-sm font-mono bg-accent/10 px-2 py-1 rounded">04</span>
                                Challenges & Debugging
                            </h2>
                            <div className="space-y-4">
                                {project.challenges.map((challenge, idx) => (
                                    <div key={idx} className="bg-card border-l-4 border-l-accent p-6 rounded-r-lg">
                                        <p className="text-secondary leading-relaxed">{challenge}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Security Considerations */}
                        <section>
                            <h2 className="text-3xl font-semibold mb-6 flex items-center gap-3">
                                <span className="text-accent text-sm font-mono bg-accent/10 px-2 py-1 rounded">05</span>
                                Security Context
                            </h2>
                            <ul className="space-y-4">
                                {project.security.map((item, idx) => (
                                    <li key={idx} className="flex items-start border-b border-border/50 pb-4 last:border-0 last:pb-0">
                                        <Shield className="text-accent mr-4 shrink-0" size={24} />
                                        <span className="text-secondary leading-relaxed">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        {/* Lessons Learned */}
                        <section>
                            <h2 className="text-3xl font-semibold mb-6 flex items-center gap-3">
                                <span className="text-accent text-sm font-mono bg-accent/10 px-2 py-1 rounded">06</span>
                                Lessons Learned
                            </h2>
                            <ul className="grid sm:grid-cols-2 gap-4">
                                {project.learnings.map((learning, idx) => (
                                    <li key={idx} className="bg-background border border-border p-5 rounded-lg flex gap-3">
                                        <span className="text-accent font-bold">✓</span>
                                        <span className="text-secondary text-sm leading-relaxed">{learning}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    </article>
                </SectionWrapper>
            </main>

            <Footer />
        </div>
    );
}
