import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    title: "Full Stack Developer",
    company: "Lumen Digital Enterprises",
    location: "Remote, USA",
    period: "Jan 2024 – Present",
    type: "Full-time",
    highlights: [
      "Developed and maintained frontend components using React.js, focusing on performance, reusability, and seamless user experience",
      "Integrated RESTful APIs to fetch, display, and manage dynamic data across distributed systems",
      "Collaborated remotely with engineers and designers using GitLab for version control, pull requests, code reviews, and CI/CD workflows",
      "Built responsive, accessible UIs using JavaScript (ES6+), HTML5, CSS3, and Tailwind CSS",
    ],
  },
  {
    title: "Frontend Developer Intern",
    company: "Lumen Digital Enterprises",
    location: "Remote, USA",
    period: "June 2023 – Nov 2023",
    type: "Internship",
    highlights: [
      "Deployed and managed frontend applications with exposure to cloud platforms and serverless deployment (Vercel)",
      "Followed best practices for clean code, component architecture, and scalability in a fast-paced startup environment",
    ],
  },
];

const education = {
  institution: "Polytech Tunisia",
  degree: "Software Engineering in Computer Science",
  period: "Sept 2022 – Present",
  description: "5-year program in computer science and software architecture",
};

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 md:py-32 bg-card/50">
      <div className="container">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-medium text-primary uppercase tracking-wider mb-3">
            Journey
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-semibold text-foreground mb-4">
            Experience & Education
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My professional path in frontend development and continuous learning
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Experience Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2 hidden md:block" />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div
                  key={exp.title + exp.period}
                  className={`relative md:flex ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 md:left-1/2 top-0 w-4 h-4 bg-primary rounded-full border-4 border-background -translate-x-1/2 hidden md:block" />

                  {/* Card */}
                  <div className={`md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                    <div className="p-6 bg-background rounded-xl border border-border/50 shadow-card hover:shadow-hover transition-shadow">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                        <span className="px-2 py-1 bg-secondary rounded-md font-medium">
                          {exp.type}
                        </span>
                      </div>

                      <h3 className="text-lg font-heading font-semibold text-foreground mb-1">
                        {exp.title}
                      </h3>

                      <p className="text-primary font-medium mb-3">{exp.company}</p>

                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {exp.period}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {exp.location}
                        </span>
                      </div>

                      <ul className="space-y-2">
                        {exp.highlights.map((highlight, i) => (
                          <li
                            key={i}
                            className="text-sm text-muted-foreground flex items-start gap-2"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="mt-16 p-8 bg-background rounded-2xl border border-border/50 shadow-card">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                <Briefcase className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-heading font-semibold text-foreground mb-1">
                  {education.degree}
                </h3>
                <p className="text-primary font-medium mb-2">{education.institution}</p>
                <p className="text-sm text-muted-foreground mb-2">
                  <Calendar className="inline h-4 w-4 mr-1" />
                  {education.period}
                </p>
                <p className="text-sm text-muted-foreground">{education.description}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}