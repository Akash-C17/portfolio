import React, { useMemo, useState } from "react";
import ProjectCards from "./ProjectCards";
import { CATEGORIES, PROJECTS } from "../../data/portfolioData";

function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!trimmed) return true;
      const haystack = `${project.title} ${project.subtitle} ${project.description} ${project.stack.join(
        " "
      )}`.toLowerCase();
      return haystack.includes(trimmed);
    });
  }, [selectedCategory, query]);

  return (
    <main>
      <section className="fd-page-head">
        <div className="fd-container">
          <h1 className="fd-h1">All engineering work and experiments</h1>
          <p className="fd-lead" style={{ marginBottom: 0 }}>
            Web applications, interactive 3D canvases, and applied machine-learning tools published across GitHub and GitHub Pages.
          </p>
        </div>
      </section>

      <section className="fd-band-white">
        <div className="fd-container">
          <div className="fd-toolbar">
            <div className="fd-pill-row" role="group" aria-label="Filter projects by category">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selectedCategory === category}
                  className={`fd-pill ${selectedCategory === category ? "is-active" : ""}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <input
              type="search"
              className="fd-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search title, stack, or focus"
              aria-label="Search projects"
            />
          </div>

          {filtered.length === 0 ? (
            <div className="fd-empty-state">
              No projects match your current filter. Clear the search query or select All.
            </div>
          ) : (
            <div className="fd-archive-grid">
              {filtered.map((project) => (
                <ProjectCards key={project.id} project={project} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default Projects;
