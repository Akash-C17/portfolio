import React, { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Home2 from "./Home2";
import HeroCanvas from "./HeroCanvas";
import ProjectDrawer from "../Projects/ProjectDrawer";
import { PROJECTS } from "../../data/portfolioData";

const STAGE_PROJECTS = PROJECTS.slice(0, 4);

function Home() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [searchParams, setSearchParams] = useSearchParams();
  const current = STAGE_PROJECTS[activeIndex];

  const activeProjectId = searchParams.get("project");
  const inspectedProject = useMemo(
    () => PROJECTS.find((p) => p.id === activeProjectId) || null,
    [activeProjectId]
  );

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

  const handleStageKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % STAGE_PROJECTS.length;
    else if (event.key === "ArrowLeft")
      nextIndex = (index - 1 + STAGE_PROJECTS.length) % STAGE_PROJECTS.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = STAGE_PROJECTS.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveIndex(nextIndex);
      const tab = document.getElementById(`hero-stage-tab-${STAGE_PROJECTS[nextIndex].id}`);
      if (tab) tab.focus();
    }
  };

  return (
    <main id="main-content">
      <section className="fd-hero">
        <HeroCanvas />
        <div className="fd-container fd-hero-layer">
          <div className="fd-hero-grid">
            <div className="fd-hero-reveal">
              <h1 className="fd-h1">
                Software Built for the Web, 3D, and AI.
              </h1>
              <p className="fd-lead">
                Explore full-stack React and Next.js applications, Three.js canvases, and explainable ML pipelines built by Akash across 11 shipped builds and 43 public pull requests in Tamil Nadu.
              </p>

              <div className="fd-actions">
                <Link to="/project" className="fd-btn fd-btn-primary">
                  Explore Projects
                </Link>
                <Link to="/resume" className="fd-btn fd-btn-secondary">
                  View Resume
                </Link>
                <button
                  type="button"
                  className="fd-btn fd-btn-secondary"
                  onClick={() => openProject(current.id)}
                >
                  Inspect Active Build
                </button>
              </div>
            </div>

            <div className="fd-stage fd-hero-reveal" aria-label="Live Deployment Switcher">
              <div className="fd-stage-tabs" role="tablist" aria-label="Featured Live Projects">
                {STAGE_PROJECTS.map((project, idx) => (
                  <button
                    key={project.id}
                    id={`hero-stage-tab-${project.id}`}
                    type="button"
                    role="tab"
                    tabIndex={idx === activeIndex ? 0 : -1}
                    aria-selected={idx === activeIndex}
                    aria-controls="hero-stage-panel"
                    className={`fd-stage-tab ${idx === activeIndex ? "is-active" : ""}`}
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(event) => handleStageKeyDown(event, idx)}
                  >
                    <span translate="no">{project.title}</span>
                  </button>
                ))}
              </div>

              <div
                key={current.id}
                id="hero-stage-panel"
                role="tabpanel"
                aria-labelledby={`hero-stage-tab-${current.id}`}
                className="fd-stage-swap"
              >
                <div className="fd-stage-frame">
                  <img
                    src={current.imgPath}
                    width={1280}
                    height={800}
                    fetchPriority="high"
                    alt={`${current.title} application preview`}
                  />
                </div>

                <div className="fd-stage-caption">
                  <div>
                    <h2 className="fd-stage-title" translate="no">
                      {current.title}
                    </h2>
                    <p className="fd-stage-desc">{current.subtitle}</p>
                  </div>
                  <div className="fd-actions">
                    {current.demoLink && (
                      <a
                        href={current.demoLink}
                        target="_blank"
                        rel="noreferrer"
                        className="fd-btn fd-btn-primary fd-btn-sm"
                      >
                        Open Live Site
                      </a>
                    )}
                    <button
                      type="button"
                      className="fd-btn fd-btn-secondary fd-btn-sm"
                      onClick={() => openProject(current.id)}
                    >
                      Case Study
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Home2 onInspect={openProject} />
      <ProjectDrawer project={inspectedProject} onClose={closeProject} />
    </main>
  );
}

export default Home;
