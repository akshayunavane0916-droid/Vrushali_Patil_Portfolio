import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  GitBranch,
  ExternalLink,
  ImageOff,
} from "lucide-react";

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    // Prevent background scrolling while modal is open
    document.body.style.overflow = "hidden";

    // Focus close button
    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-background/80 p-4 backdrop-blur-sm sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} details`}
        >
          <motion.div
            className="surface-panel my-auto w-full max-w-3xl rounded-2xl p-6 sm:p-8"
            initial={{
              opacity: 0,
              y: 24,
              scale: 0.98,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 16,
              scale: 0.98,
            }}
            transition={{
              duration: 0.25,
            }}
            onClick={(event) => event.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">
                  Project {project.number}
                </p>

                <h3 className="mt-2 font-display text-2xl font-semibold">
                  {project.name}
                </h3>

                <p className="mt-1 text-sm text-muted-foreground">
                  {project.tagline}
                </p>
              </div>

              {/* Close Button */}
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="grid size-9 shrink-0 place-items-center rounded-md border border-border bg-surface text-muted-foreground transition-colors hover:text-foreground"
              >
                <X
                  className="size-4"
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Content */}
            <div className="mt-6 space-y-6 text-sm leading-relaxed text-muted-foreground">

              {/* Overview */}
              <Block title="Overview">
                {project.overview}
              </Block>

              {/* Problem */}
              <Block title="Problem">
                {project.problem}
              </Block>

              {/* Solution */}
              <Block title="Solution">
                {project.solution}
              </Block>

              {/* Technologies */}
              <div>
                <Heading>
                  Technologies
                </Heading>

                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <li
                      key={technology}
                      className="rounded-md border border-border bg-secondary px-2.5 py-1 font-mono text-[11px] text-secondary-foreground"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Features + Responsibilities */}
              <div className="grid gap-6 sm:grid-cols-2">

                {/* Features */}
                <div>
                  <Heading>
                    Features
                  </Heading>

                  <ul className="mt-3 space-y-1.5">
                    {project.features.map((feature) => (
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

                {/* Responsibilities */}
                <div>
                  <Heading>
                    Responsibilities
                  </Heading>

                  <ul className="mt-3 space-y-1.5">
                    {project.responsibilities.map(
                      (responsibility) => (
                        <li
                          key={responsibility}
                          className="flex gap-2"
                        >
                          <span
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />

                          <span>{responsibility}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>

              {/* Screenshots */}
              <div>
                <Heading>
                  Screenshots
                </Heading>

                {project.screenshots?.length > 0 ? (
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {project.screenshots.map((src) => (
                      <img
                        key={src}
                        src={src}
                        alt={`${project.name} screenshot`}
                        loading="lazy"
                        className="w-full rounded-lg border border-border"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="mt-3 flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-surface/60 px-6 py-10 text-center">
                    <ImageOff
                      className="size-5 text-muted-foreground"
                      aria-hidden="true"
                    />

                    <p className="text-sm">
                      Project screenshots coming soon
                    </p>

                    <p className="font-mono text-xs">
                      [ADD PROJECT SCREENSHOT]
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="mt-8 flex flex-wrap gap-2">

              {/* GitHub */}
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm text-foreground transition-colors hover:bg-surface-elevated"
                >
                  <GitBranch
                    className="size-4"
                    aria-hidden="true"
                  />

                  GitHub
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-md border border-dashed border-border px-4 py-2 font-mono text-xs text-muted-foreground">
                  <GitBranch
                    className="size-4"
                    aria-hidden="true"
                  />

                  GitHub [ADD LINK]
                </span>
              )}

              {/* Live Demo */}
              {project.liveDemo ? (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm text-foreground transition-colors hover:bg-surface-elevated"
                >
                  <ExternalLink
                    className="size-4"
                    aria-hidden="true"
                  />

                  Live Demo
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-md border border-dashed border-border px-4 py-2 font-mono text-xs text-muted-foreground">
                  <ExternalLink
                    className="size-4"
                    aria-hidden="true"
                  />

                  Live Demo [ADD LINK]
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* =========================
   Section Heading
========================= */

function Heading({ children }) {
  return (
    <h4 className="font-display text-xs font-semibold tracking-[0.14em] text-primary uppercase">
      {children}
    </h4>
  );
}

/* =========================
   Content Block
========================= */

function Block({ title, children }) {
  return (
    <div>
      <Heading>
        {title}
      </Heading>

      <p className="mt-2">
        {children}
      </p>
    </div>
  );
}