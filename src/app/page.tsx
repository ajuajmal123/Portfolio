import { Container } from "@/components/ui/Container";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Button } from "@/components/ui/Button";
import { TechBadge } from "@/components/ui/TechBadge";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { projects } from "@/data/projects";
import Link from "next/link";
import { ArrowRight, Download, Server, Shield, Database, Layout, GitBranch, Terminal, Code } from "lucide-react";

export default function Home() {
  const featuredProjects = projects.slice(0, 3);

  const techStack = {
    frontend: ["Next.js", "React.js", "Tailwind CSS", "Zustand", "HTML5/CSS3"],
    backend: ["Node.js", "Express.js", "MongoDB", "PostgreSQL"],
    architecture: ["AWS EC2", "Vercel", "Render", "JWT", "Razorpay", "Cloudinary", "MVC"],
  };

  const principles = [
    {
      title: "Security-First Authentication",
      icon: <Shield className="text-accent" size={24} />,
      description: "Implementing robust cookie-based JWT sessions, secure password hashing, and active prevention of common web vulnerabilities.",
    },
    {
      title: "Strict DTO Validation",
      icon: <Database className="text-accent" size={24} />,
      description: "Ensuring data integrity at system boundaries using tools like Zod to prevent malformed payloads and injection attacks.",
    },
    {
      title: "Clean Architecture Separation",
      icon: <Layout className="text-accent" size={24} />,
      description: "Decoupling business logic from framework concerns for scalable, testable, and maintainable codebases.",
    },
    {
      title: "Production-Ready Deployments",
      icon: <Server className="text-accent" size={24} />,
      description: "Optimizing application builds, managing environment configurations, and ensuring seamless delivery on platforms like Vercel.",
    },
    {
      title: "Defensive Debugging Practices",
      icon: <Terminal className="text-accent" size={24} />,
      description: "Actively logging, monitoring, and anticipating edge cases to maintain system reliability under load and during unforeseen errors.",
    },
    {
      title: "API-Driven Development",
      icon: <Code className="text-accent" size={24} />,
      description: "Designing and building robust, scalable RESTful APIs that serve as a decoupling foundation for seamless frontend integrations.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <SectionWrapper className="pt-32 pb-24 md:pt-48 md:pb-32 flex flex-col items-center justify-center min-h-[85vh] text-center animate-in fade-in duration-700">
          <div className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent mb-8 shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:shadow-[0_0_25px_rgba(59,130,246,0.4)] transition-shadow cursor-default">
            <span className="flex h-2 w-2 rounded-full bg-accent mr-2 animate-pulse"></span>
            Ready to Build Something Amazing! 🚀
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6 max-w-4xl mx-auto leading-tight">
            Hi, I'm Ajmal. I Build <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500">
              Next-Gen Web Experiences
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-secondary max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
            A self-taught, result-driven Full Stack Developer passionate about turning complex problems into elegant, scalable, and lightning-fast solutions! ⚡
          </p>
        </SectionWrapper>

        {/* About Section */}
        <SectionWrapper id="about" className="bg-card/50 border-y border-border">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl font-semibold mb-6 flex items-center gap-2">
                <GitBranch className="text-accent" /> Engineering Philosophy
              </h2>
              <p className="text-secondary text-lg leading-relaxed mb-6">
                I am a self-taught Full Stack Developer with hands-on experience building scalable, user-centric web applications. Currently an intern at Techbeee Technologies in Dubai, I participate in end-to-end planning, API-driven development, and full-stack implementation.
              </p>
              <p className="text-secondary text-lg leading-relaxed">
                Whether it's deploying applications on <strong className="text-primary font-medium">AWS EC2</strong>, implementing clean <strong className="text-primary font-medium">MVC Architecture</strong>, managing state with <strong className="text-primary font-medium">Zustand</strong>, or integrating secure <strong className="text-primary font-medium">JWT and Razorpay checkouts</strong>, I adapt quickly to deliver efficient solutions.
              </p>
            </div>
            <div className="bg-background rounded-2xl border border-border p-8">
              <h3 className="text-xl font-semibold mb-6">Core Competencies</h3>
              <ul className="space-y-4">
                {[
                  "API-driven Development & RESTful Services",
                  "MVC Architecture & Clean Code",
                  "Secure Session Handling (JWT)",
                  "Cloud Deployment (AWS EC2, Vercel, Render)",
                  "Relational & NoSQL Databases",
                  "Scalable User-Centric UI/UX Implementation",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-accent mr-3 mt-1">▹</span>
                    <span className="text-secondary">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </SectionWrapper>

        {/* Tech Stack Section */}
        <SectionWrapper id="tech">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold mb-4">Technical Arsenal</h2>
            <p className="text-secondary max-w-2xl mx-auto">
              Technologies and tools I leverage to build scalable systems.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card rounded-xl border border-border p-6 flex flex-col items-center text-center hover:border-accent/30 transition-colors">
              <div className="p-3 bg-accent/10 rounded-lg text-accent mb-4">
                <Layout size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-6">Frontend</h3>
              <div className="flex flex-wrap justify-center gap-2">
                {techStack.frontend.map((tech) => (
                  <TechBadge key={tech} name={tech} />
                ))}
              </div>
            </div>
            <div className="bg-card rounded-xl border border-border p-6 flex flex-col items-center text-center hover:border-accent/30 transition-colors md:-translate-y-4">
              <div className="p-3 bg-accent/10 rounded-lg text-accent mb-4">
                <Server size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-6">Backend</h3>
              <div className="flex flex-wrap justify-center gap-2">
                {techStack.backend.map((tech) => (
                  <TechBadge key={tech} name={tech} />
                ))}
              </div>
            </div>
            <div className="bg-card rounded-xl border border-border p-6 flex flex-col items-center text-center hover:border-accent/30 transition-colors">
              <div className="p-3 bg-accent/10 rounded-lg text-accent mb-4">
                <Database size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-6">Architecture & Tools</h3>
              <div className="flex flex-wrap justify-center gap-2">
                {techStack.architecture.map((tech) => (
                  <TechBadge key={tech} name={tech} />
                ))}
              </div>
            </div>
          </div>
        </SectionWrapper>

        {/* Featured Projects Section */}
        <SectionWrapper id="projects" className="bg-card/30 border-t border-border">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-semibold mb-4">Featured Work</h2>
              <p className="text-secondary max-w-2xl">
                Recent projects highlighting architectural complexity and backend strength.
              </p>
            </div>
            <Button asChild variant="ghost" className="hidden sm:inline-flex group">
              <Link href="/projects">
                View All Projects
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
              </Link>
            </Button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Button asChild variant="outline" className="w-full">
              <Link href="/projects">View All Projects</Link>
            </Button>
          </div>
        </SectionWrapper>

        {/* Engineering Principles Section */}
        <SectionWrapper id="principles">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold mb-4">Engineering Principles</h2>
            <p className="text-secondary max-w-2xl mx-auto">
              The core tenets that guide my software development process.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {principles.map((principle, index) => (
              <div key={index} className="bg-card rounded-xl shadow-sm border border-border p-6 hover:shadow-md transition-shadow">
                <div className="mb-4 bg-background w-12 h-12 rounded-lg flex items-center justify-center border border-border">
                  {principle.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{principle.title}</h3>
                <p className="text-secondary leading-relaxed text-sm">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </SectionWrapper>
      </main>

      <Footer />
    </div>
  );
}
