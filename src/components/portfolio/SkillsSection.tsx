const skillCategories = [
  {
    title: "Frontend Development",
    skills: [
      { name: "React.js", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "JavaScript (ES6+)", level: 90 },
      { name: "HTML5 & CSS3", level: 95 },
      { name: "Tailwind CSS", level: 90 },
    ],
  },
  {
    title: "Tools & Practices",
    skills: [
      { name: "Git & GitHub", level: 85 },
      { name: "RESTful APIs", level: 85 },
      { name: "React Query", level: 80 },
      { name: "Vercel", level: 80 },
      { name: "MongoDB", level: 70 },
    ],
  },
];

const coreConcepts = [
  "Component-Based Architecture",
  "Responsive Design",
  "UI/UX Optimization",
  "Clean Code Practices",
  "Remote Collaboration",
  "CI/CD Workflows",
  "Performance Optimization",
  "Accessibility (a11y)",
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 md:py-32 bg-background">
      <div className="container">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-medium text-primary uppercase tracking-wider mb-3">
            Expertise
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-semibold text-foreground mb-4">
            Skills & Technologies
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, scalable web applications
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Skills with progress */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            {skillCategories.map((category) => (
              <div key={category.title}>
                <h3 className="text-lg font-heading font-semibold text-foreground mb-6">
                  {category.title}
                </h3>
                <div className="space-y-5">
                  {category.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-foreground">
                          {skill.name}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all duration-slow"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Core concepts tags */}
          <div className="text-center">
            <h3 className="text-lg font-heading font-semibold text-foreground mb-6">
              Core Concepts & Practices
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {coreConcepts.map((concept) => (
                <span
                  key={concept}
                  className="px-4 py-2 bg-card border border-border/50 rounded-full text-sm font-medium text-foreground hover:bg-secondary hover:border-primary/20 transition-colors cursor-default"
                >
                  {concept}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}