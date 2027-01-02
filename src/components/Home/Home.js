import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Home2 from "./Home2";
import ProjectDrawer from "../Projects/ProjectDrawer";
import { PROJECTS } from "../../data/portfolioData";

const HERO_BUILDS = ["projecthub", "3d-foodmenu", "echolv-xai"];

function Home() {
  const glassCardRef = useRef(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeIdx, setActiveIdx] = useState(0);

  const featuredList = useMemo(
    () => HERO_BUILDS.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean),
    []
  );
  const activeProject = featuredList[activeIdx] || featuredList[0];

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

  useEffect(() => {
    const el = glassCardRef.current;
    if (!el) return undefined;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(pointer: fine)").matches;

    if (prefersReduced || !finePointer) return undefined;

    const onMove = (event) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty("--gx", `${x.toFixed(1)}%`);
      el.style.setProperty("--gy", `${y.toFixed(1)}%`);
    };

    const onLeave = () => {
      el.style.setProperty("--gx", "50%");
      el.style.setProperty("--gy", "35%");
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <main id="main-content">
      <section className="fd-royal-hero">
        <div className="fd-container">
          <div className="fd-hero-layout fd-hero-reveal">
            <div className="fd-hero-intro">
              <h1 className="fd-hero-h1">
                Systems built for speed, <span>3D depth</span>, and clarity.
              </h1>
              <p className="fd-hero-sub">
                Akash engineers React interfaces, interactive WebGL experiences, and explainable PyTorch models — 11 shipped builds and 43 upstream pull requests from Tamil Nadu.
              </p>

              <div className="fd-hero-actions">
                <Link to="/project" className="fd-pill-cta fd-pill-cta-dark">
                  Explore Projects
                </Link>
                <Link to="/resume" className="fd-pill-cta fd-pill-cta-light">
                  View Resume
                </Link>
              </div>
            </div>

            {activeProject && (
              <div
                ref={glassCardRef}
                className="fd-glass-showcase"
                style={{ "--gx": "50%", "--gy": "35%" }}
              >
                <div className="fd-glass-showcase-head">
                  <div className="fd-spotlight-tabs" role="tablist" aria-label="Featured builds">
                    {featuredList.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === activeIdx}
                        className={`fd-spotlight-tab ${idx === activeIdx ? "is-active" : ""}`}
                        onClick={() => setActiveIdx(idx)}
                        translate="no"
                      >
                        {item.title}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  className="fd-glass-preview-btn"
                  onClick={() => openProject(activeProject.id)}
                  aria-label={`Inspect ${activeProject.title} case study`}
                >
                  <span className="fd-glass-preview-frame">
                    <img
                      src={activeProject.imgPath}
                      width={1280}
                      height={800}
                      fetchPriority="high"
                      alt={`${activeProject.title} interface`}
                    />
                  </span>
                  <span className="fd-glass-preview-meta">
                    <span>
                      <strong translate="no">{activeProject.title}</strong>
                      <em>{activeProject.subtitle}</em>
                    </span>
                    <span className="fd-glass-preview-go" aria-hidden="true">
                      Inspect →
                    </span>
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <Home2 onInspect={openProject} />
      <ProjectDrawer
        project={inspectedProject}
        projects={PROJECTS}
        onSelectProject={openProject}
        onClose={closeProject}
      />
    </main>
  );
}

export default Home;
