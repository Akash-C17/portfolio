import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

function ProjectDrawer({ project, projects = [], onSelectProject, onClose }) {
  const closeButtonRef = useRef(null);

  const currentIdx = project
    ? projects.findIndex((item) => item.id === project.id)
    : -1;
  const canStep = Boolean(project && projects.length > 1 && onSelectProject && currentIdx >= 0);

  const stepProject = (delta) => {
    if (!canStep) return;
    const nextIdx = (currentIdx + delta + projects.length) % projects.length;
    onSelectProject(projects[nextIdx].id);
  };

  useEffect(() => {
    if (!project) return undefined;

    const previouslyFocused = document.activeElement;
    if (closeButtonRef.current) {
      closeButtonRef.current.focus();
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      } else if (canStep && event.key === "ArrowRight") {
        event.preventDefault();
        const nextIdx = (currentIdx + 1) % projects.length;
        onSelectProject(projects[nextIdx].id);
      } else if (canStep && event.key === "ArrowLeft") {
        event.preventDefault();
        const prevIdx = (currentIdx - 1 + projects.length) % projects.length;
        onSelectProject(projects[prevIdx].id);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      if (previouslyFocused && typeof previouslyFocused.focus === "function") {
        previouslyFocused.focus();
      }
    };
  }, [project, projects, currentIdx, canStep, onSelectProject, onClose]);

  if (!project) return null;

  return (
    <div
      className="fd-drawer-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="fd-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-drawer-title"
      >
        <div className="fd-drawer-head">
          <div>
            <div className="fd-meta-line">
              {project.category} — {project.year}
            </div>
            <h2 id="project-drawer-title" className="fd-h2" translate="no" style={{ marginBottom: 4 }}>
              {project.title}
            </h2>
            <p className="fd-project-subtitle" style={{ marginBottom: 0 }}>
              {project.subtitle}
            </p>
          </div>
          <div className="fd-drawer-head-actions">
            {canStep && (
              <div className="fd-drawer-nav" role="group" aria-label="Browse case studies">
                <button
                  type="button"
                  className="fd-pill"
                  onClick={() => stepProject(-1)}
                  aria-label="Previous project case study"
                >
                  Prev
                </button>
                <span className="fd-count-badge" aria-live="polite">
                  {currentIdx + 1} / {projects.length}
                </span>
                <button
                  type="button"
                  className="fd-pill"
                  onClick={() => stepProject(1)}
                  aria-label="Next project case study"
                >
                  Next
                </button>
              </div>
            )}
            <button
              ref={closeButtonRef}
              type="button"
              className="fd-btn fd-btn-secondary fd-btn-sm"
              onClick={onClose}
              aria-label="Close case study panel"
            >
              Close
            </button>
          </div>
        </div>

        <div className="fd-drawer-body">
          <div className="fd-drawer-media">
            <img
              src={project.imgPath}
              width={1280}
              height={800}
              alt={`${project.title} application preview`}
            />
          </div>

          <div className="fd-drawer-section">
            <h3 className="fd-h3">Project Scope</h3>
            <p className="fd-copy">{project.description}</p>
          </div>

          {project.architecture && (
            <div className="fd-drawer-section">
              <h3 className="fd-h3">System Architecture</h3>
              <p className="fd-copy">{project.architecture}</p>
            </div>
          )}

          {project.highlights && project.highlights.length > 0 && (
            <div className="fd-drawer-section">
              <h3 className="fd-h3">Engineering Highlights</h3>
              <ul className="fd-drawer-list">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="fd-drawer-section">
            <h3 className="fd-h3">Technology Stack</h3>
            <div className="fd-stack-list" style={{ marginBottom: 0 }}>
              {project.stack.map((tech) => (
                <Link
                  key={tech}
                  to={`/project?q=${encodeURIComponent(tech)}`}
                  onClick={onClose}
                  className="fd-tag fd-tag-link-light"
                  translate="no"
                  title={`Filter archive by ${tech}`}
                >
                  {tech}
                </Link>
              ))}
            </div>
          </div>

          <div className="fd-actions" style={{ marginTop: 22 }}>
            {project.demoLink && (
              <a
                href={project.demoLink}
                target="_blank"
                rel="noreferrer"
                className="fd-btn fd-btn-primary"
              >
                Open Live Site
              </a>
            )}
            <a
              href={project.ghLink}
              target="_blank"
              rel="noreferrer"
              className="fd-btn fd-btn-secondary"
            >
              Read Source Code
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectDrawer;
