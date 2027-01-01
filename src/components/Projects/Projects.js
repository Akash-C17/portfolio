import React, { useEffect, useMemo, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import ProjectCards from "./ProjectCards";
import ProjectDrawer from "./ProjectDrawer";
import RadialArchShowcase from "./RadialArchShowcase";
import PerspectiveStack from "./PerspectiveStack";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { CATEGORIES, PROJECTS } from "../../data/portfolioData";

const VIEWS = [
  { id: "stack", label: "3D Stack" },
  { id: "arch", label: "Orbital Arch" },
  { id: "deck", label: "Fanned Deck" },
  { id: "grid", label: "Filter Grid" },
];

function Projects() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchInputRef = useRef(null);

  const rawView = searchParams.get("view");
  const activeView = VIEWS.some((v) => v.id === rawView) ? rawView : "stack";
  const rawCategory = searchParams.get("category");
  const selectedCategory = CATEGORIES.includes(rawCategory) ? rawCategory : "All";
  const query = searchParams.get("q") || "";
  const activeProjectId = searchParams.get("project");

  useScrollReveal(`${activeView}|${selectedCategory}|${query}`);

  useEffect(() => {
    const handleShortcut = (event) => {
      if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
        return;
      }
      if (searchInputRef.current) {
        event.preventDefault();
        searchInputRef.current.focus();
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  const inspectedProject = useMemo(
    () => PROJECTS.find((p) => p.id === activeProjectId) || null,
    [activeProjectId]
  );

  const updateParam = (key, value, fallback) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === fallback) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const openProject = (projectId) => {
    const next = new URLSearchParams(searchParams);
    next.set("project", projectId);
    setSearchParams(next, { replace: false });
  };

  const closeProject = () => {
    const next = new URLSearchParams(searchParams);
    next.delete("project");
    setSearchParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!trimmed) return true;
      const haystack = `${project.title} ${project.subtitle} ${project.description} ${project.architecture || ""} ${project.stack.join(
        " "
      )}`.toLowerCase();
      return haystack.includes(trimmed);
    });
  }, [selectedCategory, query]);

  return (
    <main id="main-content">
      <section className="fd-page-head">
        <div className="fd-container">
          <div className="fd-section-head" style={{ marginBottom: 0 }}>
            <div>
              <h1 className="fd-h1">Projects &amp; Archive</h1>
              <p className="fd-lead" style={{ marginBottom: 0 }}>
                Explore 11 shipped web apps, 3D WebGL experiments, and applied ML tools through an orbital carousel, wireframe card deck, or searchable matrix.
              </p>
            </div>
            <div className="fd-pill-row" role="tablist" aria-label="Archive View Modes">
              {VIEWS.map((view) => (
                <button
                  key={view.id}
                  type="button"
                  role="tab"
                  aria-selected={activeView === view.id}
                  className={`fd-pill ${activeView === view.id ? "is-active" : ""}`}
                  onClick={() => updateParam("view", view.id, "stack")}
                >
                  {view.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="fd-band-white" data-reveal="">
        <div className="fd-container">
          <div className="fd-toolbar">
            <div className="fd-pill-row" role="group" aria-label="Filter projects by category">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selectedCategory === category}
                  className={`fd-pill ${selectedCategory === category ? "is-active" : ""}`}
                  onClick={() => updateParam("category", category, "All")}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="fd-toolbar-right">
              <span className="fd-count-badge" aria-live="polite">
                Showing {filtered.length} of {PROJECTS.length} Builds
              </span>
              {filtered.length > 0 && (
                <button
                  type="button"
                  className="fd-pill"
                  onClick={() => {
                    const pool =
                      filtered.length > 1 && inspectedProject
                        ? filtered.filter((p) => p.id !== inspectedProject.id)
                        : filtered;
                    const pick = pool[Math.floor(Math.random() * pool.length)] || filtered[0];
                    openProject(pick.id);
                  }}
                >
                  Surprise Build
                </button>
              )}
              <label htmlFor="archive-project-search" className="fd-sr-only">
                Search projects by title, stack, or architecture
              </label>
              <input
                ref={searchInputRef}
                id="archive-project-search"
                name="projectSearch"
                type="search"
                autoComplete="off"
                className="fd-search"
                value={query}
                onChange={(event) => updateParam("q", event.target.value, "")}
                placeholder="Search React, Three.js, PyTorch… (Press /)"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="fd-empty-state" role="status" aria-live="polite">
              No projects match your current filter.{" "}
              <button
                type="button"
                className="fd-inline-reset"
                onClick={() => {
                  const next = new URLSearchParams(searchParams);
                  next.delete("category");
                  next.delete("q");
                  setSearchParams(next, { replace: true });
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : activeView === "stack" ? (
            <PerspectiveStack
              projects={filtered}
              onInspect={openProject}
              onSwitchGrid={() => updateParam("view", "grid", "stack")}
            />
          ) : activeView === "arch" ? (
            <RadialArchShowcase projects={filtered} onInspect={openProject} />
          ) : activeView === "deck" ? (
            <div className="fd-wireframe-deck-box">
              <span className="fd-crosshair fd-ch-tl" aria-hidden="true" />
              <span className="fd-crosshair fd-ch-tr" aria-hidden="true" />
              <span className="fd-crosshair fd-ch-bl" aria-hidden="true" />
              <span className="fd-crosshair fd-ch-br" aria-hidden="true" />
              <div className="fd-deck-watermark" aria-hidden="true">
                AKASH // 2026
              </div>
              <div className="fd-fanned-deck">
                {filtered.map((project, idx) => (
                  <button
                    key={project.id}
                    type="button"
                    className="fd-fan-card"
                    style={{ "--fan-tilt": `${(idx % 2 === 0 ? -1 : 1) * (1.8 + (idx % 3) * 1.1)}deg` }}
                    onClick={() => openProject(project.id)}
                  >
                    <img
                      src={project.imgPath}
                      width={1280}
                      height={800}
                      alt={`${project.title} preview`}
                      loading="lazy"
                    />
                    <span className="fd-fan-meta">
                      <strong translate="no">{project.title}</strong>
                      <span>{project.category}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="fd-archive-grid">
              {filtered.map((project) => (
                <ProjectCards
                  key={project.id}
                  project={project}
                  onInspect={() => openProject(project.id)}
                  onFilterStack={(tech) => updateParam("q", tech, "")}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <ProjectDrawer
        project={inspectedProject}
        projects={filtered.length > 0 ? filtered : PROJECTS}
        onSelectProject={openProject}
        onClose={closeProject}
      />
    </main>
  );
}

export default Projects;
