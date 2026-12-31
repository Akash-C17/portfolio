import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  CATEGORIES,
  CORE_STACK,
  OPEN_SOURCE_HIGHLIGHTS,
  PROJECTS,
} from "../../data/portfolioData";

const AXIS_PAIRS = [
  {
    id: "spatial",
    label: "3D & Spatial Web",
    heading: "Two approaches to 3D on the web.",
    copy: "MergeForge maps 99 open-source repositories onto a 3D Fibonacci node sphere for quick issue discovery, while Hearth & Table models an interactive page-turning menu in React Three Fiber.",
    left: PROJECTS[0],
    right: PROJECTS[1],
  },
  {
    id: "commerce",
    label: "Full-Stack & Storefronts",
    heading: "Regional commerce built for speed.",
    copy: "Namma Dakshin runs multi-step React dining orders and branch maps, while BazaarKart delivers an Indian storefront with zero runtime framework dependencies.",
    left: PROJECTS[3],
    right: PROJECTS[4],
  },
  {
    id: "ai",
    label: "AI & Decision Systems",
    heading: "Explainable models and product prioritization.",
    copy: "EchoLV-XAI pairs cardiac U-Net++ segmentation with Grad-CAM and SHAP attributions, while PRIORA AI structures product trade-offs with ROI scoring.",
    left: PROJECTS[5],
    right: PROJECTS[6],
  },
];

