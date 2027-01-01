import React, { useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import CopyEmailButton from "../CopyEmailButton";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import {
  OPEN_SOURCE_HIGHLIGHTS,
  PROJECTS,
  STACK_GROUPS,
} from "../../data/portfolioData";
import CreativeBench from "./CreativeBench";
import ExperimentalWheel from "../ExperimentalWheel";

const DISCIPLINES = [
  {
    id: "3D & Creative",
    label: "3D & Creative",
    summary:
      "Browser canvases built with WebGL, Three.js, and custom canvas pipelines where interaction and rendering performance drive the interface.",
    specs: [
      { label: "Rendering Stack", value: "Three.js, R3F, HTML5 Canvas" },
      { label: "Interaction Pattern", value: "Spring kinematics & orbital camera" },
      { label: "Output Formats", value: "60fps WebGL, PNG, Vector SVG" },
    ],
  },
  {
    id: "Full-Stack",
    label: "Full-Stack",
    summary:
      "Production React and Next.js applications spanning marketplace state, project discovery workflows, and regional cultural directories.",
    specs: [
      { label: "Application Core", value: "Next.js 16, React 18/19, Router" },
      { label: "Data & Commerce", value: "Carts, tax calc, localization" },
      { label: "Deployment Target", value: "Static & CI-driven GitHub Pages" },
    ],
  },
  {
    id: "AI & ML",
    label: "AI & ML",
    summary:
      "Explainable ML research interfaces, local-first AI prioritization tools, and NLP classification pipelines.",
    specs: [
      { label: "Model Frameworks", value: "PyTorch, Scikit-Learn, TF-IDF" },
      { label: "Explainability", value: "Grad-CAM maps & SHAP attributions" },
      { label: "Decision Tooling", value: "ROI scoring & Zustand workflows" },
    ],
  },
];

const XAI_PIPELINE = [
  {
    stage: "Input",
    detail: "Echocardiogram frame",
    layer: "Stage 01 · Frame Preprocessing",
    explanation:
      "Normalizes grayscale cardiac ultrasound frames into consistent spatial tensors ahead of ventricle localization.",
  },
  {
    stage: "Segment",
    detail: "U-Net / U-Net++ LV mask",
    layer: "Stage 02 · Encoder-Decoder Segmentation",
    explanation:
      "U-Net and nested U-Net++ models perform pixel-level Left Ventricle boundary extraction across echocardiograms.",
  },
  {
    stage: "Classify",
    detail: "ResNet-18 inference",
    layer: "Stage 03 · Residual Classifier",
    explanation:
      "ResNet-18 echocardiogram classifier consumes segmented cardiac regions to generate calibrated diagnostic predictions.",
  },
  {
    stage: "Explain",
    detail: "Grad-CAM & SHAP overlay",
    layer: "Stage 04 · Visual & Feature Attribution",
    explanation:
      "Combines Grad-CAM spatial activation maps with SHAP attribution layers to quantify regional contributions transparently.",
  },
];

const PR_TRACKS = ["All", "CLI & APIs", "UI & Diagnostics"];

const isCliTrack = (repo) =>
  repo.includes("SELLABLE") ||
  repo.includes("mcp-hitl-guard") ||
  repo.includes("browser-sense") ||
  repo.includes("egypt-id-js");

function Home2({ onInspect }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activePipelineIdx, setActivePipelineIdx] = useState(0);
  const [prFilter, setPrFilter] = useState("All");
  const [hoveredTech, setHoveredTech] = useState(null);
  const navigate = useNavigate();

  const rawDiscipline = searchParams.get("discipline");
  const selectedDiscipline = DISCIPLINES.some((d) => d.id === rawDiscipline)
    ? rawDiscipline
    : DISCIPLINES[0].id;

  useScrollReveal(`${selectedDiscipline}|${prFilter}`);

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

  const filteredPRs = useMemo(() => {
    if (prFilter === "All") return OPEN_SOURCE_HIGHLIGHTS;
    if (prFilter === "CLI & APIs") {
      return OPEN_SOURCE_HIGHLIGHTS.filter((item) => isCliTrack(item.repo));
    }
    return OPEN_SOURCE_HIGHLIGHTS.filter((item) => !isCliTrack(item.repo));
  }, [prFilter]);

  const stackMatches = useMemo(() => {
    const counts = {};
    const titles = {};
    STACK_GROUPS.forEach((grp) => {
      grp.items.forEach((item) => {
        const needle = item.query.toLowerCase();
        const hits = PROJECTS.filter((p) =>
          `${p.title} ${p.description} ${p.architecture || ""} ${p.stack.join(" ")}`
            .toLowerCase()
            .includes(needle)
        );
        counts[item.query] = hits.length;
        titles[item.query] = hits.map((p) => p.title);
      });
    });
    return { counts, titles };
  }, []);

  const stackCounts = stackMatches.counts;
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
                Selected Work by Discipline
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
            </div>
          </div>

          <div
            id="discipline-panel"
            role="tabpanel"
            aria-labelledby={`discipline-tab-${
              activeDisciplineIndex >= 0 ? activeDisciplineIndex : 0
            }`}
          >
            <div className="fd-discipline-specs">
              {activeDiscipline.specs.map((spec) => (
                <div key={spec.label} className="fd-spec-cell">
                  <div className="fd-spec-label">{spec.label}</div>
                  <div className="fd-spec-value">{spec.value}</div>
                </div>
              ))}
            </div>

            <ExperimentalWheel
              key={selectedDiscipline}
              projects={disciplineProjects}
              onInspect={onInspect}
            />

            <div className="fd-archive-bridge">
              <p className="fd-copy">
                Rotate or click any wedge above to inspect builds led by {selectedDiscipline}, or explore all 4 showcase views in Projects Lab.
              </p>
              <Link
                to={`/project?category=${encodeURIComponent(selectedDiscipline)}`}
                className="fd-btn fd-btn-primary fd-btn-sm"
              >
                Open Projects Lab ({PROJECTS.length})
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CreativeBench />

      <section className="fd-band-navy" aria-labelledby="oss-heading" data-reveal="">
        <div className="fd-container">
          <div className="fd-oss-grid">
            <div>
              <h2 id="oss-heading" className="fd-h2">
                Open-Source Fixes and AI Research
              </h2>
              <p className="fd-lead">
                Alongside shipped web apps, this repository portfolio tracks explainable ML tooling and 43 public pull requests covering bug fixes, CLI flags, and diagnostics.
              </p>

              {echoProject && (
                <div className="fd-featured-box">
                  <div className="fd-meta-line">Featured Research Pipeline</div>
                  <h3 className="fd-h3" translate="no">
                    {echoProject.title}
                  </h3>
                  <p className="fd-copy">{echoProject.description}</p>

                  <div className="fd-pipeline-flow" role="tablist" aria-label="EchoLV-XAI Processing Stages">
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
                        Next Stage ({activePipelineIdx + 1}/{XAI_PIPELINE.length})
                      </button>
                    </div>
                    <p>{activeStage.explanation}</p>
                  </div>

                  <div className="fd-actions" style={{ marginTop: 18 }}>
                    <button
                      type="button"
                      className="fd-btn fd-btn-secondary fd-btn-sm"
                      onClick={() => onInspect(echoProject.id)}
                    >
                      Inspect Pipeline Architecture
                    </button>
                    <a
                      href={echoProject.ghLink}
                      target="_blank"
                      rel="noreferrer"
                      className="fd-btn fd-btn-secondary fd-btn-sm"
                    >
                      Read Source
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div>
              <div className="fd-pr-header">
                <h3 className="fd-h3" style={{ marginBottom: 0 }}>
                  Upstream Contributions
                </h3>
                <div className="fd-pr-filters" role="group" aria-label="Filter pull requests">
                  {PR_TRACKS.map((track) => (
                    <button
                      key={track}
                      type="button"
                      aria-pressed={prFilter === track}
                      className={`fd-pr-filter-btn ${prFilter === track ? "is-active" : ""}`}
                      onClick={() => setPrFilter(track)}
                    >
                      {track}
                    </button>
                  ))}
                </div>
              </div>

              <div className="fd-pr-ledger">
                {filteredPRs.map((item) => (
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
        </div>
      </section>

      <section className="fd-band-ice" aria-labelledby="background-heading" data-reveal="">
        <div className="fd-container">
          <div className="fd-section-head">
            <div>
              <h2 id="background-heading" className="fd-h2">
                Capability Bento &amp; Academic Record
              </h2>
              <p className="fd-copy">
                B.Tech in Artificial Intelligence and Data Science paired with hands-on symposium leadership and production tooling.
              </p>
            </div>
            <Link to="/about" className="fd-pill">
              Full About &amp; GitHub Log
            </Link>
          </div>

          <div className="fd-bento-grid">
            <div className="fd-bento-card fd-bento-span-5 fd-bento-royal">
              <div className="fd-bento-kicker">Academic Profile · 2023–2027</div>
              <h3 className="fd-h3">Takshashila University</h3>
              <p className="fd-bento-sub">
                B.Tech Artificial Intelligence and Data Science · Tamil Nadu, India
              </p>
              <div className="fd-bento-stat-row">
                <div>
                  <strong>7.85 / 10</strong>
                  <span>Cumulative GPA</span>
                </div>
                <div>
                  <strong>43+</strong>
                  <span>Public PRs</span>
                </div>
              </div>
              <p className="fd-bento-foot">
                Focus: Full-stack React architecture, WebGL / Three.js environments, and explainable cardiac ML models.
              </p>
            </div>

            <div className="fd-bento-card fd-bento-span-7">
              <div className="fd-bento-top">
                <h3 className="fd-h3">Interactive Stack Matrix</h3>
                <span className="fd-count-badge">1-Click Archive Filter</span>
              </div>
              <p className="fd-copy fd-matrix-preview" aria-live="polite">
                {hoveredTech ? (
                  <>
                    <strong translate="no">{hoveredTech.label}</strong>
                    {" — "}
                    {(stackMatches.titles[hoveredTech.query] || []).slice(0, 3).join(", ") ||
                      hoveredTech.note}
                  </>
                ) : (
                  "Hover or select any technology to preview matching builds and open the filtered archive."
                )}
              </p>

              <div className="fd-stack-matrix">
                {STACK_GROUPS.map((grp) => (
                  <div key={grp.group} className="fd-stack-group">
                    <div className="fd-stack-group-title">{grp.group}</div>
                    <div className="fd-stack-Matrix-items">
                      {grp.items.map((item) => {
                        const count = stackCounts[item.query] || 0;
                        const isHovered = hoveredTech?.label === item.label;
                        return (
                          <button
                            key={item.label}
                            type="button"
                            className={`fd-matrix-btn ${isHovered ? "is-active" : ""}`}
                            onMouseEnter={() => setHoveredTech(item)}
                            onMouseLeave={() => setHoveredTech(null)}
                            onFocus={() => setHoveredTech(item)}
                            onBlur={() => setHoveredTech(null)}
                            onClick={() =>
                              navigate(`/project?q=${encodeURIComponent(item.query)}`)
                            }
                          >
                            <span translate="no">{item.label}</span>
                            {count > 0 && (
                              <span className="fd-matrix-count">{count}</span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="fd-bento-card fd-bento-span-6">
              <h3 className="fd-h3">Campus Leadership &amp; Hackathons</h3>
              <ul className="fd-info-list">
                <li>President, AI and Data Science Department Association</li>
                <li>Organizer, Auristra 2026 Symposium &amp; Lead Coordinator, Smart India Hackathon (SIH)</li>
                <li>Competitor: SIH 2025, DATAthon SRM, XEclave (Xebia), SMVEC 24-Hour, Pravesha 2025</li>
              </ul>
            </div>

            <div className="fd-contact-panel fd-bento-span-6" style={{ marginTop: 0 }}>
              <div>
                <h3 className="fd-h3">Start a Conversation</h3>
                <p className="fd-copy">
                  Available for software engineering internships, collaborative builds, and research projects.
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
                <a
                  href="https://github.com/Akash-C17"
                  target="_blank"
                  rel="noreferrer"
                  className="fd-btn fd-btn-secondary fd-btn-sm"
                >
                  GitHub Profile
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home2;
