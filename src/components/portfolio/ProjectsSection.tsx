import { Button } from "@/components/ui/button";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
const projects = [
  {
    title: "Snapgram",
    src: "/public/streamline.jpg",
    description:
      "A modern social media app with secure authentication, infinite scroll, debounced search, and powerful state management. Users can create, edit, like, and save posts with seamless navigation.",
    techStack: ["React", "TypeScript", "Appwrite", "Shadcn/UI", "Tailwind CSS", "TanStack Query"],
    github: "https://github.com/Nour-elabed/snapgram",
    period: "Aug 2025 – Sept 2025",
  },
  {
    title: "Streamline",
    src: "/public/snapgram.jpg",

    description:
      "A modern React app for product teams to plan, execute, and collaborate efficiently. Features interactive carousels, pricing toggles, FAQs, and customer stories powered by a mock API.",
    techStack: ["React", "JavaScript", "Tailwind CSS", "REST API"],
    github: "https://github.com/Nour-elabed/streamline",
    period: "July 2025 – Aug 2025",
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 md:py-32 bg-card/50">
      <div className="container">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-medium text-primary uppercase tracking-wider mb-3">
            Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-semibold text-foreground mb-4">
            Featured Projects
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A selection of projects showcasing my expertise in React.js, component architecture,
            and modern frontend development practices.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group relative bg-background rounded-2xl border border-border/50 overflow-hidden shadow-card hover:shadow-hover transition-all duration-base"
            >
              {/* Project image placeholder */}
              <div className="aspect-video  relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl font-heading font-bold text-primary/20">
                 <img className="rounded-md" src={project.src} alt="project"/>
                  </div>
                </div>
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-primary/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-base">
                  <Button variant="secondary" size="lg" asChild>
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      View Project <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-heading font-semibold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <span className="text-xs text-muted-foreground whitespace-nowrap ml-4">
                    {project.period}
                  </span>
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-3">
                  <Button variant="outline" size="sm" asChild>
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4 mr-2" />
                      Source Code
                    </a>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* More projects CTA */}
        <div className="text-center mt-12">
          <Button variant="hero-outline" size="lg" asChild>
            <a href="https://github.com/Nour-elabed" target="_blank" rel="noopener noreferrer">
              View All Projects on GitHub
              <ExternalLink className="h-4 w-4 ml-2" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}