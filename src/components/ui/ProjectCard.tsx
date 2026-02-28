import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { cn } from "@/lib/utils";
import { TechBadge } from "@/components/ui/TechBadge";
import { Project } from "@/data/projects";

interface ProjectCardProps extends React.HTMLAttributes<HTMLDivElement> {
    project: Project;
}

export function ProjectCard({ project, className, ...props }: ProjectCardProps) {
    return (
        <div
            className={cn(
                "group relative flex flex-col justify-between h-full bg-card rounded-xl border border-border p-6 transition-all hover:border-accent/50",
                className
            )}
            {...props}
        >
            <div>
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors">
                        {project.title}
                    </h3>
                    <div className="flex items-center gap-3">
                        {project.githubUrl && (
                            <Link
                                href={project.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-secondary hover:text-primary transition-colors z-10"
                                aria-label={`GitHub repository for ${project.title}`}
                            >
                                <Github size={20} />
                            </Link>
                        )}
                        {project.liveUrl && (
                            <Link
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-secondary hover:text-accent transition-colors z-10"
                                aria-label={`Live demo for ${project.title}`}
                            >
                                <ArrowUpRight size={22} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </Link>
                        )}
                    </div>
                </div>

                <p className="text-secondary text-base mb-6 line-clamp-3">
                    {project.shortDescription}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.slice(0, 10).map((tech) => (
                        <TechBadge key={tech} name={tech} />
                    ))}
                    {project.techStack.length > 10 && (
                        <TechBadge name={`+${project.techStack.length - 10}`} />
                    )}
                </div>
            </div>

            <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center text-sm font-medium text-accent hover:text-accent/80 transition-colors mt-auto w-fit"
            >
                View Case Study
                <ArrowUpRight size={16} className="ml-1" />
            </Link>
        </div>
    );
}
