import Reveal from "./Reveal";

export default function Section({
  id,
  eyebrow,
  title,
  description,
  children,
}) {
  return (
    <section
      id={id}
      className="scroll-mt-20 border-t border-border/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          {/* Eyebrow */}
          <p className="eyebrow">
            {eyebrow}
          </p>

          {/* Section Title */}
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            {title}
          </h2>

          {/* Optional Description */}
          {description && (
            <p className="mt-4 max-w-2xl text-muted-foreground">
              {description}
            </p>
          )}
        </Reveal>

        {/* Section Content */}
        <div className="mt-10">
          {children}
        </div>
      </div>
    </section>
  );
}