"use client";

import { useState } from "react";
import Link from "next/link";
import { Moon, Sun, CheckCircle2, Menu, X } from "lucide-react";
import { useTheme } from "@/lib/theme";

export function Navbar() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/60 border-b border-border/60" style={{ paddingTop: "env(safe-area-inset-top)" }}>
      <nav className="mx-auto max-w-6xl flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        <Link href="/" className="flex items-center gap-2 group" onClick={() => setOpen(false)}>
          <span
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl btn-3d shrink-0"
            aria-hidden
          >
            <CheckCircle2 className="h-5 w-5" />
          </span>
          <span className="text-lg font-bold tracking-tight">Task Manager</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
            Tasks
          </Link>
          <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
            Features
          </a>
          <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
            About
          </a>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface border border-border card-3d card-3d-hover shrink-0"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface border border-border card-3d card-3d-hover shrink-0"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t border-border/60 bg-background/95 backdrop-blur-xl px-4 py-3">
          <div className="flex flex-col gap-1 text-sm font-medium">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-muted-foreground hover:text-foreground hover:bg-surface/60 transition-colors"
            >
              Tasks
            </Link>
            <a
              href="#features"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-muted-foreground hover:text-foreground hover:bg-surface/60 transition-colors"
            >
              Features
            </a>
            <a
              href="#about"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-muted-foreground hover:text-foreground hover:bg-surface/60 transition-colors"
            >
              About
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
