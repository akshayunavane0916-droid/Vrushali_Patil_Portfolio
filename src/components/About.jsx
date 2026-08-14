
import {
  GraduationCap,
  Sparkles,
  Code2,
} from "lucide-react";
import Section from "./Section";
import Reveal from "./Reveal";

const worksWith = [
  "Python",
  "Machine Learning",
  "Deep Learning",
  "Computer Vision",
  "NLP",
  "Generative AI",
  "LLMs",
  "SQL",
  "OpenCV",
  "YOLOv8",
  "LangChain",
  "Google Gemini",
];

const highlights = [
  {
    icon: GraduationCap,
    title: "Strong Foundation",
    text: "Bachelor of Computer Science graduate, currently pursuing a Master of Computer Application.",
  },
  {
    icon: Sparkles,
    title: "AI/ML Focus",
    text: "Hands-on experience building solutions across Computer Vision, Generative AI, NLP, and LLM applications.",
  },
  {
    icon: Code2,
    title: "Build & Learn",
    text: "Focused on turning AI concepts into practical, usable applications through project-based development.",
  },
];

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About Me"
      title="Building practical AI solutions from ideas to applications"
    >
      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        {/* About Content */}
        <Reveal className="space-y-5 text-muted-foreground">
          <p>
            I'm <span className="font-medium text-foreground">Vrushali Patil</span>,
            an aspiring AI/ML Engineer based in Pune with a Computer Science
            background and a strong interest in building intelligent,
            real-world applications.
          </p>

          <p>
            My hands-on work includes{" "}
            <span className="font-medium text-foreground">
              YOLOv8 & OpenCV for real-time object detection
            </span>{" "}
            and{" "}
            <span className="font-medium text-foreground">
              Google Gemini & LangChain for Generative AI applications
            </span>
            . I enjoy working with data, models, APIs, and turning AI
            capabilities into usable products.
          </p>

          <p>
            I'm seeking an{" "}
            <span className="font-medium text-foreground">
              entry-level AI/ML or Generative AI opportunity
            </span>{" "}
            where I can contribute, learn from experienced teams, and grow as
            an AI engineer.
          </p>

          {/* Technologies */}
          <div className="pt-2">
            <h3 className="font-display text-sm font-semibold tracking-wide text-foreground">
              Core Technologies
            </h3>

            <ul className="mt-3 flex flex-wrap gap-2">
              {worksWith.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Highlights */}
        <div className="space-y-4">
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon;

            return (
              <Reveal
                key={highlight.title}
                delay={index * 0.08}
              >
                <article className="surface-panel rounded-xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30">
                  <div className="flex items-start gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                      <Icon
                        className="size-5"
                        aria-hidden="true"
                      />
                    </span>

                    <div>
                      <h3 className="font-display text-base font-semibold text-foreground">
                        {highlight.title}
                      </h3>

                      <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                        {highlight.text}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
