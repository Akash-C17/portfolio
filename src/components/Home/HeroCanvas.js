import React, { useEffect, useRef } from "react";

function HeroCanvas() {
  const canvasRef = useRef(null);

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
    const pointer = { x: -9999, y: -9999 };
    const nodes = [];

    const initNodes = () => {
      nodes.length = 0;
      const cols = Math.max(5, Math.floor(width / 110));
      const rows = Math.max(4, Math.floor(height / 110));
      for (let i = 0; i <= cols; i += 1) {
        for (let j = 0; j <= rows; j += 1) {
          const jitterX = ((i * 37 + j * 19) % 28) - 14;
          const jitterY = ((i * 23 + j * 41) % 28) - 14;
          nodes.push({
            baseX: (i / cols) * width + jitterX,
            baseY: (j / rows) * height + jitterY,
            phase: (i * 0.7 + j * 1.1) % (Math.PI * 2),
            gold: (i + j) % 5 === 0,
          });
        }
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height);
      const t = prefersReduced ? 0 : time * 0.00055;
      const positions = nodes.map((node) => {
        const dx = Math.sin(t + node.phase) * 5;
        const dy = Math.cos(t * 0.9 + node.phase) * 5;
        return {
          x: node.baseX + dx,
          y: node.baseY + dy,
          gold: node.gold,
        };
      });

      const maxDist = 148;
      ctx.lineWidth = 1;
      for (let i = 0; i < positions.length; i += 1) {
        const a = positions[i];
        const ptrDistA = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        const nearPointer = ptrDistA < 180;

        for (let j = i + 1; j < positions.length; j += 1) {
          const b = positions[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (nearPointer ? 0.16 : 0.065);
            ctx.strokeStyle =
              a.gold && nearPointer
                ? `rgba(168, 123, 35, ${alpha * 1.45})`
                : `rgba(66, 48, 125, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = a.gold
          ? nearPointer
            ? "rgba(168, 123, 35, 0.58)"
            : "rgba(168, 123, 35, 0.24)"
          : nearPointer
          ? "rgba(66, 48, 125, 0.42)"
          : "rgba(23, 18, 43, 0.14)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, nearPointer ? 2.4 : 1.7, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (time) => {
      if (isVisible) {
        draw(time);
      }
      if (!prefersReduced) {
        frameId = window.requestAnimationFrame(loop);
      }
    };

    const handlePointerMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };

    const handlePointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    resize();
    draw(0);
    if (!prefersReduced) {
      frameId = window.requestAnimationFrame(loop);
    }

    const observer =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    if (observer && canvas.parentElement) {
      observer.observe(canvas.parentElement);
    }

    const visibilityObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver((entries) => {
            isVisible = Boolean(entries[0]?.isIntersecting);
          })
        : null;
    if (visibilityObserver) {
      visibilityObserver.observe(canvas);
    }

    const parent = canvas.parentElement;
    if (parent && !prefersReduced) {
      parent.addEventListener("pointermove", handlePointerMove);
      parent.addEventListener("pointerleave", handlePointerLeave);
    }

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      if (observer) observer.disconnect();
      if (visibilityObserver) visibilityObserver.disconnect();
      if (parent && !prefersReduced) {
        parent.removeEventListener("pointermove", handlePointerMove);
        parent.removeEventListener("pointerleave", handlePointerLeave);
      }
    };
  }, []);

  return <canvas ref={canvasRef} className="fd-hero-canvas" aria-hidden="true" />;
}

export default HeroCanvas;
