import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { profile } from "../data/experience";

const links = [
  { label: "Home", section: "home" },
  { label: "About", section: "about" },
  { label: "Skills", section: "skills" },
  { label: "Projects", section: "projects" },
  { label: "Experience", section: "experience" },
  { label: "Education", section: "education" },
  { label: "Contact", section: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handleNavigation = (section) => {
    const element = document.getElementById(section);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-border bg-background/75 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"
      >
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNavigation("home")}
          className="group flex items-center gap-2 font-display font-semibold"
        >
          <span className="grid size-8 place-items-center rounded-md border border-border bg-surface font-mono text-xs text-primary transition-colors duration-300 group-hover:border-primary/50">
            VP
          </span>

          <span className="hidden text-sm tracking-tight text-foreground sm:inline">
            {profile.name}
          </span>
        </button>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <li key={link.section}>
              <button
                type="button"
                onClick={() => handleNavigation(link.section)}
                className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Right Side */}
        <div className="flex items-center gap-2">
          {/* Resume */}
          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              download
              className="hidden items-center gap-2 rounded-md border border-primary/40 bg-primary/10 px-3 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/20 sm:inline-flex"
            >
              <Download
                className="size-4"
                aria-hidden="true"
              />

              Resume
            </a>
          )}

          {/* Mobile Menu */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="grid size-10 place-items-center rounded-md border border-border bg-surface text-foreground transition-colors hover:bg-secondary lg:hidden"
          >
            {open ? (
              <X
                className="size-5"
                aria-hidden="true"
              />
            ) : (
              <Menu
                className="size-5"
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {open && (
        <div className="border-t border-border bg-background/95 backdrop-blur-xl lg:hidden">
          <ul className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
            {links.map((link) => (
              <li key={link.section}>
                <button
                  type="button"
                  onClick={() => handleNavigation(link.section)}
                  className="block w-full rounded-md px-3 py-3 text-left text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {link.label}
                </button>
              </li>
            ))}

            {/* Mobile Resume */}
            {profile.resumeUrl && (
              <li>
                <a
                  href={profile.resumeUrl}
                  download
                  onClick={() => setOpen(false)}
                  className="mt-1 flex items-center gap-2 rounded-md px-3 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
                >
                  <Download
                    className="size-4"
                    aria-hidden="true"
                  />

                  Download Resume
                </a>
              </li>
            )}
          </ul>
        </div>
      )}
    </header>
  );
}