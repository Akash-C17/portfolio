import React, { useMemo, useRef, useState } from "react";

function RadialArchShowcase({ projects, onInspect }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [dragDeltaX, setDragDeltaX] = useState(0);
  const dragXRef = useRef(null);

  const count = projects.length;
  const activeIndex = count > 0 ? selectedIndex % count : 0;
  const current = projects[activeIndex];

  const rotateBy = (delta) => {
    if (!count) return;
    setSelectedIndex((prev) => (prev + delta + count) % count);
  };

  const arcCards = useMemo(() => {
    if (!count) return [];
    const radiusX = 430;
    const radiusY = 250;

    return projects.map((project, idx) => {
      let diff = idx - activeIndex;
      if (diff > count / 2) diff -= count;
      if (diff < -count / 2) diff += count;

      const angleDeg = diff * 25 + dragDeltaX * 0.16;
      const rad = (angleDeg * Math.PI) / 180;
      const x = Math.sin(rad) * radiusX;
      const y = (1 - Math.cos(rad)) * radiusY;
      const visible = Math.abs(diff) <= 3;
      const scale = Math.max(0.74, 1 - Math.abs(diff) * 0.08);

      return {
        project,
        idx,
        diff,
        angleDeg,
        x,
        y,
        visible,
        scale,
      };
    });
  }, [projects, activeIndex, count, dragDeltaX]);

  if (!current) return null;

  return (
    <div
      className="fd-arch-shell"
      role="region"
      aria-label="Orbital Arch Project Carousel"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          rotateBy(1);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          rotateBy(-1);
        }
      }}
      onPointerDown={(event) => {
        dragXRef.current = event.clientX;
      }}
      onPointerMove={(event) => {
        if (dragXRef.current === null) return;
        const dx = event.clientX - dragXRef.current;
        setDragDeltaX(Math.max(-60, Math.min(60, dx)));
      }}
      onPointerUp={(event) => {
        if (dragXRef.current === null) return;
        const dx = event.clientX - dragXRef.current;
        dragXRef.current = null;
        setDragDeltaX(0);
        if (Math.abs(dx) > 30) {
          rotateBy(dx < 0 ? 1 : -1);
        }
      }}
      onPointerCancel={() => {
        dragXRef.current = null;
        setDragDeltaX(0);
      }}
    >
      <div className="fd-arch-cards">
        {arcCards.map(({ project, idx, diff, angleDeg, x, y, visible, scale }) => (
          <button
            key={project.id}
            type="button"
            className={`fd-arch-card ${diff === 0 ? "is-center" : ""}`}
            style={{
              opacity: visible ? (diff === 0 ? 1 : 0.84) : 0,
              pointerEvents: visible ? "auto" : "none",
              transform: `translate3d(calc(-50% + ${x}px), ${y}px, 0) rotate(${angleDeg * 0.72}deg) scale(${scale})`,
              zIndex: 20 - Math.abs(diff),
            }}
            onClick={() => {
              if (diff === 0) {
                onInspect(project.id);
              } else {
                setSelectedIndex(idx);
              }
            }}
          >
            <img
              src={project.imgPath}
              width={1280}
              height={800}
              alt={`${project.title} orbital preview`}
              loading="lazy"
            />
            <span className="fd-arch-card-caption">
              <strong translate="no">{project.title}</strong>
              <span>{project.category}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="fd-arch-centerpiece">
        <div className="fd-meta-line">
          {current.category} — {current.year}
        </div>
        <h2 className="fd-arch-title" translate="no">
          {current.title}
        </h2>
        <p className="fd-arch-desc">{current.description}</p>

        <div className="fd-arch-controls">
          <button
            type="button"
            className="fd-pill"
            onClick={() => rotateBy(-1)}
            aria-label="Rotate arch left"
          >
            Prev
          </button>
          <button
            type="button"
            className="fd-pill-cta fd-pill-cta-dark"
            onClick={() => onInspect(current.id)}
          >
            Inspect Case Study
          </button>
          {current.demoLink && (
            <a
              href={current.demoLink}
              target="_blank"
              rel="noreferrer"
              className="fd-pill-cta fd-pill-cta-light"
            >
              Open Live Site
            </a>
          )}
          <button
            type="button"
            className="fd-pill"
            onClick={() => rotateBy(1)}
            aria-label="Rotate arch right"
          >
            Next
          </button>
        </div>

        <div className="fd-arch-dots" role="tablist" aria-label="Select Project on Arch">
          {projects.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={p.title}
              className={`fd-arch-dot ${idx === activeIndex ? "is-active" : ""}`}
              onClick={() => setSelectedIndex(idx)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default RadialArchShowcase;
