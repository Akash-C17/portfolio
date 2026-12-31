import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  CATEGORIES,
  CORE_STACK,
  OPEN_SOURCE_HIGHLIGHTS,
  PROJECTS,
} from "../../data/portfolioData";
import ProjectCards from "../Projects/ProjectCards";

const DISCIPLINES = [
  {
    id: "3D & Creative",
    label: "3D & Creative",
    summary:
      "Browser canvases built with WebGL, Three.js, and custom canvas pipelines where interaction and rendering performance drive the interface.",
    pairIds: ["3d-foodmenu", "text-glyph"],
  },
  {
    id: "Full-Stack",
    label: "Full-Stack",
    summary:
      "Production React and Next.js applications spanning marketplace state, project discovery workflows, and regional cultural directories.",
    pairIds: ["projecthub", "namma-dakshin"],
  },
  {
    id: "AI & ML",
    label: "AI & ML",
    summary:
      "Explainable ML research interfaces, local-first AI prioritization tools, and NLP classification pipelines.",
    pairIds: ["echolv-xai", "priora-ai"],
  },
];

function Home2() {
  const [selectedDiscipline, setSelectedDiscipline] = useState(DISCIPLINES[0].id);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");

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
      const haystack = `${project.title} ${project.subtitle} ${project.description} ${project.stack.join(
        " "
      )}`.toLowerCase();
      return haystack.includes(trimmed);
    });
  }, [selectedCategory, query]);

  const echoProject = useMemo(
    () => PROJECTS.find((project) => project.id === "echolv-xai"),
    []
  );

  return (
    <>
      <section className="fd-band-ice" aria-labelledby="discipline-heading">
        <div className="fd-container">
          <div className="fd-section-head">
            <div>
              <h2 id="discipline-heading" className="fd-h2">
                Compare paired builds across domains
              </h2>
              <p className="fd-copy">{activeDiscipline.summary}</p>
            </div>

            <div className="fd-pill-row" role="tablist" aria-label="Engineering disciplines">
              {DISCIPLINES.map((discipline) => (
                <button
                  key={discipline.id}
                  type="button"
                  role="tab"
                  aria-selected={discipline.id === selectedDiscipline}
                  className={`fd-pill ${
                    discipline.id === selectedDiscipline ? "is-active" : ""
                  }`}
                  onClick={() => setSelectedDiscipline(discipline.id)}
                >
                  {discipline.label}
                </button>
              ))}
            </div>
          </div>

          <div className="fd-explorer-grid">
            {disciplineProjects.map((project) => (
              <article key={project.id} className="fd-compare-card">
                <div className="fd-compare-media">
                  <img src={project.imgPath} alt={`${project.title} preview`} loading="lazy" />
                </div>
                <div className="fd-compare-body">
                  <div className="fd-meta-line">
                    {project.category} — {project.year}
                  </div>
                  <h3 className="fd-h3">{project.title}</h3>
                  <p className="fd-project-subtitle">{project.subtitle}</p>
                  <p className="fd-copy">{project.description}</p>
                  <div className="fd-stack-list">
                    {project.stack.map((tech) => (
                      <span key={tech} className="fd-tag">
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
                        Open live site
                      </a>
                    )}
                    <a
                      href={project.ghLink}
                      target="_blank"
                      rel="noreferrer"
                      className="fd-btn fd-btn-secondary fd-btn-sm"
                    >
                      Read source
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="fd-band-white" aria-labelledby="archive-heading">
        <div className="fd-container">
          <div className="fd-section-head">
            <div>
              <h2 id="archive-heading" className="fd-h2">
                Selected projects and experiments
              </h2>
              <p className="fd-copy">
                Filter all eleven builds by category or search across titles, architectures, and libraries.
              </p>
            </div>
            <Link to="/project" className="fd-btn fd-btn-secondary fd-btn-sm">
              Open dedicated archive page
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
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <input
              type="search"
              className="fd-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search title, stack, or focus"
              aria-label="Search projects"
            />
          </div>

          {filteredProjects.length === 0 ? (
            <div className="fd-empty-state">
              No projects match your current filter. Clear the search query or switch back to All.
            </div>
          ) : (
            <div className="fd-archive-grid">
              {filteredProjects.map((project) => (
                <ProjectCards key={project.id} project={project} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="fd-band-navy" aria-labelledby="oss-heading">
        <div className="fd-container">
          <div className="fd-oss-grid">
            <div>
              <h2 id="oss-heading" className="fd-h2">
                Open-source fixes and AI research
              </h2>
              <p className="fd-lead">
                Beyond personal apps, I maintain explainability tooling and contribute bug fixes, documentation, and testing improvements to external repositories.
              </p>

              {echoProject && (
                <div className="fd-featured-box">
                  <div className="fd-meta-line" style={{ color: "#e0b84c" }}>
                    Featured repository
                  </div>
                  <h3 className="fd-h3">{echoProject.title}</h3>
                  <p className="fd-copy">{echoProject.description}</p>
                  <div className="fd-stack-list">
                    {echoProject.stack.map((tech) => (
                      <span key={tech} className="fd-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="fd-actions">
                    <a
                      href={echoProject.ghLink}
                      target="_blank"
                      rel="noreferrer"
                      className="fd-btn fd-btn-secondary fd-btn-sm"
                    >
                      Inspect EchoLV-XAI
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div>
              <h3 className="fd-h3" style={{ marginBottom: 16 }}>
                Recent pull requests and upstream contributions
              </h3>
              <div className="fd-pr-ledger">
                {OPEN_SOURCE_HIGHLIGHTS.map((item) => (
                  <div key={item.repo} className="fd-pr-row">
                    <div className="fd-pr-repo">{item.repo}</div>
                    <div className="fd-pr-note">{item.note}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="fd-band-white" aria-labelledby="background-heading">
        <div className="fd-container">
          <div className="fd-profile-grid">
            <div>
              <h2 id="background-heading" className="fd-h2">
                Education, leadership, and core stack
              </h2>
              <p className="fd-lead">
                Currently pursuing a Bachelor of Technology in Artificial Intelligence and Data Science while leading campus engineering events and technical workshops.
              </p>

              <div className="fd-info-block">
                <h3 className="fd-h3">Academic profile</h3>
                <ul className="fd-info-list">
                  <li>
                    <strong>Takshashila University</strong> — B.Tech in Artificial Intelligence and Data Science (2023–2027)
                  </li>
                  <li>
                    <strong>Cumulative GPA</strong> — 7.85 / 10
                  </li>
                  <li>
                    <strong>Focus areas</strong> — Full-stack web engineering, interactive WebGL, and explainable ML pipelines
                  </li>
                </ul>
              </div>

              <div className="fd-info-block">
                <h3 className="fd-h3">Campus leadership</h3>
                <ul className="fd-info-list">
                  <li>President, AI and Data Science Department Association</li>
                  <li>Organizer, Auristra 2026 Technical Symposium</li>
                  <li>Lead Coordinator, Smart India Hackathon (SIH) internal rounds</li>
                </ul>
              </div>
            </div>

            <div>
              <div className="fd-info-block">
                <h3 className="fd-h3">Core technologies</h3>
                <p className="fd-copy">
                  Libraries, runtimes, and tools used across shipped projects and current coursework.
                </p>
                <div className="fd-stack-list" style={{ marginBottom: 0 }}>
                  {CORE_STACK.map((tool) => (
                    <span key={tool} className="fd-tag">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="fd-contact-panel">
                <div>
                  <h3 className="fd-h3">Start a conversation</h3>
                  <p className="fd-copy">
                    Available for software engineering internships, collaborative builds, and research projects.
                  </p>
                </div>
                <div className="fd-actions">
                  <a
                    href="mailto:akashaadhi17@gmail.com"
                    className="fd-btn fd-btn-primary fd-btn-sm"
                  >
                    Send email
                  </a>
                  <a
                    href="https://github.com/Akash-C17"
                    target="_blank"
                    rel="noreferrer"
                    className="fd-btn fd-btn-secondary fd-btn-sm"
                  >
                    GitHub profile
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
