import React, { useEffect, useMemo, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import CopyEmailButton from "../CopyEmailButton";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import {
  CATEGORIES,
  OPEN_SOURCE_HIGHLIGHTS,
  PROJECTS,
  STACK_GROUPS,
} from "../../data/portfolioData";
import ProjectCards from "../Projects/ProjectCards";
import CreativeBench from "./CreativeBench";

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
    pairIds: ["3d-foodmenu", "text-glyph"],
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
    pairIds: ["projecthub", "namma-dakshin"],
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
    pairIds: ["echolv-xai", "priora-ai"],
  },
];

const XAI_PIPELINE = [
  { stage: "Input", detail: "Echocardiogram frame" },
  { stage: "Segment", detail: "U-Net / U-Net++ LV mask" },
  { stage: "Classify", detail: "ResNet-18 inference" },
  { stage: "Explain", detail: "Grad-CAM & SHAP overlay" },
];

function Home2({ onInspect }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchInputRef = useRef(null);

  const rawDiscipline = searchParams.get("discipline");
  const selectedDiscipline = DISCIPLINES.some((d) => d.id === rawDiscipline)
    ? rawDiscipline
    : DISCIPLINES[0].id;

  const rawCategory = searchParams.get("category");
  const selectedCategory = CATEGORIES.includes(rawCategory) ? rawCategory : "All";
  const query = searchParams.get("q") || "";

  useScrollReveal(`${selectedDiscipline}|${selectedCategory}|${query}`);

  useEffect(() => {
    const handleShortcut = (event) => {
      if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
        return;
      }
      if (searchInputRef.current) {
        event.preventDefault();
        searchInputRef.current.focus();
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  const updateParam = (key, value, fallback) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === fallback) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const applyStackFilter = (techQuery) => {
    const next = new URLSearchParams(searchParams);
    next.delete("category");
    next.set("q", techQuery);
    setSearchParams(next, { replace: true });
    const target = document.getElementById("archive-heading");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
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

  const disciplineProjects = useMemo(
    () =>
      activeDiscipline.pairIds
        .map((id) => PROJECTS.find((project) => project.id === id))
        .filter(Boolean),
    [activeDiscipline]
  );

  const filteredProjects = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!trimmed) return true;
      const haystack = `${project.title} ${project.subtitle} ${project.description} ${project.architecture || ""} ${project.stack.join(
        " "
      )}`.toLowerCase();
      return haystack.includes(trimmed);
    });
  }, [selectedCategory, query]);

  const echoProject = useMemo(
    () => PROJECTS.find((project) => project.id === "echolv-xai"),
    []
  );

  const stackCounts = useMemo(() => {
    const counts = {};
    STACK_GROUPS.forEach((grp) => {
      grp.items.forEach((item) => {
        const needle = item.query.toLowerCase();
        counts[item.query] = PROJECTS.filter((p) =>
          `${p.title} ${p.description} ${p.architecture || ""} ${p.stack.join(" ")}`
            .toLowerCase()
            .includes(needle)
        ).length;
      });
    });
    return counts;
  }, []);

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
                Compare Paired Builds Across Domains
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

            <div className="fd-explorer-grid">
              {disciplineProjects.map((project) => (
                <article key={project.id} className="fd-compare-card">
                  <div className="fd-compare-media">
                    <img
                      src={project.imgPath}
                      width={1280}
                      height={800}
                      alt={`${project.title} preview`}
                      loading="lazy"
                    />
                  </div>
                  <div className="fd-compare-body">
                    <div className="fd-meta-line">
                      {project.category} — {project.year}
                    </div>
                    <h3 className="fd-h3" translate="no">
                      {project.title}
                    </h3>
                    <p className="fd-project-subtitle">{project.subtitle}</p>
                    <p className="fd-copy">{project.architecture || project.description}</p>
                    <div className="fd-stack-list">
                      {project.stack.map((tech) => (
                        <span key={tech} className="fd-tag" translate="no">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="fd-actions">
                      {project.demoLink && (
                        <a
                          href={project.demoLink}
                          target="_blank"
                          rel="noreferrer"
                          className="fd-btn fd-btn-primary fd-btn-sm"
                        >
                          Open Live Site
                        </a>
                      )}
                      <button
                        type="button"
                        className="fd-btn fd-btn-secondary fd-btn-sm"
                        onClick={() => onInspect(project.id)}
                      >
                        Case Study
                      </button>
                      <a
                        href={project.ghLink}
                        target="_blank"
                        rel="noreferrer"
                        className="fd-btn fd-btn-secondary fd-btn-sm"
                      >
                        Read Source
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="fd-band-white" aria-labelledby="archive-heading" data-reveal="">
        <div className="fd-container">
          <div className="fd-section-head">
            <div>
              <h2 id="archive-heading" className="fd-h2">
                Selected Projects and Experiments
              </h2>
              <p className="fd-copy">
                Filter all 11 builds by category, inspect architectural case studies, or search across frameworks and models.
              </p>
            </div>
            <Link to="/project" className="fd-btn fd-btn-secondary fd-btn-sm">
              Open Full Archive
            </Link>
          </div>

          <div className="fd-toolbar">
            <div className="fd-pill-row" role="group" aria-label="Filter projects by category">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selectedCategory === category}
                  className={`fd-pill ${selectedCategory === category ? "is-active" : ""}`}
                  onClick={() => updateParam("category", category, "All")}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="fd-toolbar-right">
              <span className="fd-count-badge" aria-live="polite">
                Showing {filteredProjects.length} of {PROJECTS.length} Builds
              </span>
              <label htmlFor="home-project-search" className="fd-sr-only">
                Search projects by title, stack, or architecture
              </label>
              <input
                ref={searchInputRef}
                id="home-project-search"
                name="projectSearch"
                type="search"
                autoComplete="off"
                className="fd-search"
                value={query}
                onChange={(event) => updateParam("q", event.target.value, "")}
                placeholder="Search React, Three.js, PyTorch… (Press /)"
              />
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="fd-empty-state" role="status" aria-live="polite">
              No projects match your current filter.{" "}
              <button
                type="button"
                className="fd-inline-reset"
                onClick={() => {
                  const next = new URLSearchParams(searchParams);
                  next.delete("category");
                  next.delete("q");
                  setSearchParams(next, { replace: true });
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="fd-archive-grid">
              {filteredProjects.map((project) => (
                <ProjectCards
                  key={project.id}
                  project={project}
                  onInspect={() => onInspect(project.id)}
                />
              ))}
            </div>
          )}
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
                  <div className="fd-meta-line" style={{ color: "#e2be69" }}>
                    Featured Research Pipeline
                  </div>
                  <h3 className="fd-h3" translate="no">
                    {echoProject.title}
                  </h3>
                  <p className="fd-copy">{echoProject.description}</p>

                  <div className="fd-pipeline-flow" aria-label="EchoLV-XAI Processing Stages">
                    {XAI_PIPELINE.map((step) => (
                      <div key={step.stage} className="fd-pipeline-step">
                        <div className="fd-pipeline-stage">{step.stage}</div>
                        <div className="fd-pipeline-detail">{step.detail}</div>
                      </div>
                    ))}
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
              <h3 className="fd-h3" style={{ marginBottom: 16 }}>
                Recent Pull Requests and Upstream Contributions
              </h3>
              <div className="fd-pr-ledger">
                {OPEN_SOURCE_HIGHLIGHTS.map((item) => (
                  <div key={item.repo} className="fd-pr-row">
                    <div className="fd-pr-repo" translate="no">
                      {item.repo}
                    </div>
                    <div className="fd-pr-note">{item.note}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="fd-band-white" aria-labelledby="background-heading" data-reveal="">
        <div className="fd-container">
          <div className="fd-profile-grid">
            <div>
              <h2 id="background-heading" className="fd-h2">
                Education, Leadership, and Capability Index
              </h2>
              <p className="fd-lead">
                Currently pursuing a Bachelor of Technology in Artificial Intelligence and Data Science while organizing campus engineering events and technical workshops.
              </p>

              <div className="fd-info-block">
                <h3 className="fd-h3">Academic Profile</h3>
                <ul className="fd-info-list">
                  <li>
                    <strong>Takshashila University</strong> — B.Tech in Artificial Intelligence and Data Science (2023–2027)
                  </li>
                  <li>
                    <strong>Cumulative GPA</strong> — 7.85 / 10
                  </li>
                  <li>
                    <strong>Focus Areas</strong> — Full-stack web engineering, interactive WebGL, and explainable ML pipelines
                  </li>
                </ul>
              </div>

              <div className="fd-info-block">
                <h3 className="fd-h3">Campus Leadership &amp; Hackathons</h3>
                <ul className="fd-info-list">
                  <li>President, AI and Data Science Department Association</li>
                  <li>Organizer, Auristra 2026 Symposium &amp; Lead Coordinator, Smart India Hackathon (SIH)</li>
                  <li>Competitor: SIH 2025, DATAthon SRM, XEclave (Xebia), SMVEC 24-Hour, Pravesha 2025</li>
                </ul>
              </div>
            </div>

            <div>
              <div className="fd-info-block">
                <h3 className="fd-h3">Interactive Stack Matrix</h3>
                <p className="fd-copy" style={{ marginBottom: 14 }}>
                  Select any technology below to filter matching projects in the archive above.
                </p>

                <div className="fd-stack-matrix">
                  {STACK_GROUPS.map((grp) => (
                    <div key={grp.group} className="fd-stack-group">
                      <div className="fd-stack-group-title">{grp.group}</div>
                      <div className="fd-stack-Matrix-items">
                        {grp.items.map((item) => {
                          const count = stackCounts[item.query] || 0;
                          const isActive =
                            query.trim().toLowerCase() === item.query.toLowerCase();
                          return (
                            <button
                              key={item.label}
                              type="button"
                              className={`fd-matrix-btn ${isActive ? "is-active" : ""}`}
                              onClick={() => applyStackFilter(item.query)}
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

              <div className="fd-contact-panel">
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
        </div>
      </section>
    </>
  );
}

export default Home2;
