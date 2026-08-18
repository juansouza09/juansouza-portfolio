import { Github, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-background px-6 pb-10 lg:px-8">
      <div className="mx-auto w-full max-w-6xl border-t border-border pt-8 text-sm text-muted-foreground">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <a
              href="#home"
              aria-label="Juan Souza — início"
              className="grid size-10 place-items-center border border-foreground font-display text-sm font-semibold text-foreground transition-colors hover:bg-foreground hover:text-background"
            >
              JS
            </a>
            <div>
              <p className="font-medium text-foreground">Juan Souza</p>
              <p className="mt-1">Software Engineer</p>
            </div>
          </div>
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <a
              href="mailto:juansouza9.dev@gmail.com"
              className="transition-colors hover:text-foreground"
            >
              juansouza9.dev@gmail.com
            </a>
            <span>São Paulo, BR</span>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/juansouza09"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="grid size-9 place-items-center border border-border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/juansouza9/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid size-9 place-items-center border border-border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
