import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center gradient-hero overflow-hidden">
      {/* Subtle decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-32 w-96 h-96 bg-accent/30 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-32 w-80 h-80 bg-secondary/40 rounded-full blur-3xl" />
      </div>

      <div className="container relative z-10 pt-20 pb-24">
        <div className="max-w-3xl mx-auto text-center">
          {/* Status badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/80 text-sm text-muted-foreground mb-8 animate-fade-up">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Open to opportunities
          </div>

          {/* Main heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-semibold text-foreground leading-tight mb-6 animate-fade-up [animation-delay:100ms]">
            Hi, I'm{" "}
            <span className="text-primary relative">
              Nour Elabed
              <svg
                className="absolute -bottom-2 left-0 w-full h-3 text-accent"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 9 Q50 0 100 6 T200 9"
                  stroke="currentColor"
                  strokeWidth="3"
                  fill="none"
                />
              </svg>
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground font-body mb-4 animate-fade-up [animation-delay:200ms]">
            Frontend Developer
          </p>

          <p className="text-lg text-muted-foreground font-body max-w-2xl mx-auto mb-10 animate-fade-up [animation-delay:300ms]">
            Specializing in React.js, crafting responsive and user-friendly web applications
            with clean component architecture and modern UI practices.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 animate-fade-up [animation-delay:400ms]">
            <Button variant="hero" size="xl" asChild>
              <a href="#projects">View My Work</a>
            </Button>
            <Button variant="hero-outline" size="xl" asChild>
              <a href="#contact">Let's Connect</a>
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-3 mb-16 animate-fade-up [animation-delay:500ms]">
            <Button variant="social" size="icon-lg" asChild>
              <a
                href="https://github.com/Nour-elabed"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
              >
                <Github className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="social" size="icon-lg" asChild>
              <a
                href="https://linkedin.com/in/Nour-Elabed"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="social" size="icon-lg" asChild>
              <a href="mailto:elabed.nour@gmail.com" aria-label="Send Email">
                <Mail className="h-5 w-5" />
              </a>
            </Button>
          </div>

          {/* Scroll indicator */}
          <div className="animate-fade-up [animation-delay:600ms]">
            <a
              href="#about"
              className="inline-flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <span className="text-sm font-medium">Scroll to explore</span>
              <ArrowDown className="h-5 w-5 animate-bounce" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}