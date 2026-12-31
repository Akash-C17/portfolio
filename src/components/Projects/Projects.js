import React, { useMemo, useState } from "react";
import ProjectCard from "./ProjectCards";
import { CATEGORIES, PROJECTS } from "../../data/portfolioData";

function Projects() {
  const [activeCat, setActiveCat] = useState("All");
  const [query, setQuery] = useState("");

  const visibleProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (activeCat !== "All" && p.category !== activeCat) return false;
      if (
        q &&
        !p.title.toLowerCase().includes(q) &&
        !p.stack.join(" ").toLowerCase().includes(q) &&
        !p.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [activeCat, query]);

  return (
    <main className="ts-page-wrap">
      <h1 className="ts-heading">Selected Projects</h1>
      <p className="ts-copy" style={{ marginTop: "0.75rem" }}>
        Deployed web applications, interactive 3D interfaces, and applied AI prototypes
        from GitHub.
      </p>

      <div className="ts-index-controls" style={{ marginTop: "2rem" }}>
        <div className="ts-filter-row">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              className={`ts-filter-pill ${activeCat === cat ? "active" : ""}`}
            >
              {cat}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search projects or stack"
          aria-label="Search projects"
          className="ts-search-input"
        />
      </div>

      <div className="ts-gallery-grid">
        {visibleProjects.map((project) => (
          <ProjectCard
            key={project.id}
            imgPath={project.imgPath}
            isBlog={false}
            title={project.title}
            tags={project.stack}
            description={project.description}
            ghLink={project.ghLink}
            demoLink={project.demoLink}
          />
        ))}
      </div>
    </main>
  );
}

export default Projects;
