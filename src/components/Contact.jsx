import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  GitBranch,
  Link,
} from "lucide-react";

import { profile } from "../data/experience";
import Section from "./Section";
import Reveal from "./Reveal";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio enquiry from ${name || "a visitor"}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const details = [
    {
      icon: Mail,
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      icon: Phone,
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phone.replace(/[^+\d]/g, "")}`,
    },
    {
      icon: MapPin,
      label: "Location",
      value: profile.location,
      href: null,
    },
  ];

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's talk"
      description="Open to entry-level AI/ML engineering roles, internships and collaborations."
    >
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">

        {/* Contact Details */}
        <Reveal>
          <div className="surface-panel h-full rounded-2xl p-6 sm:p-8">
            <ul className="space-y-5">
              {details.map((detail) => {
                const Icon = detail.icon;

                return (
                  <li
                    key={detail.label}
                    className="flex items-start gap-4"
                  >
                    {/* Icon */}
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                      <Icon
                        className="size-4"
                        aria-hidden="true"
                      />
                    </span>

                    {/* Details */}
                    <div className="min-w-0">
                      <p className="font-mono text-xs text-muted-foreground">
                        {detail.label}
                      </p>

                      {detail.href ? (
                        <a
                          href={detail.href}
                          className="break-all text-sm text-foreground transition-colors hover:text-primary"
                        >
                          {detail.value}
                        </a>
                      ) : (
                        <p className="text-sm text-foreground">
                          {detail.value}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>

            {/* Social Links */}
            {(profile.github || profile.linkedin) && (
              <div className="mt-8 flex gap-2">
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
              </div>
            )}
          </div>
        </Reveal>

        {/* Contact Form */}
        <Reveal delay={0.08}>
          <form
            onSubmit={handleSubmit}
            className="surface-panel rounded-2xl p-6 sm:p-8"
          >
            {/* Name + Email */}
            <div className="grid gap-4 sm:grid-cols-2">

              <Field
                label="Name"
                htmlFor="name"
              >
                <input
                  id="name"
                  name="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary"
                  placeholder="Your name"
                />
              </Field>

              <Field
                label="Email"
                htmlFor="email"
              >
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary"
                  placeholder="you@example.com"
                />
              </Field>

            </div>

            {/* Message */}
            <div className="mt-4">
              <Field
                label="Message"
                htmlFor="message"
              >
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full resize-y rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary"
                  placeholder="Tell me about the role or project..."
                />
              </Field>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="glow-ring mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              <Send
                className="size-4"
                aria-hidden="true"
              />

              Send Message
            </button>

            <p className="mt-3 font-mono text-xs text-muted-foreground">
              Opens your email app with the message pre-filled.
            </p>
          </form>
        </Reveal>

      </div>
    </Section>
  );
}

/* =========================
   Form Field Component
========================= */

function Field({
  label,
  htmlFor,
  children,
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block font-mono text-xs text-muted-foreground"
      >
        {label}
      </label>

      {children}
    </div>
  );
}