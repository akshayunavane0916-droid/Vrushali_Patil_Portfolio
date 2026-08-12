import { Award } from "lucide-react";
import { certifications } from "../data/experience";
import Section from "./Section";
import Reveal from "./Reveal";

export default function Certification() {
  return (
    <Section
      id="certification"
      eyebrow="Certification"
      title="Certifications"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {certifications.map((certification, index) => (
          <Reveal
            key={certification.title}
            delay={index * 0.08}
          >
            <article className="surface-panel flex h-full items-start gap-4 rounded-xl p-5 transition-colors hover:border-primary/40">
              {/* Icon */}
              <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                <Award
                  className="size-5"
                  aria-hidden="true"
                />
              </span>

              {/* Certification Details */}
              <div>
                <h3 className="font-display text-base font-semibold text-foreground">
                  {certification.title}
                </h3>

                <p className="mt-1 text-sm text-muted-foreground">
                  {certification.issuer}, {certification.location}
                </p>

                {certification.url && (
                  <a
                    href={certification.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-2 inline-block font-mono text-xs text-primary transition-colors hover:underline"
                  >
                    View certificate
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}