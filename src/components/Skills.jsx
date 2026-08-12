import { skillGroups } from "../data/skills";

import Section from "./Section";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Technical toolkit"
      description="Languages, libraries and concepts I work with across data, machine learning and Generative AI."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => (
          <Reveal
            key={group.category}
            delay={(index % 3) * 0.06}
          >
            <article className="surface-panel group h-full rounded-xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40">
              
              {/* Category */}
              <h3 className="font-display text-sm font-semibold tracking-wide text-foreground">
                {group.category}
              </h3>

              {/* Gradient Divider */}
              <span
                className="divider-line mt-3 block h-px w-full opacity-40 transition-opacity group-hover:opacity-100"
                aria-hidden="true"
              />

              {/* Skills */}
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md bg-secondary px-2.5 py-1 font-mono text-xs text-secondary-foreground"
                  >
                    {item}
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