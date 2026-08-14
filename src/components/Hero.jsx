import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  GitBranch,
  Link,
  Mail,
  Download,
} from "lucide-react";

import { profile } from "../data/experience";
import NeuralVisual from "./NeuralVisual";
import profileImage from "../assets/profile.jpeg";

const focus = [
  "Python",
  "Machine Learning",
  "Generative AI",
  "Computer Vision",
  "NLP",
  "Data Analysis",
];

export default function Hero() {
  const reduced = useReducedMotion();

  const rise = (delay) =>
    reduced
      ? {}
      : {
          initial: {
            opacity: 0,
            y: 20,
          },
          animate: {
            opacity: 1,
            y: 0,
          },
          transition: {
            duration: 0.6,
            delay,
            ease: [0.22, 1, 0.36, 1],
          },
        };

  return (
    <section
      id="home"
      className="hero-glow relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 "
    >
      {/* Background Neural Visual */}
      <div className="pointer-events-none absolute inset-0 z-0 ">
        <NeuralVisual full />
      </div>

      <div
        className="
          relative z-10 mx-auto -mt-6 grid max-w-6xl
          items-center
          gap-12
          px-4
          sm:px-6
          lg:grid-cols-[1.15fr_0.85fr]
          lg:gap-16  
        "
      >
        {/* =====================================================
            LEFT CONTENT
        ====================================================== */}
        <div className="min-w-0">
          {/* Eyebrow */}
          <motion.p {...rise(0)} className="eyebrow">
            AI / ML Engineer | Python Developer | Generative AI | Agentic AI
          </motion.p>

          {/* Heading */}
          <motion.h1
            {...rise(0.06)}
            className="
              mt-4
              text-4xl
              font-semibold
              leading-[1.05]
              sm:text-5xl
              lg:text-6xl
            "
          >
            {profile.name}

            <span className="mt-2 block text-gradient">
              {profile.title}
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            {...rise(0.12)}
            className="
              mt-6
              max-w-xl
              text-base
              leading-relaxed
              text-muted-foreground
              sm:text-lg
            "
          >
            I build practical AI and machine learning projects with{" "}
            <span className="text-foreground">Python</span>, spanning{" "}
            <span className="text-foreground">Machine Learning</span>,{" "}
            <span className="text-foreground">Generative AI</span>,{" "}
            <span className="text-foreground">Computer Vision</span>,{" "}
            <span className="text-foreground">NLP</span> and{" "}
            <span className="text-foreground">Data Analysis</span>. Currently
            looking for an entry-level AI/ML engineering role where I can keep
            building and learning.
          </motion.p>

          {/* Skills */}
          <motion.ul
            {...rise(0.18)}
            className="mt-6 flex flex-wrap gap-2"
          >
            {focus.map((item) => (
              <li
                key={item}
                className="
                  rounded-full
                  border
                  border-border
                  bg-surface/70
                  px-3
                  py-1
                  font-mono
                  text-xs
                  text-muted-foreground
                  transition-colors
                  hover:border-primary/40
                  hover:text-primary
                "
              >
                {item}
              </li>
            ))}
          </motion.ul>

          {/* CTA Buttons */}
          <motion.div
            {...rise(0.24)}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="
                glow-ring
                inline-flex
                items-center
                gap-2
                rounded-md
                bg-primary
                px-5
                py-3
                text-sm
                font-semibold
                text-primary-foreground
                transition-transform
                hover:-translate-y-0.5
              "
            >
              View My Projects

              <ArrowRight className="size-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="
                inline-flex
                items-center
                gap-2
                rounded-md
                border
                border-border
                bg-surface
                px-5
                py-3
                text-sm
                font-semibold
                text-foreground
                transition-colors
                hover:bg-surface-elevated
              "
            >
              Contact Me
            </a>

            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                download
                className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-md
                  px-3
                  py-3
                  text-sm
                  font-medium
                  text-muted-foreground
                  transition-colors
                  hover:text-primary
                "
              >
                <Download className="size-4" aria-hidden="true" />
                Download Resume
              </a>
            )}
          </motion.div>

          {/* Social Links */}
          <motion.div
            {...rise(0.3)}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            {profile.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub profile"
                className="
                  grid
                  size-10
                  place-items-center
                  rounded-md
                  border
                  border-border
                  bg-surface
                  text-muted-foreground
                  transition-colors
                  hover:border-primary/40
                  hover:text-primary
                "
              >
                <GitBranch className="size-4" aria-hidden="true" />
              </a>
            )}

            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn profile"
                className="
                  grid
                  size-10
                  place-items-center
                  rounded-md
                  border
                  border-border
                  bg-surface
                  text-muted-foreground
                  transition-colors
                  hover:border-primary/40
                  hover:text-primary
                "
              >
                <Link className="size-4" aria-hidden="true" />
              </a>
            )}

            <a
              href={`mailto:${profile.email}`}
              aria-label="Send an email"
              className="
                inline-flex
                items-center
                gap-2
                rounded-md
                border
                border-border
                bg-surface
                px-3
                py-2.5
                text-muted-foreground
                transition-colors
                hover:border-primary/40
                hover:text-primary
              "
            >
              <Mail className="size-4 shrink-0" aria-hidden="true" />

              <span className="break-all font-mono text-xs">
                {profile.email}
              </span>
            </a>
          </motion.div>
        </div>

        {/* =====================================================
            RIGHT CONTENT - PROFILE IMAGE
        ====================================================== */}
        <motion.div
          {...rise(0.18)}
          className="
            relative
            flex
            min-h-[420px]
            items-center
            justify-center
            lg:min-h-[560px]
          "
        >
          {/* Outer glow */}
          <div
            className="
              absolute
              h-[75%]
              w-[75%]
              rounded-full
              bg-primary/20
              blur-3xl
            "
          />

          {/* Image wrapper */}
          <div className="relative w-full max-w-[390px]">
            {/* Decorative outer frame */}
            <div
              className="
                absolute
                -inset-3
                rounded-[2rem]
                border
                border-primary/10
                bg-primary/5
                blur-[1px]
              "
            />

            {/* Image glow */}
            <div
              className="
                absolute
                -inset-6
                rounded-[2.5rem]
                bg-gradient-to-b
                from-primary/20
                via-primary/10
                to-transparent
                blur-2xl
              "
            />

            {/* Main image container */}
            <div
              className="
                relative
                overflow-hidden
                rounded-[1.5rem]
                border
                border-border/60
                bg-surface
                shadow-2xl
              "
            >
              <img
                src={profileImage}
                alt="Vrushali Patil"
                className="
                  block
                  h-[460px]
                  w-full
                  object-cover
                  object-center
                  sm:h-[500px]
                  lg:h-[540px]
                "
              />

              {/* Image overlay */}
              <div
                className="
                  pointer-events-none
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-background/20
                  via-transparent
                  to-primary/5
                "
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
