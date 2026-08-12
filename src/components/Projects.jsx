import { useState } from "react";

import { projects } from "../data/Project";

import Section from "./Section";
import Reveal from "./Reveal";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

export default function Projects() {
  const [active, setActive] = useState(null);

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Applied AI projects"
      description="End-to-end projects built during my AI/ML training — from model pipeline to working interface."
    >
      {/* Projects Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal
            key={project.id}
            delay={index * 0.08}
            className="h-full"
          >
            <ProjectCard
              project={project}
              onOpen={() => setActive(project)}
            />
          </Reveal>
        ))}
      </div>

      {/* Project Details Modal */}
      <ProjectModal
        project={active}
        onClose={() => setActive(null)}
      />
    </Section>
  );
}