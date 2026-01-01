import { Code2, Users, Rocket, GraduationCap } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "React Specialist",
    description: "Building scalable, component-based applications",
  },
  {
    icon: Users,
    title: "Team Player",
    description: "Experienced in remote collaboration workflows",
  },
  {
    icon: Rocket,
    title: "Startup Ready",
    description: "Passionate about fast-paced environments",
  },
  {
    icon: GraduationCap,
    title: "Continuous Learner",
    description: "Always exploring new technologies",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <span className="inline-block text-sm font-medium text-primary uppercase tracking-wider mb-3">
              About Me
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-foreground mb-6">
              Passionate About Crafting Digital Experiences
            </h2>
          </div>

          {/* Bio */}
          <div className="prose prose-lg max-w-none text-center mb-16">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a software engineering student from Tunisia and a Frontend Developer specializing in 
              <span className="text-foreground font-medium"> React.js</span>. I build responsive, 
              user-friendly web applications with clean component architecture and modern UI practices.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I enjoy working with RESTful APIs, collaborating in remote teams, and continuously 
              learning new technologies. I'm fluent in English (TOEFL: 118/120) and passionate about 
              startups, scalable products, and building impactful digital experiences in the 
              <span className="text-foreground font-medium"> FinTech</span> and 
              <span className="text-foreground font-medium"> SaaS</span> space.
            </p>
          </div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className="group p-6 rounded-xl bg-card border border-border/50 shadow-card hover:shadow-hover hover:-translate-y-1 transition-all duration-base"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mb-4 group-hover:bg-accent transition-colors">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}