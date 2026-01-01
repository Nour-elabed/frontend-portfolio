import { Button } from "@/components/ui/button";
import { Mail, Github, Linkedin, Download, Phone, MapPin } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-background">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <span className="inline-block text-sm font-medium text-primary uppercase tracking-wider mb-3">
              Get in Touch
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-foreground mb-4">
              Let's Work Together
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              I'm actively seeking frontend development opportunities. Whether you have a project
              in mind or just want to connect, I'd love to hear from you.
            </p>
          </div>

          {/* Contact Card */}
          <div className="bg-card rounded-2xl border border-border/50 shadow-card p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Contact Info */}
              <div>
                <h3 className="text-lg font-heading font-semibold text-foreground mb-6">
                  Contact Information
                </h3>
                
                <div className="space-y-4">
                  <a
                    href="mailto:elabed.nour@gmail.com"
                    className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-accent transition-colors">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Email</p>
                      <p className="text-sm font-medium text-foreground">elabed.nour@gmail.com</p>
                    </div>
                  </a>

                  <a
                    href="tel:+21656012304"
                    className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-accent transition-colors">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Phone</p>
                      <p className="text-sm font-medium text-foreground">+216 56 012 304</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-3 text-muted-foreground">
                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Location</p>
                      <p className="text-sm font-medium text-foreground">Tunisia</p>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="mt-8">
                  <p className="text-sm text-muted-foreground mb-4">Connect with me</p>
                  <div className="flex items-center gap-3">
                    <Button variant="social" size="icon" asChild>
                      <a
                        href="https://github.com/Nour-elabed"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                      >
                        <Github className="h-5 w-5" />
                      </a>
                    </Button>
                    <Button variant="social" size="icon" asChild>
                      <a
                        href="https://linkedin.com/in/Nour Elabed"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                      >
                        <Linkedin className="h-5 w-5" />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="flex flex-col justify-center items-center md:items-start text-center md:text-left">
                <div className="p-6 bg-gradient-to-br from-secondary to-accent/30 rounded-xl mb-6 w-full">
                  <h4 className="font-heading font-semibold text-foreground mb-2">
                    Ready to collaborate?
                  </h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Download my CV for a complete overview of my skills and experience.
                  </p>
                  <Button variant="hero" className="w-full" asChild>
                    <a href="/nour-elabed-software-engineer.pdf" download>
                      <Download className="h-4 w-4 mr-2" />
                      Download CV
                    </a>
                  </Button>
                </div>

                <p className="text-sm text-muted-foreground">
                  Or send me an email directly at{" "}
                  <a
                    href="mailto:elabed.nour@gmail.com"
                    className="text-primary hover:underline font-medium"
                  >
                    elabed.nour@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}