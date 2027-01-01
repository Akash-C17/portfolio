import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Home2 from "./Home2";
import ProjectDrawer from "../Projects/ProjectDrawer";
import akashHeroImg from "../../Assets/akash-hero.jpg";
import { PROJECTS } from "../../data/portfolioData";

const SPOTLIGHT_IDS = ["projecthub", "3d-foodmenu", "echolv-xai", "text-glyph"];

function Home() {
  const heroVisualRef = useRef(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const [spotIndex, setSpotIndex] = useState(0);

  const spotlightProjects = useMemo(
    () => SPOTLIGHT_IDS.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean),
    []
  );

  const activeSpot = spotlightProjects[spotIndex] || spotlightProjects[0];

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
    const cardEl = heroVisualRef.current;
    if (!cardEl) return undefined;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const finePointer =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(pointer: fine)").matches;

    if (prefersReduced || !finePointer) {
      cardEl.style.setProperty("--mx", "0");
      cardEl.style.setProperty("--my", "0");
      return undefined;
    }

    let rafId = null;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const tick = () => {
      rafId = null;
      curX += (targetX - curX) * 0.14;
      curY += (targetY - curY) * 0.14;
      cardEl.style.setProperty("--mx", curX.toFixed(4));
      cardEl.style.setProperty("--my", curY.toFixed(4));
      if (Math.abs(targetX - curX) > 0.002 || Math.abs(targetY - curY) > 0.002) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onMove = (event) => {
      const rect = cardEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
      targetY = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));
      if (rafId === null) rafId = window.requestAnimationFrame(tick);
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      if (rafId === null) rafId = window.requestAnimationFrame(tick);
    };

    cardEl.addEventListener("pointermove", onMove, { passive: true });
    cardEl.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      cardEl.removeEventListener("pointermove", onMove);
      cardEl.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const jumpToCanvas = () => {
    const el = document.getElementById("creative-bench-heading");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main id="main-content">
      <section className="fd-editorial-hero">
        <div className="fd-container">
          <div className="fd-hero-split fd-hero-reveal">
            <div className="fd-hero-copy-col">
              <h1 className="fd-editorial-h1">
                Clearer systems for an interactive web.
              </h1>

              <p className="fd-editorial-lead">
                Akash engineers fast React applications, interactive 3D browser spaces, and explainable ML models — 11 shipped builds and 43 open-source pull requests from Tamil Nadu, India.
              </p>

              <div className="fd-editorial-cta-row">
                <Link to="/project" className="fd-pill-cta fd-pill-cta-dark">
                  Explore Projects
                </Link>
                <Link to="/resume" className="fd-pill-cta fd-pill-cta-light">
                  View Resume
                </Link>
                <button
                  type="button"
                  className="fd-pill-cta fd-pill-cta-ghost"
                  onClick={jumpToCanvas}
                >
                  Live Kinetic Lab
                </button>
              </div>

              <div className="fd-hero-ledger" aria-label="Engineering Overview">
                <div className="fd-hero-ledger-cell">
                  <strong translate="no">11 Builds</strong>
                  <span>WebGL, Next.js &amp; ML</span>
                </div>
                <div className="fd-hero-ledger-cell">
                  <strong translate="no">43+ PRs</strong>
                  <span>Public upstream fixes</span>
                </div>
                <div className="fd-hero-ledger-cell">
                  <strong translate="no">7.85 GPA</strong>
                  <span>B.Tech AI &amp; Data Science</span>
                </div>
              </div>
            </div>

            <div ref={heroVisualRef} className="fd-hero-visual-col" style={{ "--mx": 0, "--my": 0 }}>
              <div className="fd-hero-portrait-card">
                <div className="fd-portrait-frame">
                  <img
                    src={akashHeroImg}
                    width={790}
                    height={1024}
                    fetchPriority="high"
                    alt="Portrait of Akash in dark blazer"
                    className="fd-portrait-clean-img"
                  />
                </div>

                {activeSpot && (
                  <div className="fd-spotlight-dock" aria-label="Featured Project Spotlight">
                    <div className="fd-spotlight-tabs" role="tablist" aria-label="Switch spotlight build">
                      {spotlightProjects.map((proj, idx) => (
                        <button
                          key={proj.id}
                          type="button"
                          role="tab"
                          aria-selected={idx === spotIndex}
                          className={`fd-spotlight-tab ${idx === spotIndex ? "is-active" : ""}`}
                          onClick={() => setSpotIndex(idx)}
                          translate="no"
                        >
                          {proj.title}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      className="fd-spotlight-card"
                      onClick={() => openProject(activeSpot.id)}
                      aria-label={`Inspect ${activeSpot.title} case study`}
                    >
                      <span className="fd-spotlight-thumb">
                        <img
                          src={activeSpot.imgPath}
                          width={1280}
                          height={800}
                          alt={`${activeSpot.title} thumbnail`}
                        />
                      </span>
                      <span className="fd-spotlight-meta">
                        <span className="fd-spotlight-cat">
                          {activeSpot.category} · {activeSpot.year}
                        </span>
                        <strong translate="no">{activeSpot.title}</strong>
                        <span className="fd-spotlight-sub">{activeSpot.subtitle}</span>
                      </span>
                      <span className="fd-spotlight-go" aria-hidden="true">
                        Inspect →
                      </span>
                    </button>
                  </div>
                )}
              </div>
            </div>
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
