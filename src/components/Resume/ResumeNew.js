import React, { useEffect, useRef, useState } from "react";
import pdf from "../../Assets/Akash_Resume.pdf";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = `${process.env.PUBLIC_URL}/pdf.worker.min.js`;

const ZOOM_PRESETS = [
  { id: "fit", label: "Fit Width", factor: 1 },
  { id: "compact", label: "85%", factor: 0.85 },
  { id: "focus", label: "105%", factor: 1.05 },
];

function ResumeNew() {
  const frameRef = useRef(null);
  const [baseWidth, setBaseWidth] = useState(760);
  const [zoomMode, setZoomMode] = useState("fit");

  useEffect(() => {
    const node = frameRef.current;
    if (!node || typeof ResizeObserver === "undefined") return undefined;

    const updateWidth = () => {
      const available = Math.max(node.clientWidth - 48, 280);
      setBaseWidth(Math.min(available, 820));
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const activePreset = ZOOM_PRESETS.find((z) => z.id === zoomMode) || ZOOM_PRESETS[0];
  const renderWidth = Math.round(Math.min(baseWidth * activePreset.factor, 900));

  return (
    <main id="main-content">
      <section className="fd-page-head">
        <div className="fd-container">
          <div className="fd-section-head" style={{ marginBottom: 0 }}>
            <div>
              <h1 className="fd-h1">Resume</h1>
              <p className="fd-lead" style={{ marginBottom: 0 }}>
                Full-stack software engineering, WebGL interfaces, and AI &amp; Data Science coursework · CGPA 7.85 / 10.
              </p>
            </div>
            <div className="fd-actions">
              <a
                href={pdf}
                target="_blank"
                rel="noreferrer"
                className="fd-btn fd-btn-secondary"
              >
                Open in Tab
              </a>
              <a
                href={pdf}
                target="_blank"
                rel="noreferrer"
                download="Akash_Resume.pdf"
                className="fd-btn fd-btn-primary"
              >
                Download PDF
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="fd-band-white">
        <div className="fd-container">
          <div className="fd-resume-toolbar">
            <span className="fd-count-badge">Akash_Resume.pdf · 1 Page</span>
            <div className="fd-pill-row" role="group" aria-label="Resume Zoom Scale">
              {ZOOM_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={zoomMode === preset.id}
                  className={`fd-pill ${zoomMode === preset.id ? "is-active" : ""}`}
                  onClick={() => setZoomMode(preset.id)}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="fd-resume-frame" ref={frameRef}>
            <Document
              file={pdf}
              loading={
                <div className="fd-empty-state" role="status" aria-live="polite">
                  Loading resume…
                </div>
              }
              error={
                <div className="fd-empty-state" role="alert">
                  Unable to render the resume preview inline. Use Download PDF above to open Akash_Resume.pdf directly.
                </div>
              }
            >
              <Page pageNumber={1} width={renderWidth} renderTextLayer={false} />
            </Document>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ResumeNew;
