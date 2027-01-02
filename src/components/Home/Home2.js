import React, { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import CopyEmailButton from "../CopyEmailButton";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { OPEN_SOURCE_HIGHLIGHTS, PROJECTS } from "../../data/portfolioData";
import CreativeBench from "./CreativeBench";
import ExperimentalWheel from "../ExperimentalWheel";

const DISCIPLINES = [
  {
    id: "3D & Creative",
    label: "3D & Creative",
    summary:
      "WebGL, Three.js, and Canvas interfaces tuned for fluid 60fps interaction.",
  },
  {
    id: "Full-Stack",
    label: "Full-Stack",
    summary:
      "React and Next.js applications spanning commerce state, localization, and discovery.",
  },
  {
    id: "AI & ML",
    label: "AI & ML",
    summary:
      "Explainable PyTorch medical imaging interfaces and applied NLP classifiers.",
  },
];

const XAI_PIPELINE = [
  {
    stage: "Input",
    detail: "Echocardiogram frame",
    layer: "01 · Preprocessing",
    explanation:
      "Normalizes grayscale cardiac ultrasound frames into spatial tensors.",
  },
  {
    stage: "Segment",
    detail: "U-Net / U-Net++ LV mask",
    layer: "02 · Ventricle Boundary",
    explanation:
      "U-Net and nested U-Net++ extract pixel-level Left Ventricle contours.",
  },
  {
    stage: "Classify",
    detail: "ResNet-18 inference",
    layer: "03 · Inference",
    explanation:
      "ResNet-18 classifier predicts diagnostic state from segmented anatomy.",
  },
  {
    stage: "Explain",
    detail: "Grad-CAM & SHAP overlay",
    layer: "04 · Attribution",
    explanation:
      "Grad-CAM spatial activation maps and SHAP values explain each decision.",
  },
];

function Home2({ onInspect }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activePipelineIdx, setActivePipelineIdx] = useState(0);

  const rawDiscipline = searchParams.get("discipline");
  const selectedDiscipline = DISCIPLINES.some((d) => d.id === rawDiscipline)
    ? rawDiscipline
    : DISCIPLINES[0].id;

  useScrollReveal(selectedDiscipline);

  const updateParam = (key, value, fallback) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === fallback) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const handleDisciplineKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % DISCIPLINES.length;
    else if (event.key === "ArrowLeft")
      nextIndex = (index - 1 + DISCIPLINES.length) % DISCIPLINES.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = DISCIPLINES.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      const target = DISCIPLINES[nextIndex];
      updateParam("discipline", target.id, DISCIPLINES[0].id);
      const tab = document.getElementById(`discipline-tab-${nextIndex}`);
      if (tab) tab.focus();
    }
  };

  const activeDiscipline = useMemo(
    () => DISCIPLINES.find((item) => item.id === selectedDiscipline) || DISCIPLINES[0],
    [selectedDiscipline]
  );

  const disciplineProjects = useMemo(() => {
    const matching = PROJECTS.filter((p) => p.category === selectedDiscipline);
    const others = PROJECTS.filter((p) => p.category !== selectedDiscipline).slice(
      0,
      Math.max(0, 7 - matching.length)
    );
    return [...matching, ...others];
  }, [selectedDiscipline]);

  const echoProject = useMemo(
    () => PROJECTS.find((project) => project.id === "echolv-xai"),
    []
  );

  const activeStage = XAI_PIPELINE[activePipelineIdx] || XAI_PIPELINE[0];
  const activeDisciplineIndex = DISCIPLINES.findIndex(
    (d) => d.id === selectedDiscipline
  );

  return (
    <>
      <section className="fd-band-ice" aria-labelledby="discipline-heading" data-reveal="">
        <div className="fd-container">
          <div className="fd-section-head">
            <div>
              <h2 id="discipline-heading" className="fd-h2">
                Selected Work
              </h2>
              <p className="fd-copy">{activeDiscipline.summary}</p>
            </div>

            <div className="fd-pill-row" role="tablist" aria-label="Engineering Disciplines">
              {DISCIPLINES.map((discipline, idx) => (
                <button
                  key={discipline.id}
                  id={`discipline-tab-${idx}`}
                  type="button"
                  role="tab"
                  tabIndex={discipline.id === selectedDiscipline ? 0 : -1}
                  aria-selected={discipline.id === selectedDiscipline}
                  aria-controls="discipline-panel"
                  className={`fd-pill ${
                    discipline.id === selectedDiscipline ? "is-active" : ""
                  }`}
                  onClick={() =>
                    updateParam("discipline", discipline.id, DISCIPLINES[0].id)
                  }
                  onKeyDown={(event) => handleDisciplineKeyDown(event, idx)}
                >
                  {discipline.label}
                </button>
              ))}
              <Link
                to={`/project?category=${encodeURIComponent(selectedDiscipline)}`}
                className="fd-pill"
                style={{ textDecoration: "none" }}
              >
                All {PROJECTS.length} Builds →
              </Link>
            </div>
          </div>

          <div
            id="discipline-panel"
            role="tabpanel"
            aria-labelledby={`discipline-tab-${
              activeDisciplineIndex >= 0 ? activeDisciplineIndex : 0
            }`}
          >
            <ExperimentalWheel
              key={selectedDiscipline}
              projects={disciplineProjects}
              onInspect={onInspect}
            />
          </div>
        </div>
      </section>

      <CreativeBench />

      <section className="fd-band-navy" aria-labelledby="oss-heading" data-reveal="">
        <div className="fd-container">
          <div className="fd-oss-grid">
            <div>
              <h2 id="oss-heading" className="fd-h2">
                Research &amp; Open Source
              </h2>
              <p className="fd-lead">
                Explainable cardiac ML paired with 43 public pull requests across developer tooling and UI.
              </p>

              {echoProject && (
                <div className="fd-featured-box">
                  <div className="fd-bento-top">
                    <h3 className="fd-h3" translate="no" style={{ marginBottom: 0 }}>
                      {echoProject.title}
                    </h3>
                    <button
                      type="button"
                      className="fd-pipeline-next"
                      onClick={() => onInspect(echoProject.id)}
                    >
                      Case Study
                    </button>
                  </div>
                  <p className="fd-copy" style={{ marginTop: 8 }}>
                    {echoProject.description}
                  </p>

                  <div className="fd-pipeline-flow" role="tablist" aria-label="EchoLV-XAI Stages">
                    {XAI_PIPELINE.map((step, idx) => (
                      <button
                        key={step.stage}
                        type="button"
                        role="tab"
                        aria-selected={idx === activePipelineIdx}
                        className={`fd-pipeline-step ${idx === activePipelineIdx ? "is-active" : ""}`}
                        onClick={() => setActivePipelineIdx(idx)}
                      >
                        <span className="fd-pipeline-stage">{step.stage}</span>
                        <span className="fd-pipeline-detail">{step.detail}</span>
                      </button>
                    ))}
                  </div>

                  <div className="fd-pipeline-readout" role="tabpanel" aria-live="polite">
                    <div className="fd-pipeline-readout-head">
                      <span>{activeStage.layer}</span>
                      <button
                        type="button"
                        className="fd-pipeline-next"
                        onClick={() =>
                          setActivePipelineIdx((prev) => (prev + 1) % XAI_PIPELINE.length)
                        }
                      >
                        Step ({activePipelineIdx + 1}/4)
                      </button>
                    </div>
                    <p>{activeStage.explanation}</p>
                  </div>
                </div>
              )}
            </div>

            <div>
              <h3 className="fd-h3" style={{ marginBottom: 14 }}>
                Recent Upstream Pull Requests
              </h3>
              <div className="fd-pr-ledger">
                {OPEN_SOURCE_HIGHLIGHTS.map((item) => (
                  <a
                    key={item.repo}
                    href={`https://github.com/${item.repo}`}
                    target="_blank"
                    rel="noreferrer"
                    className="fd-pr-row"
                    aria-label={`Open ${item.repo} on GitHub`}
                  >
                    <div className="fd-pr-repo" translate="no">
                      {item.repo}
                    </div>
                    <div className="fd-pr-note">
                      <span>{item.note}</span>
                      <span className="fd-pr-arrow" aria-hidden="true">↗</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="fd-contact-panel">
            <div>
              <h3 className="fd-h3">Get in Touch</h3>
              <p className="fd-copy">
                Available for software engineering roles, interactive web builds, and ML research.
              </p>
            </div>
            <div className="fd-actions">
              <a
                href="mailto:cakashpvt@gmail.com"
                className="fd-btn fd-btn-primary fd-btn-sm"
              >
                Send Email
              </a>
              <CopyEmailButton />
              <Link to="/about" className="fd-btn fd-btn-secondary fd-btn-sm">
                Full Background
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home2;
