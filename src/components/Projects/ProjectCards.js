import React from "react";

function ProjectCards({ project, onInspect, onFilterStack }) {
  return (
    <article className="fd-project-card" data-reveal="">
      <div className="fd-project-media">
        <img
          src={project.imgPath}
          width={1280}
          height={800}
          alt={`${project.title} preview`}
          loading="lazy"
        />
      </div>
      <div className="fd-project-body">
        <div className="fd-project-top">
          <div className="fd-meta-line">{project.category}</div>
          <span className="fd-project-year">{project.year}</span>
        </div>
        <h3 className="fd-h3" translate="no">
          {project.title}
        </h3>
        <p className="fd-project-subtitle">{project.subtitle}</p>
        <p className="fd-copy">{project.description}</p>
        <div className="fd-stack-list">
          {project.stack.map((tech) =>
            onFilterStack ? (
              <button
                key={tech}
                type="button"
                className="fd-tag fd-tag-filter"
                translate="no"
                onClick={() => onFilterStack(tech)}
                title={`Filter builds using ${tech}`}
              >
                {tech}
              </button>
            ) : (
              <span key={tech} className="fd-tag" translate="no">
                {tech}
              </span>
            )
          )}
        </div>
        <div className="fd-actions">
          {project.demoLink && (
            <a
              href={project.demoLink}
              target="_blank"
              rel="noreferrer"
              className="fd-btn fd-btn-primary fd-btn-sm"
            >
              Open Live Site
            </a>
          )}
          {onInspect && (
            <button
              type="button"
              className="fd-btn fd-btn-secondary fd-btn-sm"
              onClick={onInspect}
            >
              Case Study
            </button>
          )}
          <a
            href={project.ghLink}
            target="_blank"
            rel="noreferrer"
            className="fd-btn fd-btn-secondary fd-btn-sm"
          >
            Read Source
          </a>
        </div>
      </div>
    </article>
  );
}

export default ProjectCards;
