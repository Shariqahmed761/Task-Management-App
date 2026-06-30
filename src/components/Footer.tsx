import { Github, Twitter, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer
      id="about"
      className="mt-16 sm:mt-24 border-t border-border/60 bg-background/40 backdrop-blur-xl"
    >
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 grid gap-8 sm:gap-10 grid-cols-1 sm:grid-cols-3">
        <div>
          <h3 className="text-base font-bold"> Task Management</h3>
          <p className="mt-2 text-sm text-muted-foreground max-w-xs">
            A delightful 3D task manager with reminders, built to keep you on
            track.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Product</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <a href="#features" className="hover:text-foreground">
                Features
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-foreground">
                Changelog
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-foreground">
                Roadmap
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Connect</h4>
          <div className="mt-3 flex gap-3">
            <a
              href="https://github.com/Shariqahmed761/Task-Management-App"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-surface border border-border card-3d card-3d-hover"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://twitter.com/Shariqahmed761"
              aria-label="Twitter"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-surface border border-border card-3d card-3d-hover"
            >
              <Twitter className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <div
        className="border-t border-border/60"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 flex flex-col md:flex-row items-center justify-center md:justify-between gap-2 text-xs text-muted-foreground text-center">
          <p>© {new Date().getFullYear()} All rights reserved.</p>
          <p className="flex items-center gap-1">Made by Shariq Ahmed.</p>
        </div>
      </div>
    </footer>
  );
}
