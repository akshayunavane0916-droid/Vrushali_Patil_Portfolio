import {
  GitBranch,
  ExternalLink,
  ArrowUpRight,
} from "lucide-react";

export default function ProjectCard({ project, onOpen }) {
  return (
    <article className="surface-panel group flex h-full flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40">
      
      {/* Project Number */}
      <div className="flex items-start justify-between gap-4">
        <span className="font-mono text-xs text-primary">
          {project.number}
        </span>

        <ArrowUpRight
          className="size-4 text-muted-foreground transition-colors group-hover:text-primary"
          aria-hidden="true"
        />
      </div>

      {/* Project Name */}
      <h3 className="mt-4 font-display text-xl font-semibold text-foreground">
        {project.name}
      </h3>

      {/* Tagline */}
      <p className="mt-1 font-mono text-xs text-muted-foreground">
        {project.tagline}
      </p>

      {/* Description */}
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
        {project.description}
      </p>

      {/* Technologies */}
      <ul className="mt-5 flex flex-wrap gap-2">
        {project.technologies.map((technology) => (
          <li
            key={technology}
            className="rounded-md border border-border bg-secondary px-2.5 py-1 font-mono text-[11px] text-secondary-foreground"
          >
            {technology}
          </li>
        ))}
      </ul>

      {/* Key Features */}
      <div className="mt-5">
        <h4 className="font-display text-xs font-semibold tracking-wide text-foreground">
          Key features
        </h4>

        <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
          {project.features.slice(0, 4).map((feature) => (
            <li
              key={feature}
              className="flex gap-2"
            >
              <span
                className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                aria-hidden="true"
              />

              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Action Buttons */}
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">

        {/* View Project */}
        <button
          type="button"
          onClick={onOpen}
          className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          View Project
        </button>

        {/* GitHub */}
        {project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
          >
            <GitBranch
              className="size-4"
              aria-hidden="true"
            />

            GitHub
          </a>
        ) : (
          <span className="inline-flex items-center gap-2 rounded-md border border-dashed border-border px-3 py-2 font-mono text-xs text-muted-foreground">
            <GitBranch
              className="size-4"
              aria-hidden="true"
            />

            GitHub
          </span>
        )}

        {/* Live Demo */}
        {project.liveDemo && (
          <a
            href={project.liveDemo}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
          >
            <ExternalLink
              className="size-4"
              aria-hidden="true"
            />

            Live Demo
          </a>
        )}
      </div>
    </article>
  );
}