import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Home2 from "./Home2";
import ProjectDrawer from "../Projects/ProjectDrawer";
import { PROJECTS } from "../../data/portfolioData";

const DISCIPLINE_TILES = [
  {
    id: "full-stack",
    code: "01",
    title: "Full-Stack Web",
    projectId: "namma-dakshin",
  },
  {
    id: "webgl",
    code: "02",
    title: "3D WebGL UI",
    projectId: "3d-foodmenu",
  },
  {
    id: "canvas",
    code: "03",
    title: "Canvas Motion",
    projectId: "text-glyph",
  },
  {
    id: "xai",
    code: "04",
    title: "Explainable AI",
    projectId: "echolv-xai",
  },
];

const SPOTLIGHT_IDS = ["projecthub", "3d-foodmenu", "echolv-xai", "text-glyph"];

function Home() {
  const posterRef = useRef(null);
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
    const el = posterRef.current;
    if (!el) return undefined;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const finePointer =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(pointer: fine)").matches;

    if (prefersReduced || !finePointer) {
      el.style.setProperty("--mx", "0");
      el.style.setProperty("--my", "0");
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
      el.style.setProperty("--mx", curX.toFixed(4));
      el.style.setProperty("--my", curY.toFixed(4));
      if (Math.abs(targetX - curX) > 0.002 || Math.abs(targetY - curY) > 0.002) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onMove = (event) => {
      const rect = el.getBoundingClientRect();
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

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const jumpToCanvas = () => {
    const el = document.getElementById("creative-bench-heading");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main id="main-content">
      <section className="fd-bronze-hero">
        <div className="fd-container">
          <div
            ref={posterRef}
            className="fd-glass-poster fd-hero-reveal"
            style={{ "--mx": 0, "--my": 0 }}
          >
            <div className="fd-poster-halo" aria-hidden="true" />
            <div className="fd-poster-rings" aria-hidden="true">
              <span className="fd-poster-ring fd-poster-ring-outer" />
              <span className="fd-poster-ring fd-poster-ring-inner" />
            </div>

            <div className="fd-poster-frosted-right" aria-hidden="true" />

            <div className="fd-poster-columns">
              <div className="fd-poster-left">
                <div className="fd-poster-copy-wrap">
                  <h1 className="fd-poster-h1">
                    Hi, I&apos;m <span translate="no">Akash</span>.
                  </h1>

                  <p className="fd-poster-lead">
                    Engineering fast React applications, interactive 3D WebGL spaces, and explainable cardiac ML models — 11 shipped builds and 43 open-source pull requests from Tamil Nadu, India.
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
                      Kinetic Lab
                    </button>
                  </div>
                </div>

                <div className="fd-poster-stats" aria-label="Verified Statistics">
                  <div className="fd-poster-stat">
                    <strong translate="no">11+</strong>
                    <span>Shipped Builds</span>
                  </div>
                  <div className="fd-poster-stat">
                    <strong translate="no">43+</strong>
                    <span>Public PRs</span>
                  </div>
                  <div className="fd-poster-stat">
                    <strong translate="no">7.85</strong>
                    <span>B.Tech AI &amp; DS GPA</span>
                  </div>
                </div>
              </div>

              <div className="fd-poster-right">
                <div className="fd-poster-glass-section">
                  <div className="fd-glass-kicker">What I Build</div>
                  <div className="fd-what-grid">
                    {DISCIPLINE_TILES.map((tile) => (
                      <button
                        key={tile.id}
                        type="button"
                        className="fd-what-tile"
                        onClick={() => openProject(tile.projectId)}
                        aria-label={`Inspect ${tile.title} build`}
                      >
                        <span className="fd-what-code">{tile.code}</span>
                        <strong className="fd-what-title">{tile.title}</strong>
                      </button>
                    ))}
                  </div>
                </div>

                {activeSpot && (
                  <div className="fd-poster-glass-section fd-spotlight-glass-box">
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

                <div className="fd-poster-id-bar">
                  <div className="fd-poster-id-cell">
                    <span>Developer · Tamil Nadu</span>
                    <strong translate="no">Akash</strong>
                  </div>
                  <div className="fd-poster-id-cell">
                    <span>Direct Contact</span>
                    <a href="mailto:cakashpvt@gmail.com">cakashpvt@gmail.com</a>
                  </div>
                </div>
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
