import React, { useMemo, useRef, useState } from "react";

function PerspectiveStack({ projects, onInspect, onSwitchGrid }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragDeltaY, setDragDeltaY] = useState(0);
  const dragYRef = useRef(null);

  const count = projects.length;
  const activeIdx = count > 0 ? activeIndex % count : 0;
  const current = projects[activeIdx];

  const moveBy = (delta) => {
    if (!count) return;
    setActiveIndex((prev) => (prev + delta + count) % count);
  };

  const stackCards = useMemo(() => {
    if (!count) return [];
    return projects.map((project, idx) => {
      let diff = idx - activeIdx;
      if (diff > count / 2) diff -= count;
      if (diff < -count / 2) diff += count;

      const abs = Math.abs(diff);
      const visible = abs <= 3;
      const translateZ = -abs * 110;
      const rotateX = diff * -18 - dragDeltaY * 0.14;
      const scale = Math.max(0.68, 1 - abs * 0.11);

      return {
        project,
        idx,
        diff,
        abs,
        visible,
        translateZ,
        rotateX,
        scale,
      };
    });
  }, [projects, activeIdx, count, dragDeltaY]);

  if (!current) return null;

  return (
    <div
      className="fd-pstack-stage"
      role="region"
      aria-label="3D Perspective Project Stack"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowDown" || event.key === "ArrowRight") {
          event.preventDefault();
          moveBy(1);
        } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
          event.preventDefault();
          moveBy(-1);
        }
      }}
      onPointerDown={(event) => {
        dragYRef.current = event.clientY;
      }}
      onPointerMove={(event) => {
        if (dragYRef.current === null) return;
        const dy = event.clientY - dragYRef.current;
        setDragDeltaY(Math.max(-40, Math.min(40, dy)));
      }}
      onPointerUp={(event) => {
        if (dragYRef.current === null) return;
        const dy = event.clientY - dragYRef.current;
        dragYRef.current = null;
        setDragDeltaY(0);
        if (Math.abs(dy) > 26) {
          moveBy(dy < 0 ? 1 : -1);
        }
      }}
      onPointerCancel={() => {
        dragYRef.current = null;
        setDragDeltaY(0);
      }}
    >
      <div className="fd-pstack-rail fd-pstack-left">
        <div className="fd-pstack-cat">{current.category}</div>
        <div className="fd-pstack-name" translate="no">
          {current.title}
        </div>
        <p className="fd-pstack-sub">{current.subtitle}</p>
        <div className="fd-pstack-foot">
          Filed by type.
          <br />
          United by craft.
        </div>
      </div>

      <div className="fd-pstack-viewport">
        {stackCards.map(
          ({
            project,
            idx,
            diff,
            abs,
            visible,
            translateZ,
            rotateX,
            scale,
          }) => (
            <div
              key={project.id}
              className={`fd-pstack-card ${diff === 0 ? "is-focal" : ""}`}
              style={{
                opacity: visible ? Math.max(0.28, 1 - abs * 0.24) : 0,
                pointerEvents: visible ? "auto" : "none",
                transform: `translate3d(-50%, calc(-50% + ${diff} * var(--pstack-step, 108px)), ${translateZ}px) rotateX(${rotateX}deg) scale(${scale})`,
                zIndex: 30 - abs,
              }}
            >
              <button
                type="button"
                className="fd-pstack-card-btn"
                onClick={() => {
                  if (diff === 0) onInspect(project.id);
                  else setActiveIndex(idx);
                }}
                aria-label={
                  diff === 0 ? `Inspect ${project.title} case study` : `Focus ${project.title}`
                }
              >
                <img
                  src={project.imgPath}
                  width={1280}
                  height={800}
                  alt={`${project.title} preview`}
                  loading="lazy"
                />
                {diff === 0 && (
                  <span className="fd-pstack-orb-cta" aria-hidden="true">
                    View Project
                  </span>
                )}
              </button>
            </div>
          )
        )}
      </div>

      <div className="fd-pstack-rail fd-pstack-right">
        <div className="fd-pstack-counter" aria-live="polite">
          {projects.length} projects
        </div>
        <div className="fd-pstack-nav">
          <button
            type="button"
            className="fd-pill"
            onClick={() => moveBy(-1)}
            aria-label="Previous stacked project"
          >
            Up
          </button>
          <span className="fd-count-badge">
            {activeIdx + 1} / {projects.length}
          </span>
          <button
            type="button"
            className="fd-pill"
            onClick={() => moveBy(1)}
            aria-label="Next stacked project"
          >
            Down
          </button>
        </div>

        <div className="fd-pstack-actions">
          <button
            type="button"
            className="fd-pill-cta fd-pill-cta-dark"
            onClick={() => onInspect(current.id)}
          >
            Case Study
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
          {onSwitchGrid && (
            <button
              type="button"
              className="fd-pill"
              onClick={onSwitchGrid}
            >
              View All Cases
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default PerspectiveStack;
