import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Button } from "@/components/ui/Button";
import { Download, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
    title: "Resume | Muhammed Ajmal K K",
    description: "View and download my full stack engineering resume.",
};

export default function ResumePage() {
    const experiences = [
        {
            company: "Techbeee Technologies, Dubai",
            role: "Full Stack Developer Intern",
            period: "June 2025 – Present",
            achievements: [
                "Participated in end-to-end project planning and requirement analysis for a full-scale e-commerce platform.",
                "Designed user-centric UI/UX workflows in Figma, ensuring intuitive navigation and consistent design patterns.",
                "Developed full-stack features including user authentication, user management, offer management, and review/rating modules.",
                "Built responsive and scalable frontend components using Next.js and Tailwind CSS.",
                "Implemented RESTful APIs and backend logic using Express.js and MongoDB, improving data flow and system efficiency.",
                "Integrated secure session handling, form validations, and role-based access control across the platform.",
                "Deployed the application on AWS EC2, configuring servers and managing environment setups for development and testing.",
                "Collaborated with team members to streamline workflows, resolve technical issues, and ensure timely delivery of features."
            ]
        }
    ];

    const education = [
        {
            degree: "BA Travel and Tourism Management",
            institution: "Pazhassiraja College Pulpally, Wayanad",
            period: "2019 - 2022",
        },
        {
            degree: "Higher Secondary Education",
            institution: "GHSS Valat, Wayanad",
            period: "2016 - 2018",
        }
    ];

    const skills = [
        { category: "Programming Languages", items: "JavaScript (ES6+), TypeScript, HTML5, CSS3" },
        { category: "Frontend Technologies", items: "React.js, Next.js, Tailwind CSS, Zustand" },
        { category: "Backend Frameworks", items: "Node.js, Express.js" },
        { category: "Database Management", items: "MongoDB, PostgreSQL" },
        { category: "Cloud & Deployment", items: "AWS EC2, Nginx, Vercel, Render" },
        { category: "Development Tools", items: "Git, GitHub, VS Code, Postman, Figma" },
        { category: "Integrations & Libraries", items: "JWT, Multer, Razorpay, Nodemailer, Cloudinary" },
    ];

    const additionalSkills = [
        { category: "Soft Skills", items: "Time Management, Problem Solving, Communication, Leadership, Self Learning, Team Work, Adaptability" },
        { category: "Languages Known", items: "English (Professional), Malayalam (Native), Hindi (Professional), Tamil (Professional)" },
    ];

    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />

            <main className="flex-1">
                <SectionWrapper className="pt-32 pb-24 border-b border-border">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                                Muhammed Ajmal K K's <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-blue-400">Resume</span>
                            </h1>
                            <p className="text-lg text-secondary">
                                Result-driven and self-taught Full Stack Developer.
                            </p>
                        </div>
                        {/* Note: Provide actual PDF link here */}
                        <Button asChild className="gap-2 w-full md:w-auto">
                            <a href="#" download>
                                <Download size={18} />
                                Download PDF
                            </a>
                        </Button>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-12">
                        {/* Main Content - Left Col */}
                        <div className="lg:col-span-2 space-y-12">
                            {/* Experience */}
                            <section>
                                <h2 className="text-2xl font-semibold mb-6 flex items-center border-b border-border pb-4">
                                    Professional Experience
                                </h2>
                                <div className="space-y-10">
                                    {experiences.map((exp, idx) => (
                                        <div key={idx} className="relative pl-6 before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-accent before:rounded-full before:ring-4 before:ring-card">
                                            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
                                                <h3 className="text-xl font-bold text-primary">{exp.role}</h3>
                                                <span className="text-sm text-secondary font-mono bg-card px-2 py-1 rounded border border-border mt-2 sm:mt-0 w-fit">
                                                    {exp.period}
                                                </span>
                                            </div>
                                            <h4 className="text-lg text-accent mb-4 font-medium">{exp.company}</h4>
                                            <ul className="space-y-3">
                                                {exp.achievements.map((item, i) => (
                                                    <li key={i} className="flex items-start text-secondary">
                                                        <CheckCircle2 className="text-border mr-3 mt-1 shrink-0" size={16} />
                                                        <span className="leading-relaxed text-sm md:text-base">{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Education */}
                            <section>
                                <h2 className="text-2xl font-semibold mb-6 flex items-center border-b border-border pb-4">
                                    Education
                                </h2>
                                <div className="space-y-6">
                                    {education.map((edu, idx) => (
                                        <div key={idx} className="relative pl-6 before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-border before:rounded-full">
                                            <h3 className="text-xl font-bold text-primary mb-1">{edu.degree}</h3>
                                            <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                                                <span className="text-secondary">{edu.institution}</span>
                                                <span className="text-sm text-secondary font-mono">{edu.period}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </div>

                        {/* Sidebar - Right Col */}
                        <div className="space-y-12">
                            <section className="bg-card rounded-xl border border-border p-6 sticky top-32">
                                <h2 className="text-xl font-semibold mb-6 border-b border-border pb-4">
                                    Technical Skills
                                </h2>
                                <div className="space-y-6">
                                    {skills.map((skillGroup, idx) => (
                                        <div key={idx}>
                                            <h3 className="text-sm font-semibold text-primary mb-2 uppercase tracking-wider">
                                                {skillGroup.category}
                                            </h3>
                                            <p className="text-secondary text-sm leading-relaxed">
                                                {skillGroup.items}
                                            </p>
                                        </div>
                                    ))}

                                    <hr className="border-border my-6" />

                                    {additionalSkills.map((skillGroup, idx) => (
                                        <div key={idx}>
                                            <h3 className="text-sm font-semibold text-primary mb-2 uppercase tracking-wider mt-4">
                                                {skillGroup.category}
                                            </h3>
                                            <p className="text-secondary text-sm leading-relaxed">
                                                {skillGroup.items}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </div>
                    </div>
                </SectionWrapper>
            </main>

            <Footer />
        </div>
    );
}