function Home2() {
  const [seqId, setSeqId] = useState(PROJECTS[0].id);
  const [axisId, setAxisId] = useState(AXIS_PAIRS[0].id);
  const [indexCat, setIndexCat] = useState("All");
  const [indexQuery, setIndexQuery] = useState("");

  const seqItem = PROJECTS.find((p) => p.id === seqId) || PROJECTS[0];
  const activeAxis = AXIS_PAIRS.find((a) => a.id === axisId) || AXIS_PAIRS[0];
  const hearthItem = PROJECTS[1];
  const echoItem = PROJECTS[5];

  const filteredIndex = useMemo(() => {
    const q = indexQuery.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (indexCat !== "All" && p.category !== indexCat) return false;
      if (
        q &&
        !p.title.toLowerCase().includes(q) &&
        !p.stack.join(" ").toLowerCase().includes(q) &&
        !p.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [indexCat, indexQuery]);

  return (
    <div className="ts-flow">
      {/* Piece 2: Sequence — Selected Deployments */}
      <section className="ts-band-paper" aria-label="Selected deployments">
        <div className="ts-grid-piece piece-2">
          <div className="records">
            <h2 className="ts-heading" style={{ marginBottom: "1.5rem" }}>
              Recent live deployments
            </h2>
            <div className="ts-seq-list">
              {PROJECTS.slice(0, 5).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSeqId(item.id)}
                  className={`ts-seq-row ${seqItem.id === item.id ? "active" : ""}`}
                >
                  <span className="ts-seq-title">{item.title}</span>
                  <span className="ts-seq-meta">{item.stack.join(" · ")}</span>
                  <span className="ts-seq-link">{item.year}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="work">
            <div className="ts-plate">
              <img src={seqItem.imgPath} alt={seqItem.title} />
            </div>
            <div className="ts-pinboard-caption">
              <div>
                <strong>{seqItem.title}</strong> ·{" "}
                <span>{seqItem.description}</span>
              </div>
              {seqItem.demoLink ? (
                <a
                  href={seqItem.demoLink}
                  target="_blank"
                  rel="noreferrer"
                  className="ts-inline-link"
                >
                  Open site
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* Piece 3: Choice — Compare Two Views on One Axis (Swapped Deep Ground) */}
      <section className="ts-band-deep" aria-label="Architecture comparisons">
        <div className="ts-grid-piece piece-3">
          <h2 className="heading ts-heading">{activeAxis.heading}</h2>

          <div className="context">
            <div className="ts-choice-tabs" role="tablist" aria-label="Project comparison">
              {AXIS_PAIRS.map((pair) => (
                <button
                  key={pair.id}
                  type="button"
                  role="tab"
                  aria-selected={axisId === pair.id}
                  onClick={() => setAxisId(pair.id)}
                  className={`ts-choice-btn ${axisId === pair.id ? "active" : ""}`}
                >
                  {pair.label}
                </button>
              ))}
            </div>
            <p className="ts-copy">{activeAxis.copy}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1.25rem" }}>
              <a
                href={activeAxis.left.demoLink || activeAxis.left.ghLink}
                target="_blank"
                rel="noreferrer"
                className="ts-btn"
              >
                Inspect {activeAxis.left.title}
              </a>
              <a
                href={activeAxis.right.demoLink || activeAxis.right.ghLink}
                target="_blank"
                rel="noreferrer"
                className="ts-btn ts-btn-ghost"
              >
                Inspect {activeAxis.right.title}
              </a>
            </div>
          </div>

          <div className="work">
            <div className="ts-plate">
              <img src={activeAxis.left.imgPath} alt={activeAxis.left.title} />
            </div>
            <div className="ts-pinboard-caption" style={{ color: "var(--deep-ink)" }}>
              <strong style={{ color: "var(--deep-ink)" }}>{activeAxis.left.title}</strong>
              <span style={{ color: "var(--deep-muted)" }}>{activeAxis.left.stack.slice(0, 3).join(" · ")}</span>
            </div>
          </div>

          <div className="other">
            <div className="ts-plate">
              <img src={activeAxis.right.imgPath} alt={activeAxis.right.title} />
            </div>
            <div className="ts-pinboard-caption" style={{ color: "var(--deep-ink)" }}>
              <strong style={{ color: "var(--deep-ink)" }}>{activeAxis.right.title}</strong>
              <span style={{ color: "var(--deep-muted)" }}>{activeAxis.right.stack.slice(0, 3).join(" · ")}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Piece 4: Detail Plate on Paper */}
      <section className="ts-band-paper" aria-label="Featured 3D study">
        <div className="ts-grid-piece piece-4">
          <div className="work">
            <div className="ts-plate">
              <img src={hearthItem.imgPath} alt="Hearth & Table 3D Menu" />
            </div>
          </div>
          <div className="context">
            <h2 className="ts-heading" style={{ fontSize: "clamp(1.5rem, 2.4vw, 2.2rem)", marginBottom: "0.65rem" }}>
              Hearth &amp; Table 3D Menu
            </h2>
            <p className="ts-copy">
              Built with React 19, TypeScript, and React Three Fiber. Visitors turn pages
              between Starters, Mains, Desserts, Drinks, and Indian Kitchen directly on a
              floating 3D book surface, deployed via GitHub Actions.
            </p>
            <div style={{ marginTop: "1rem", display: "flex", gap: "1rem" }}>
              <a href={hearthItem.demoLink} target="_blank" rel="noreferrer" className="ts-inline-link">
                Open 3D menu
              </a>
              <a href={hearthItem.ghLink} target="_blank" rel="noreferrer" className="ts-inline-link">
                Read source
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Piece 5: New Context — AI Research & Open-Source Contributions (Deep Ground) */}
      <section className="ts-band-deep" aria-label="Applied AI and open source">
        <div className="ts-grid-piece piece-5">
          <h2 className="heading ts-heading">
            Applied AI &amp; open source.
          </h2>
          <div className="work ts-research-grid">
            <div>
              <div className="ts-plate">
                <img src={echoItem.imgPath} alt="EchoLV-XAI Architecture" />
              </div>
              <p className="ts-copy" style={{ marginTop: "1rem" }}>
                EchoLV-XAI pairs U-Net / U-Net++ Left Ventricle segmentation with ResNet-18
                classification, exposing Grad-CAM saliency maps and SHAP attributions for
                clinical interpretability.
              </p>
              <div style={{ marginTop: "0.9rem" }}>
                <a href={echoItem.ghLink} target="_blank" rel="noreferrer" className="ts-inline-link">
                  Inspect EchoLV-XAI on GitHub
                </a>
              </div>
            </div>

            <div>
              <div style={{ fontSize: "1.05rem", fontWeight: 600, marginBottom: "0.85rem" }}>
                Recent Open-Source Contributions
              </div>
              <div className="ts-pr-list">
                {OPEN_SOURCE_HIGHLIGHTS.map((pr) => (
                  <div key={pr.repo} className="ts-pr-row">
                    <div className="ts-pr-repo">{pr.repo}</div>
                    <div style={{ color: "var(--deep-muted)", marginTop: "0.2rem" }}>
                      {pr.note}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Piece 6: Full Project Index on Paper */}
      <section className="ts-band-paper" aria-label="Complete project directory">
        <div className="ts-grid-piece piece-6">
          <div className="records">
            <h2 className="ts-heading" style={{ marginBottom: "1.25rem" }}>
              Project directory
            </h2>

            <div className="ts-index-controls">
              <div className="ts-filter-row">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setIndexCat(cat)}
                    className={`ts-filter-pill ${indexCat === cat ? "active" : ""}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <input
                type="search"
                value={indexQuery}
                onChange={(e) => setIndexQuery(e.target.value)}
                placeholder="Filter by name or stack"
                aria-label="Filter projects by name or stack"
                className="ts-search-input"
              />
            </div>

            <div className="ts-index-table">
              {filteredIndex.map((p) => (
                <div key={p.id} className="ts-index-row">
                  <div>
                    <strong style={{ fontSize: "1.05rem" }}>{p.title}</strong>
                    <div style={{ fontSize: "0.84rem", color: "var(--ink-muted)" }}>
                      {p.category}
                    </div>
                  </div>
                  <div style={{ fontSize: "0.9rem", color: "var(--ink-muted)" }}>
                    {p.stack.join(" · ")}
                  </div>
                  <div style={{ fontSize: "0.92rem", color: "var(--ink-muted)" }}>
                    {p.subtitle}
                  </div>
                  <div className="ts-index-actions">
                    <a
                      href={p.ghLink}
                      target="_blank"
                      rel="noreferrer"
                      className="ts-inline-link"
                    >
                      Source
                    </a>
                    {p.demoLink && (
                      <a
                        href={p.demoLink}
                        target="_blank"
                        rel="noreferrer"
                        className="ts-inline-link"
                      >
                        Live demo
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Piece 7: Role, Leadership & Technical Stack */}
      <section className="ts-band-paper" style={{ paddingTop: 0 }} aria-label="Role and technical stack">
        <div className="ts-grid-piece piece-7">
          <div className="work">
            <h2 className="ts-heading" style={{ fontSize: "clamp(1.4rem, 2.2vw, 2rem)", marginBottom: "0.75rem" }}>
              Engineering &amp; Leadership
            </h2>
            <p className="ts-copy">
              <strong>B.Tech Artificial Intelligence &amp; Data Science</strong>
              <br />
              Takshashila University, Tindivanam (2023–2027 · CGPA 7.85/10)
            </p>
            <p className="ts-copy" style={{ marginTop: "0.9rem" }}>
              <strong>President, AI &amp; Data Science Association</strong>
              <br />
              Organizer for Auristra 2026 &amp; TU 24-Hour Hackathon, and Lead Coordinator
              for Smart India Hackathon (SIH).
            </p>
          </div>

          <div className="context">
            <h2 className="ts-heading" style={{ fontSize: "clamp(1.4rem, 2.2vw, 2rem)" }}>
              Core Stack
            </h2>
            <div className="ts-stack-list">
              {CORE_STACK.map((tech) => (
                <span key={tech} className="ts-stack-item">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Piece 9: Closing Enquiry (Deep Ground) */}
      <section className="ts-band-deep" aria-label="Contact and next steps">
        <div className="ts-grid-piece piece-9">
          <h2 className="heading ts-heading">
            Let’s build software together.
          </h2>
          <p className="context ts-copy">
            Based in Tamil Nadu, India. Write directly for internships, full-stack
            product builds, or applied machine learning work.
          </p>
          <div className="action">
            <a href="mailto:cakashpvt@gmail.com" className="ts-btn">
              Email cakashpvt@gmail.com
            </a>
            <Link to="/resume" className="ts-btn ts-btn-ghost">
              Read resume
            </Link>
            <a
              href="https://www.linkedin.com/in/akashcdaeng"
              target="_blank"
              rel="noreferrer"
              className="ts-btn ts-btn-ghost"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home2;
