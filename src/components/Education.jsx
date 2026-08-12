import { education } from "../data/experience";
import Section from "./Section";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education"
      title="Academic background"
    >
      <ol className="relative space-y-6 border-l border-border pl-6 sm:pl-8">
        {education.map((item, index) => (
          <Reveal
            key={item.degree}
            delay={index * 0.08}
          >
            <li className="relative">
              {/* Timeline Dot */}
              <span
                className="absolute top-6 -left-[1.9rem] size-3 rounded-full border border-primary bg-background sm:-left-[2.4rem]"
                aria-hidden="true"
              />

              {/* Education Card */}
              <article className="surface-panel rounded-xl p-5 sm:p-6">
                <p className="font-mono text-xs text-primary">
                  {item.period}
                </p>

                <h3 className="mt-2 font-display text-lg font-semibold text-foreground">
                  {item.degree}
                </h3>

                <p className="mt-1 text-sm text-muted-foreground">
                  {item.institution}
                </p>

                <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                  {item.location}
                </p>
              </article>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}