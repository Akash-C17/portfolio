import React, { useEffect, useState } from "react";
import pdf from "../../Assets/Akash_Resume.pdf";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function ResumeNew() {
  const [width, setWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const scale = width > 900 ? 1.35 : width > 600 ? 1.0 : 0.56;

  return (
    <main>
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
          <div className="fd-resume-frame">
            <Document file={pdf}>
              <Page pageNumber={1} scale={scale} renderTextLayer={false} />
            </Document>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ResumeNew;
