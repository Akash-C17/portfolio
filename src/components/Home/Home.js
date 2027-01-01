import React, { useEffect, useMemo, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Home2 from "./Home2";
import ProjectDrawer from "../Projects/ProjectDrawer";
import akashHeroImg from "../../Assets/akash-hero.jpg";
import { PROJECTS } from "../../data/portfolioData";

const ORBIT_CARDS = [
  {
    id: "projecthub",
    badge: "3D Space",
    title: "MergeForge",
    subtitle: "99 starter repos in interactive 3D orbit",
    tone: "lime",
    slot: "left-inner",
  },
  {
    id: "3d-foodmenu",
    badge: "WebGL",
    title: "Hearth & Table",
    subtitle: "Procedural 3D restaurant page turns",
    tone: "violet",
    slot: "right-inner",
  },
  {
    id: "echolv-xai",
    badge: "XAI",
    title: "EchoLV-XAI",
    subtitle: "Cardiac U-Net++ & Grad-CAM explainability",
    tone: "amber",
    slot: "left-lower",
  },
  {
    id: "text-glyph",
    badge: "Canvas",
    title: "FloweryText",
    subtitle: "Generative type & SVG poster exports",
    tone: "sky",
    slot: "right-lower",
  },
];

function Home() {
  const heroStageRef = useRef(null);
  const [searchParams, setSearchParams] = useSearchParams();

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
    const stageEl = heroStageRef.current;
    if (!stageEl) return undefined;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      stageEl.style.setProperty("--hero-p", "0");
      return undefined;
    }

    let rafId = null;
    let pointerRafId = null;
    let targetMx = 0;
    let targetMy = 0;
    let currentMx = 0;
    let currentMy = 0;

    const syncScroll = () => {
      rafId = null;
      const ratio = Math.min(1, Math.max(0, window.scrollY / 520));
      stageEl.style.setProperty("--hero-p", ratio.toFixed(4));
    };

    const tickPointer = () => {
      pointerRafId = null;
      currentMx += (targetMx - currentMx) * 0.14;
      currentMy += (targetMy - currentMy) * 0.14;
      stageEl.style.setProperty("--mx", currentMx.toFixed(4));
      stageEl.style.setProperty("--my", currentMy.toFixed(4));
      if (Math.abs(targetMx - currentMx) > 0.002 || Math.abs(targetMy - currentMy) > 0.002) {
        pointerRafId = window.requestAnimationFrame(tickPointer);
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(syncScroll);
      }
    };

    const finePointer =
      window.matchMedia && window.matchMedia("(pointer: fine)").matches;

    const onPointerMove = (event) => {
      if (!finePointer) return;
      const rect = stageEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetMx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
      targetMy = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));
      if (pointerRafId === null) {
        pointerRafId = window.requestAnimationFrame(tickPointer);
      }
    };

    const onPointerLeave = () => {
      targetMx = 0;
      targetMy = 0;
      if (pointerRafId === null) {
        pointerRafId = window.requestAnimationFrame(tickPointer);
      }
    };

    syncScroll();
    stageEl.style.setProperty("--mx", "0");
    stageEl.style.setProperty("--my", "0");
    window.addEventListener("scroll", onScroll, { passive: true });
    stageEl.addEventListener("pointermove", onPointerMove, { passive: true });
    stageEl.addEventListener("pointerleave", onPointerLeave, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (pointerRafId !== null) window.cancelAnimationFrame(pointerRafId);
      window.removeEventListener("scroll", onScroll);
      stageEl.removeEventListener("pointermove", onPointerMove);
      stageEl.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  const jumpToSection = (sectionId) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <main id="main-content">
      <section className="fd-mindly-hero">
        <div className="fd-container">
          <div className="fd-wireframe-frame">
            <span className="fd-crosshair fd-ch-tl" aria-hidden="true" />
            <span className="fd-crosshair fd-ch-tr" aria-hidden="true" />
            <span className="fd-crosshair fd-ch-bl" aria-hidden="true" />
            <span className="fd-crosshair fd-ch-br" aria-hidden="true" />

            <div className="fd-mindly-intro fd-hero-reveal">
            <h1 className="fd-mindly-h1">
              Clearer systems
              <br />
              for an <em>interactive</em> web.
            </h1>
            <p className="fd-mindly-lead">
              Akash engineers fast React applications, interactive 3D browser spaces, and explainable ML models — 11 shipped builds and 43 open-source pull requests from Tamil Nadu.
            </p>
            <div className="fd-mindly-cta-row">
              <Link to="/project" className="fd-pill-cta fd-pill-cta-dark">
                Explore Projects
              </Link>
              <Link to="/resume" className="fd-pill-cta fd-pill-cta-light">
                View Resume
              </Link>
            </div>
          </div>

          <div
            ref={heroStageRef}
            className="fd-orbital-stage"
            style={{ "--hero-p": 0 }}
          >
            <div className="fd-hero-watermark" aria-hidden="true">
              AKASH
            </div>
            <svg
              className="fd-orbital-arcs"
              viewBox="0 0 1120 460"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M120 70 C 170 250, 320 310, 440 280"
                stroke="rgba(19, 15, 38, 0.12)"
                strokeWidth="1"
              />
              <path
                d="M1000 130 C 960 285, 810 340, 680 285"
                stroke="rgba(19, 15, 38, 0.12)"
                strokeWidth="1"
              />
            </svg>

            <button
              type="button"
              className="fd-sat-note fd-sat-top-left"
              onClick={() => jumpToSection("creative-bench-heading")}
              aria-label="Jump to Interactive Kinetic Canvas"
            >
              <span className="fd-sat-icon" aria-hidden="true">
                ✦
              </span>
              <span className="fd-sat-title">Turn ideas into software.</span>
              <span className="fd-sat-copy">
                Next.js, Three.js WebGL scenes, and PyTorch pipelines.
              </span>
            </button>

            <button
              type="button"
              className="fd-sat-note fd-sat-top-right"
              onClick={() => jumpToSection("oss-heading")}
              aria-label="Jump to Open-Source Fixes and AI Research"
            >
              <span className="fd-sat-avatars" aria-hidden="true">
                <img src={akashHeroImg} width={790} height={1024} alt="" />
                <span>43+</span>
              </span>
              <span className="fd-sat-title">Build open source, daily.</span>
              <span className="fd-sat-copy">
                Upstream fixes &amp; tooling across GitHub repositories.
              </span>
            </button>

            <div className="fd-sat-meta fd-sat-meta-left">
              <div className="fd-sat-line" aria-hidden="true" />
              <p>
                <strong>11 live projects</strong> documented across Web, 3D, and AI.
              </p>
            </div>

            <div className="fd-sat-meta fd-sat-meta-right">
              <div className="fd-sat-star" aria-hidden="true">✦</div>
              <p>
                Less clutter.
                <br />
                Sharper engineering.
              </p>
            </div>

            <div className="fd-portrait-center">
              <img
                src={akashHeroImg}
                width={790}
                height={1024}
                fetchPriority="high"
                alt="Portrait of Akash in dark blazer"
                className="fd-hero-portrait"
              />
            </div>

            <div className="fd-glass-orbit">
              {ORBIT_CARDS.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  className={`fd-glass-card fd-glass-${card.slot}`}
                  onClick={() => openProject(card.id)}
                >
                  <span className={`fd-glass-badge fd-tone-${card.tone}`} aria-hidden="true">
                    {card.badge}
                  </span>
                  <span className="fd-glass-text">
                    <strong translate="no">{card.title}</strong>
                    <span>{card.subtitle}</span>
                  </span>
                </button>
              ))}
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
