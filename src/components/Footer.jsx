import { GitBranch, Link, Mail } from "lucide-react";
import { profile } from "../data/experience";

export default function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        {/* Profile Info */}
        <div>
          <p className="font-display font-semibold text-foreground">
            {profile.name}
          </p>

          <p className="mt-1 text-sm text-muted-foreground">
            {profile.title}
          </p>
        </div>

        {/* Social Links */}
        <div className="flex flex-wrap items-center gap-2">
          {/* GitHub */}
          {profile.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub profile"
              className="grid size-10 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <GitBranch
                className="size-4"
                aria-hidden="true"
              />
            </a>
          )}

          {/* LinkedIn */}
          {profile.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn profile"
              className="grid size-10 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <Link
                className="size-4"
                aria-hidden="true"
              />
            </a>
          )}

          {/* Email */}
          <a
            href={`mailto:${profile.email}`}
            aria-label="Send an email"
            className="grid size-10 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            <Mail
              className="size-4"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="mx-auto mt-8 flex max-w-6xl flex-col gap-1 px-4 font-mono text-xs text-muted-foreground sm:flex-row sm:justify-between sm:px-6">
        <p>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>

        <p>
          Built with React + Tailwind CSS
        </p>
      </div>
    </footer>
  );
}