import React, { useEffect, useRef, useState } from "react";

const MODES = [
  { id: "bloom", label: "Type Bloom" },
  { id: "poly", label: "3D Polyhedron" },
  { id: "grid", label: "Harmonic Grid" },
];

const WORD_PRESETS = ["AKASH", "WEBGL", "PYTORCH", "SHADERS"];

const POLY_VERTICES = [
  [0, 1.35, 0],
  [0, -1.35, 0],
  [1.15, 0.45, 0],
  [-1.15, 0.45, 0],
  [0, 0.45, 1.15],
  [0, 0.45, -1.15],
  [0.82, -0.55, 0.82],
  [-0.82, -0.55, 0.82],
  [0.82, -0.55, -0.82],
  [-0.82, -0.55, -0.82],
];

const POLY_EDGES = [
  [0, 2], [0, 3], [0, 4], [0, 5],
  [2, 4], [4, 3], [3, 5], [5, 2],
  [2, 6], [4, 6], [4, 7], [3, 7],
  [3, 9], [5, 9], [5, 8], [2, 8],
  [6, 7], [7, 9], [9, 8], [8, 6],
  [1, 6], [1, 7], [1, 8], [1, 9],
];

function CreativeBench() {
  const canvasRef = useRef(null);
  const redrawRef = useRef(null);
  const stateRef = useRef({
    mode: "bloom",
    word: "AKASH",
    paused: false,
    pointerX: -9999,
    pointerY: -9999,
    dragging: false,
    dragStartX: 0,
    dragStartY: 0,
    rotX: 0.35,
    rotY: 0.55,
    velX: 0,
    velY: 0,
    polarity: "repel",
    pulseEnergy: 0,
    pulseX: 0,
    pulseY: 0,
    pulseRadius: 0,
    particles: [],
    particleCount: 0,
  });

  const [mode, setMode] = useState("bloom");
  const [word, setWord] = useState("AKASH");
  const [polarity, setPolarity] = useState("repel");
  const [paused, setPaused] = useState(false);
  const [elementCount, setElementCount] = useState(0);

  const sampleTextParticles = (text, width, height) => {
    const clean = (text || "ROYAL").trim().slice(0, 12).toUpperCase() || "ROYAL";
    const offscreen = document.createElement("canvas");
    offscreen.width = Math.max(120, Math.floor(width));
    offscreen.height = Math.max(80, Math.floor(height));
    const octx = offscreen.getContext("2d");
    if (!octx) return [];

    const fontSize = Math.max(
      36,
      Math.min(118, Math.floor((offscreen.width * 0.78) / Math.max(clean.length * 0.65, 2.2)))
    );
    octx.clearRect(0, 0, offscreen.width, offscreen.height);
    octx.fillStyle = "#ffffff";
    octx.font = `700 ${fontSize}px "Bricolage Grotesque", "Public Sans", sans-serif`;
    octx.textAlign = "center";
    octx.textBaseline = "middle";
    octx.fillText(clean, offscreen.width / 2, offscreen.height / 2);

    const img = octx.getImageData(0, 0, offscreen.width, offscreen.height).data;
    const step = width < 480 ? 4 : 5;
    const pts = [];
    for (let y = 0; y < offscreen.height; y += step) {
      for (let x = 0; x < offscreen.width; x += step) {
        const alpha = img[(y * offscreen.width + x) * 4 + 3];
        if (alpha > 120) {
          pts.push({
            tx: x,
            ty: y,
            x: offscreen.width / 2 + (((x * 13) % 160) - 80),
            y: offscreen.height / 2 + (((y * 17) % 120) - 60),
            vx: 0,
            vy: 0,
            gold: (x + y) % 3 === 0,
          });
        }
      }
    }
    return pts;
  };

  useEffect(() => {
    stateRef.current.mode = mode;
    if (mode === "poly") {
      setElementCount(POLY_VERTICES.length);
    } else if (mode === "grid") {
      setElementCount(140);
    }
    if (redrawRef.current) redrawRef.current();
  }, [mode]);

  useEffect(() => {
    stateRef.current.word = word;
    const canvas = canvasRef.current;
    if (canvas && stateRef.current.mode === "bloom") {
      const rect = canvas.getBoundingClientRect();
      const pts = sampleTextParticles(word, rect.width, rect.height);
      stateRef.current.particles = pts;
      setElementCount(pts.length);
    }
    if (redrawRef.current) redrawRef.current();
  }, [word, mode]);

  useEffect(() => {
    stateRef.current.paused = paused;
    if (redrawRef.current) redrawRef.current();
  }, [paused]);

  useEffect(() => {
    stateRef.current.polarity = polarity;
  }, [polarity]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let frameId = null;
    let isVisible = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (stateRef.current.mode === "bloom") {
        const pts = sampleTextParticles(stateRef.current.word, width, height);
        stateRef.current.particles = pts;
        setElementCount(pts.length);
      }
    };

    const drawBloom = () => {
      const st = stateRef.current;
      const pts = st.particles;
      for (let i = 0; i < pts.length; i += 1) {
        const p = pts[i];
        if (!prefersReduced && !st.paused) {
          const dx = p.tx - p.x;
          const dy = p.ty - p.y;
          p.vx += dx * 0.085;
          p.vy += dy * 0.085;

          const mdx = p.x - st.pointerX;
          const mdy = p.y - st.pointerY;
          const mdist = Math.hypot(mdx, mdy);
          if (mdist < 88 && mdist > 0.5) {
            const sign = st.polarity === "attract" ? -0.75 : 1;
            const push = ((88 - mdist) / 88) * 2.5 * sign;
            p.vx += (mdx / mdist) * push;
            p.vy += (mdy / mdist) * push;
          }

          if (st.pulseEnergy > 0.05) {
            const pdx = p.x - st.pulseX;
            const pdy = p.y - st.pulseY;
            const pdist = Math.hypot(pdx, pdy) || 1;
            if (pdist < 220) {
              const force = ((220 - pdist) / 220) * st.pulseEnergy * 4.5;
              p.vx += (pdx / pdist) * force;
              p.vy += (pdy / pdist) * force;
            }
          }

          p.vx *= 0.8;
          p.vy *= 0.8;
          p.x += p.vx;
          p.y += p.vy;
        } else {
          p.x = p.tx;
          p.y = p.ty;
        }

        ctx.fillStyle = p.gold ? "#d47f53" : "#f7efe8";
        ctx.fillRect(p.x - 1.2, p.y - 1.2, 2.5, 2.5);
      }
    };

    const drawPoly = () => {
      const st = stateRef.current;
      if (!prefersReduced && !st.paused && !st.dragging) {
        st.rotY += 0.008 + st.velY;
        st.rotX += 0.0025 + st.velX;
        st.velX *= 0.94;
        st.velY *= 0.94;
      }

      const cosY = Math.cos(st.rotY);
      const sinY = Math.sin(st.rotY);
      const cosX = Math.cos(st.rotX);
      const sinX = Math.sin(st.rotX);
      const scale = Math.min(width, height) * (0.28 + st.pulseEnergy * 0.03);
      const cx = width / 2;
      const cy = height / 2;

      const projected = POLY_VERTICES.map(([vx, vy, vz]) => {
        const x1 = vx * cosY - vz * sinY;
        const z1 = vx * sinY + vz * cosY;
        const y2 = vy * cosX - z1 * sinX;
        const z2 = vy * sinX + z1 * cosX;
        const factor = 3.2 / (3.2 - z2 * 0.45);
        return {
          x: cx + x1 * scale * factor,
          y: cy - y2 * scale * factor,
          z: z2,
        };
      });

      ctx.lineWidth = 1.4;
      for (let i = 0; i < POLY_EDGES.length; i += 1) {
        const [aIdx, bIdx] = POLY_EDGES[i];
        const a = projected[aIdx];
        const b = projected[bIdx];
        const avgZ = (a.z + b.z) * 0.5;
        ctx.strokeStyle =
          avgZ > 0 ? "rgba(242, 204, 179, 0.9)" : "rgba(212, 192, 178, 0.34)";
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      for (let i = 0; i < projected.length; i += 1) {
        const pt = projected[i];
        ctx.fillStyle = pt.z > 0 ? "#d47f53" : "#b59a87";
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.z > 0 ? 4.2 : 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawGrid = (time) => {
      const st = stateRef.current;
      const cols = width < 500 ? 12 : 20;
      const rows = 7;
      const padX = 36;
      const padY = 36;
      const stepX = (width - padX * 2) / Math.max(cols - 1, 1);
      const stepY = (height - padY * 2) / Math.max(rows - 1, 1);
      const t = prefersReduced || st.paused ? 0 : time * 0.0025;

      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const bx = padX + c * stepX;
          const by = padY + r * stepY;
          const mdist = Math.hypot(bx - st.pointerX, by - st.pointerY);
          const influence = mdist < 130 ? (130 - mdist) / 130 : 0;
          const pulseDist = Math.hypot(bx - st.pulseX, by - st.pulseY);
          const ripple =
            st.pulseEnergy > 0.05
              ? Math.sin(pulseDist * 0.06 - (1 - st.pulseEnergy) * 8) * st.pulseEnergy * 10
              : 0;

          const wave = Math.sin(t + c * 0.45 + r * 0.55) * 4 + ripple;
          const lift = st.polarity === "attract" ? influence * 14 : -influence * 14;
          const y = by + wave + lift;
          const radius = 1.8 + influence * 3.2;

          ctx.fillStyle =
            influence > 0.25 || st.pulseEnergy > 0.35
              ? "#f2ccb3"
              : "rgba(212, 192, 178, 0.56)";
          ctx.beginPath();
          ctx.arc(bx, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const render = (time) => {
      const st = stateRef.current;
      ctx.clearRect(0, 0, width, height);

      if (st.mode === "bloom") drawBloom();
      else if (st.mode === "poly") drawPoly();
      else drawGrid(time);

      if (st.pulseEnergy > 0.04) {
        ctx.save();
        ctx.strokeStyle = `rgba(212, 127, 83, ${Math.min(0.7, st.pulseEnergy * 0.3).toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(st.pulseX, st.pulseY, st.pulseRadius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        st.pulseRadius += 8.5;
        st.pulseEnergy *= 0.92;
      } else {
        st.pulseEnergy = 0;
        st.pulseRadius = 0;
      }

      if (isVisible && (!prefersReduced || st.pulseEnergy > 0.02)) {
        frameId = window.requestAnimationFrame(render);
      } else {
        frameId = null;
      }
    };

    const ensureLoop = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(render);
      }
    };

    redrawRef.current = () => {
      if (frameId === null) {
        render(performance.now());
        if (!prefersReduced && isVisible) ensureLoop();
      }
    };

    resize();
    render(0);

    const resizeObs =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    if (resizeObs) resizeObs.observe(canvas);

    const visObs =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver((entries) => {
            isVisible = Boolean(entries[0]?.isIntersecting);
            if (isVisible && !prefersReduced) ensureLoop();
          })
        : null;
    if (visObs) visObs.observe(canvas);

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      if (resizeObs) resizeObs.disconnect();
      if (visObs) visObs.disconnect();
    };
  }, []);

  const triggerPulse = (x, y) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    stateRef.current.pulseX = typeof x === "number" ? x : rect.width / 2;
    stateRef.current.pulseY = typeof y === "number" ? y : rect.height / 2;
    stateRef.current.pulseRadius = 6;
    stateRef.current.pulseEnergy = 2.4;
    if (redrawRef.current) redrawRef.current();
  };

  const resetPoly = () => {
    stateRef.current.rotX = 0.35;
    stateRef.current.rotY = 0.55;
    stateRef.current.velX = 0;
    stateRef.current.velY = 0.045;
    triggerPulse();
  };

  const handleModeKeyDown = (event, index) => {
    let next = null;
    if (event.key === "ArrowRight") next = (index + 1) % MODES.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + MODES.length) % MODES.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = MODES.length - 1;

    if (next !== null) {
      event.preventDefault();
      setMode(MODES[next].id);
      const tab = document.getElementById(`bench-tab-${MODES[next].id}`);
      if (tab) tab.focus();
    }
  };

  const handleCanvasKeyDown = (event) => {
    if (mode === "poly") {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        stateRef.current.rotY -= 0.18;
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        stateRef.current.rotY += 0.18;
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        stateRef.current.rotX -= 0.16;
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        stateRef.current.rotX += 0.16;
      }
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      triggerPulse();
    }
  };

  return (
    <section className="fd-band-white" aria-labelledby="creative-bench-heading" data-reveal="">
      <div className="fd-container">
        <div className="fd-section-head">
          <div>
            <h2 id="creative-bench-heading" className="fd-h2">
              Interactive Kinetic Canvas
            </h2>
            <p className="fd-copy">
              Experiment directly with real-time particle typography, projected 3D wireframe geometry, and wave fields built on Canvas 2D.
            </p>
          </div>

          <div className="fd-pill-row" role="tablist" aria-label="Canvas Studio Modes">
            {MODES.map((item, idx) => (
              <button
                key={item.id}
                id={`bench-tab-${item.id}`}
                type="button"
                role="tab"
                tabIndex={item.id === mode ? 0 : -1}
                aria-selected={item.id === mode}
                aria-controls="creative-bench-viewport"
                className={`fd-pill ${item.id === mode ? "is-active" : ""}`}
                onClick={() => setMode(item.id)}
                onKeyDown={(event) => handleModeKeyDown(event, idx)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="fd-bench-shell" id="creative-bench-viewport">
          <div className="fd-bench-controls">
            <div className="fd-bench-left-controls">
              {mode === "bloom" && (
                <div className="fd-bench-input-group">
                  <label htmlFor="studio-word-input" className="fd-bench-label">
                    Live Glyph Word
                  </label>
                  <input
                    id="studio-word-input"
                    name="studioWord"
                    type="text"
                    maxLength={12}
                    autoComplete="off"
                    spellCheck={false}
                    className="fd-bench-input"
                    value={word}
                    onChange={(event) => setWord(event.target.value)}
                    placeholder="Type AKASH…"
                  />
                  <div className="fd-bench-presets" role="group" aria-label="Preset Glyph Words">
                    {WORD_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        className={`fd-bench-preset-btn ${word.toUpperCase() === preset ? "is-active" : ""}`}
                        onClick={() => {
                          setWord(preset);
                          triggerPulse();
                        }}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {mode === "poly" && (
                <div className="fd-bench-input-group">
                  <span className="fd-bench-hint">
                    Flick canvas or use arrows to spin projected 3D vertices
                  </span>
                  <button
                    type="button"
                    className="fd-bench-preset-btn"
                    onClick={resetPoly}
                  >
                    Re-center Axis
                  </button>
                </div>
              )}
              {mode === "grid" && (
                <span className="fd-bench-hint">
                  Move pointer or click inside canvas to propagate gold wave ripples
                </span>
              )}
            </div>

            <div className="fd-actions">
              <span className="fd-bench-telemetry" aria-live="polite">
                {elementCount} Nodes Active
              </span>
              {mode !== "poly" && (
                <button
                  type="button"
                  aria-pressed={polarity === "attract"}
                  className="fd-btn fd-btn-secondary fd-btn-sm"
                  onClick={() =>
                    setPolarity((prev) => (prev === "repel" ? "attract" : "repel"))
                  }
                >
                  Field: {polarity === "repel" ? "Repel" : "Attract"}
                </button>
              )}
              <button
                type="button"
                className="fd-btn fd-btn-secondary fd-btn-sm"
                onClick={() => triggerPulse()}
              >
                Send Pulse
              </button>
              <button
                type="button"
                aria-pressed={paused}
                className="fd-btn fd-btn-primary fd-btn-sm"
                onClick={() => setPaused((prev) => !prev)}
              >
                {paused ? "Resume Motion" : "Pause Motion"}
              </button>
            </div>
          </div>

          <div className="fd-bench-canvas-wrap">
            <canvas
              ref={canvasRef}
              tabIndex={0}
              role="application"
              aria-label={`Interactive ${mode} canvas. Click to send pulse or use arrow keys to rotate 3D wireframe.`}
              className="fd-bench-canvas"
              onKeyDown={handleCanvasKeyDown}
              onPointerDown={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;
                stateRef.current.dragging = true;
                stateRef.current.dragStartX = x;
                stateRef.current.dragStartY = y;
                triggerPulse(x, y);
              }}
              onPointerMove={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;
                stateRef.current.pointerX = x;
                stateRef.current.pointerY = y;
                if (stateRef.current.dragging && stateRef.current.mode === "poly") {
                  const dy = (x - stateRef.current.dragStartX) * 0.011;
                  const dx = (y - stateRef.current.dragStartY) * 0.011;
                  stateRef.current.rotY += dy;
                  stateRef.current.rotX += dx;
                  stateRef.current.velY = dy * 0.7;
                  stateRef.current.velX = dx * 0.7;
                  stateRef.current.dragStartX = x;
                  stateRef.current.dragStartY = y;
                }
              }}
              onPointerUp={() => {
                stateRef.current.dragging = false;
              }}
              onPointerLeave={() => {
                stateRef.current.dragging = false;
                stateRef.current.pointerX = -9999;
                stateRef.current.pointerY = -9999;
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default CreativeBench;
