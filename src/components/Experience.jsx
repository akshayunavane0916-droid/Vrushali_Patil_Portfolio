import { MapPin, CalendarDays } from "lucide-react";
import { experience } from "../data/experience";
import Section from "./Section";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Training"
      title="Training & Practical Experience"
      description="Hands-on AI/ML training focused on the full workflow: data preparation, modelling and evaluation."
    >
      <div className="space-y-6">
        {experience.map((item) => (
          <Reveal
            key={`${item.role}-${item.company}`}
          >
            <article className="surface-panel rounded-2xl p-6 sm:p-8">
              {/* Header */}
              <div className="flex flex-wrap items-start justify-between gap-4">
                {/* Role & Company */}
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {item.role}
                  </h3>

                  <p className="mt-1 text-sm text-primary">
                    {item.company}
                  </p>
                </div>

                {/* Period & Location */}
                <div className="space-y-1 font-mono text-xs text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <CalendarDays
                      className="size-3.5"
                      aria-hidden="true"
                    />
                    {item.period}
                  </p>

                  <p className="flex items-center gap-2">
                    <MapPin
                      className="size-3.5"
                      aria-hidden="true"
                    />
                    {item.location}
                  </p>
                </div>
              </div>

              {/* Responsibilities */}
              <ul className="mt-6 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
                {item.responsibilities.map((responsibility) => (
                  <li
                    key={responsibility}
                    className="flex gap-2"
                  >
                    <span
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                      aria-hidden="true"
                    />

                    <span>
                      {responsibility}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}