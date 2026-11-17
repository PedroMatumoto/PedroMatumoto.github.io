"use client";

import { Riffle } from "@lucasmarkes/hairline/react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/data/portfolio";

const RIFFLE_CARD_COUNT = 9;

function projectIndexForCard(readout: string, projectCount: number): number | null {
  if (!/^\d{2}$/.test(readout)) return null;
  const index = RIFFLE_CARD_COUNT - Number(readout);
  return index >= 0 && index < projectCount ? index : null;
}

export default function ProjectRiffle({
  projects,
  viewDetailsLabel,
}: {
  projects: Project[];
  viewDetailsLabel: string;
}) {
  const [selectedProjectIndex, setSelectedProjectIndex] = useState<number | null>(
    projects.length > 0 ? 0 : null,
  );
  const selectedProject = selectedProjectIndex === null
    ? null
    : projects[selectedProjectIndex] ?? null;

  const handleRead = (readout: string) => {
    const index = projectIndexForCard(readout, projects.length);
    if (index !== null) setSelectedProjectIndex(index);
  };

  return (
    <div className="project-riffle__layout">
      <Riffle
        className="project-riffle__drawing"
        role="group"
        aria-label="Project tray with nine cards. Hover or focus the tray and use arrow keys to browse."
        aria-describedby="project-riffle-instructions"
        tabIndex={0}
        intensity={0.5}
        onRead={handleRead}
      />

      <aside className="project-riffle__preview" aria-live="polite" aria-atomic="true">
        <p className="project-riffle__hint" id="project-riffle-instructions">
          Hover a card or use the arrow keys to browse.
        </p>

        {selectedProject ? (
          <>
            <p className="project-riffle__eyebrow">
              Project {String(selectedProjectIndex! + 1).padStart(2, "0")}
            </p>
            <h3 className="project-riffle__title">{selectedProject.title}</h3>
            <p className="project-riffle__description">{selectedProject.description}</p>

            <div className="project-riffle__technologies" aria-label="Technologies">
              {selectedProject.technologies.slice(0, 5).map((technology) => (
                <span className="project-riffle__technology" key={technology}>
                  {technology}
                </span>
              ))}
              {selectedProject.technologies.length > 5 && (
                <span className="project-riffle__technology">
                  +{selectedProject.technologies.length - 5}
                </span>
              )}
            </div>

            <Link
              className="project-riffle__details"
              href={`/projects/${selectedProject.slug}`}
            >
              {viewDetailsLabel}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </>
        ) : (
          <div className="project-riffle__empty-preview">
            <p className="project-riffle__eyebrow">Empty tray</p>
            <p>No project is assigned to this tray yet.</p>
          </div>
        )}
      </aside>
    </div>
  );
}
