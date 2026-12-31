import React, { useEffect, useRef, useState } from "react";
import pdf from "../../Assets/Akash_Resume.pdf";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = `${process.env.PUBLIC_URL}/pdf.worker.min.js`;

function ResumeNew() {
  const frameRef = useRef(null);
  const [pageWidth, setPageWidth] = useState(760);

  useEffect(() => {
    const node = frameRef.current;
    if (!node || typeof ResizeObserver === "undefined") return undefined;

    const updateWidth = () => {
      const available = Math.max(node.clientWidth - 48, 280);
      setPageWidth(Math.min(available, 820));
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <main id="main-content">
      <section className="fd-page-head">
        <div className="fd-container">
          <div className="fd-section-head" style={{ marginBottom: 0 }}>
            <div>
              <h1 className="fd-h1">Resume</h1>
              <p className="fd-lead" style={{ marginBottom: 0 }}>
                Full-stack software engineering, WebGL interfaces, and AI and Data Science coursework.
              </p>
            </div>
            <div className="fd-actions">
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
              <Page pageNumber={1} width={pageWidth} renderTextLayer={false} />
            </Document>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ResumeNew;
