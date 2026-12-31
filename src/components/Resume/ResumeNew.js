import React, { useState, useEffect } from "react";
import pdf from "../../Assets/Akash_Resume.pdf";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function ResumeNew() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const scale =
    width > 1100
      ? 1.45
      : width > 786
      ? 1.05
      : Math.max(0.55, (width - 48) / 600);

  return (
    <main className="ts-page-wrap">
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "1rem",
          marginBottom: "2rem",
        }}
      >
        <h1 className="ts-heading">Resume</h1>
        <a
          className="ts-btn"
          href={pdf}
          target="_blank"
          rel="noreferrer"
        >
          Download CV (PDF)
        </a>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          border: "1px solid var(--line)",
          background: "#ffffff",
          padding: "1.5rem",
          overflowX: "auto",
        }}
      >
        <Document file={pdf}>
          <Page pageNumber={1} scale={scale} />
        </Document>
      </div>
    </main>
  );
}

export default ResumeNew;
