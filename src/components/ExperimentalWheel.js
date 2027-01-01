import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";

function ExperimentalWheel({ projects, onInspect }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [dragOffsetDeg, setDragOffsetDeg] = useState(0);
  const wheelRef = useRef(null);
  const dragStartRef = useRef(null);
  const hoveredRef = useRef(false);

  const safeIndex = projects.length > 0 ? activeIndex % projects.length : 0;
  const activeProject = projects[safeIndex] || projects[0];

  const stepBy = (delta) => {
    if (!projects.length) return;
    setActiveIndex((prev) => (prev + delta + projects.length) % projects.length);
  };

  useEffect(() => {
    if (!autoPlay || projects.length < 2) return undefined;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return undefined;

    const id = window.setInterval(() => {
      if (!hoveredRef.current && dragStartRef.current === null) {
        setActiveIndex((prev) => (prev + 1) % projects.length);
      }
    }, 3400);

    return () => window.clearInterval(id);
  }, [autoPlay, projects.length]);

  const handleKeyDown = (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      stepBy(1);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      stepBy(-1);
    }
  };

  const positionedNodes = useMemo(() => {
    const count = projects.length;
    if (!count) return [];
    const radius = 215;
    const angleStep = 24;

    return projects.map((project, idx) => {
      let diff = idx - safeIndex;
      if (diff > count / 2) diff -= count;
      if (diff < -count / 2) diff += count;

      const deg = diff * angleStep + dragOffsetDeg;
      const rad = (deg * Math.PI) / 180;
      const x = Math.cos(rad) * radius - 140;
      const y = Math.sin(rad) * radius;
      const visible = Math.abs(diff) <= 3;
      const scale = Math.max(0.72, 1 - Math.abs(diff) * 0.11);

      return {
        project,
        idx,
        diff,
        deg,
        x,
        y,
        visible,
        scale,
      };
    });
  }, [projects, safeIndex, dragOffsetDeg]);

  const hubRotation = useMemo(() => {
    if (!projects.length) return 0;
    const mid = (projects.length - 1) / 2;
    return (safeIndex - mid) * 18 + dragOffsetDeg * 0.65;
  }, [projects.length, safeIndex, dragOffsetDeg]);

  if (!activeProject) return null;

  return (
    <div
      className="fd-wheel-stage"
      role="region"
      aria-label="Interactive Rotary Project Dial"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
    >
      <div
        ref={wheelRef}
        className="fd-wheel-orbit"
        onPointerDown={(event) => {
          dragStartRef.current = event.clientY;
        }}
        onPointerMove={(event) => {
          if (dragStartRef.current === null) return;
          const dy = event.clientY - dragStartRef.current;
          setDragOffsetDeg(Math.max(-22, Math.min(22, dy * 0.25)));
        }}
        onPointerUp={(event) => {
          if (dragStartRef.current === null) return;
          const dy = event.clientY - dragStartRef.current;
          dragStartRef.current = null;
          setDragOffsetDeg(0);
          if (Math.abs(dy) > 22) {
            stepBy(dy < 0 ? 1 : -1);
          }
        }}
        onPointerCancel={() => {
          dragStartRef.current = null;
          setDragOffsetDeg(0);
        }}
      >
        <div
          className="fd-wheel-hub"
          aria-hidden="true"
          style={{ transform: `translateY(-50%) rotate(${hubRotation.toFixed(1)}deg)` }}
        >
          <div className="fd-wheel-ring" />
          <div className="fd-wheel-ring fd-wheel-ring-inner" />
          <span className="fd-wheel-pointer" />
        </div>

        <div className="fd-wheel-icons" aria-hidden="true">
          {projects.map((p, idx) => (
            <button
              key={`dot-${p.id}`}
              type="button"
              tabIndex={-1}
              className={`fd-wheel-tick ${idx === safeIndex ? "is-active" : ""}`}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Select ${p.title}`}
            />
          ))}
        </div>

        <div className="fd-wheel-cards">
          {positionedNodes.map(({ project, idx, diff, deg, x, y, visible, scale }) => (
            <button
              key={project.id}
              type="button"
              className={`fd-wheel-slice ${diff === 0 ? "is-active" : ""}`}
              style={{
                opacity: visible ? (diff === 0 ? 1 : 0.72) : 0,
                pointerEvents: visible ? "auto" : "none",
                transform: `translate3d(${x}px, ${y}px, 0) rotate(${deg * 0.45}deg) scale(${scale})`,
                zIndex: 10 - Math.abs(diff),
              }}
              onClick={() => {
                if (diff === 0) onInspect(project.id);
                else setActiveIndex(idx);
              }}
            >
              <img
                src={project.imgPath}
                width={1280}
                height={800}
                alt={`${project.title} dial slice`}
                loading="lazy"
              />
              <span className="fd-wheel-slice-label" translate="no">
                {project.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="fd-wheel-console">
        <div className="fd-wheel-console-head">
          <div>
            <div className="fd-wheel-kicker">
              {activeProject.category} — {activeProject.year}
            </div>
            <h3 className="fd-wheel-title" translate="no">
              {activeProject.title}
            </h3>
            <p className="fd-wheel-subtitle">{activeProject.subtitle}</p>
          </div>

          <div className="fd-wheel-controls" aria-label="Rotate Dial Controls">
            <button
              type="button"
              className={`fd-wheel-nav-btn ${autoPlay ? "is-playing" : ""}`}
              aria-pressed={autoPlay}
              onClick={() => setAutoPlay((prev) => !prev)}
            >
              {autoPlay ? "Auto On" : "Auto"}
            </button>
            <button
              type="button"
              className="fd-wheel-nav-btn"
              onClick={() => stepBy(-1)}
              aria-label="Previous project on dial"
            >
              Prev
            </button>
            <span className="fd-wheel-counter" aria-live="polite">
              {safeIndex + 1} / {projects.length}
            </span>
            <button
              type="button"
              className="fd-wheel-nav-btn"
              onClick={() => stepBy(1)}
              aria-label="Next project on dial"
            >
              Next
            </button>
          </div>
        </div>

        <button
          type="button"
          className="fd-wheel-preview fd-wheel-preview-btn"
          onClick={() => onInspect(activeProject.id)}
          aria-label={`Inspect ${activeProject.title} case study`}
        >
          <img
            src={activeProject.imgPath}
            width={1280}
            height={800}
            alt={`${activeProject.title} preview`}
          />
          <span className="fd-wheel-preview-hint" aria-hidden="true">
            Open Case Study
          </span>
        </button>

        <p className="fd-wheel-desc">
          {activeProject.architecture || activeProject.description}
        </p>

        <div className="fd-stack-list" style={{ marginTop: 14, marginBottom: 18 }}>
          {activeProject.stack.map((tech) => (
            <Link
              key={tech}
              to={`/project?q=${encodeURIComponent(tech)}`}
              className="fd-tag fd-tag-link"
              translate="no"
              title={`Filter projects built with ${tech}`}
            >
              {tech}
            </Link>
          ))}
        </div>

        <div className="fd-actions">
          {activeProject.demoLink && (
            <a
              href={activeProject.demoLink}
              target="_blank"
              rel="noreferrer"
              className="fd-btn fd-btn-secondary fd-btn-sm"
            >
              Open Live Site
            </a>
          )}
          <button
            type="button"
            className="fd-btn fd-btn-secondary fd-btn-sm"
            onClick={() => onInspect(activeProject.id)}
          >
            Inspect Case Study
          </button>
          <a
            href={activeProject.ghLink}
            target="_blank"
            rel="noreferrer"
            className="fd-btn fd-btn-secondary fd-btn-sm"
          >
            Read Source
          </a>
        </div>
      </div>
    </div>
  );
}

export default ExperimentalWheel;
