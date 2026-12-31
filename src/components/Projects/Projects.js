import React, { useMemo, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import projectHub from "../../Assets/Projects/projecthub.png";
import foodMenu3d from "../../Assets/Projects/3d-foodmenu.png";
import textGlyph from "../../Assets/Projects/text-glyph.png";
import prioraAi from "../../Assets/Projects/priora-ai.png";
import echolvXai from "../../Assets/Projects/echolv-xai.png";
import nammaDakshin from "../../Assets/Projects/namma-dakshin.png";
import sampleEcom from "../../Assets/Projects/sample-ecom.png";
import travelGuideTn from "../../Assets/Projects/travelguide-tn.png";
import threejsResume from "../../Assets/Projects/threejs-resume.png";
import leetFoundation from "../../Assets/Projects/leetfoundation.png";
import fakeNewsDetector from "../../Assets/Projects/fake-news-detector.png";

const CATEGORIES = [
  "All",
  "3D & Creative Web",
  "Full-Stack & Web Apps",
  "AI / ML & GenAI",
];

const ALL_PROJECTS = [
  {
    index: "01",
    category: "3D & Creative Web",
    imgPath: projectHub,
    title: "MergeForge (ProjectHub)",
    tags: ["Next.js 16", "React 19", "TypeScript", "3D Molecular UI"],
    description:
      "Interactive 3D Molecular Space & Student Engineering Hub for 99 open-source starter projects, live GitHub issues, assignees, PR tracking, and contributor onboarding.",
    ghLink: "https://github.com/Akash-C17/projecthub",
    demoLink: "https://akash-c17.github.io/projecthub/",
  },
  {
    index: "02",
    category: "3D & Creative Web",
    imgPath: foodMenu3d,
    title: "Hearth & Table — 3D Menu",
    tags: ["React 19", "TypeScript", "Three.js", "React Three Fiber"],
    description:
      "Interactive floating 3D fine-dining restaurant menu in a royal editorial aesthetic with smooth page-turning across Starters, Mains, Desserts, Drinks, and Indian Kitchen.",
    ghLink: "https://github.com/Akash-C17/3d_foodmenu",
    demoLink: "https://akash-c17.github.io/3d_foodmenu/",
  },
  {
    index: "03",
    category: "3D & Creative Web",
    imgPath: textGlyph,
    title: "FloweryText — Generative Studio",
    tags: ["JavaScript", "HTML5 Canvas", "Generative Art"],
    description:
      "Generative typography studio where typed words bloom across Flower, Halloween, and 5 Elements worlds with interactive palettes and instant PNG, SVG, and poster exports.",
    ghLink: "https://github.com/Akash-C17/text-glyph",
    demoLink: "https://akash-c17.github.io/text-glyph/",
  },
  {
    index: "04",
    category: "AI / ML & GenAI",
    imgPath: prioraAi,
    title: "PRIORA AI",
    tags: ["Next.js 16", "TypeScript", "Zustand", "GenAI"],
    description:
      "GenAI-powered product decision and feature prioritization platform featuring ROI scoring matrices, engineering constraint evaluation, and structured trade-off analysis.",
    ghLink: "https://github.com/Akash-C17/Prioritizer_app",
  },
  {
    index: "05",
    category: "AI / ML & GenAI",
    imgPath: echolvXai,
    title: "EchoLV-XAI",
    tags: ["Python", "PyTorch", "U-Net++", "Grad-CAM & SHAP"],
    description:
      "Explainable AI research prototype for Left Ventricle segmentation (U-Net / U-Net++) and ResNet-18 classification on echocardiograms with Grad-CAM & SHAP interpretability.",
    ghLink: "https://github.com/Akash-C17/EchoLV-XAI",
  },
  {
    index: "06",
    category: "Full-Stack & Web Apps",
    imgPath: nammaDakshin,
    title: "Namma Dakshin",
    tags: ["React 18", "Tailwind CSS", "React Router"],
    description:
      "South Indian restaurant ordering, table reservation, and culinary showcase app featuring an 18-dish curated menu across 7 categories, interactive order tray with promo codes & GST calculation, and wallet top-up.",
    ghLink: "https://github.com/Akash-C17/namma-dakshin",
    demoLink: "https://akash-c17.github.io/namma-dakshin/",
  },
  {
    index: "07",
    category: "Full-Stack & Web Apps",
    imgPath: sampleEcom,
    title: "BazaarKart.in",
    tags: ["HTML5", "CSS3", "JavaScript ES6+"],
    description:
      "Responsive, zero-dependency Indian e-commerce storefront featuring INR (₹) pricing, 6-digit Indian pincode delivery verification, language switching, persistent cart/wishlist drawers, and simulated UPI/RuPay/COD checkout.",
    ghLink: "https://github.com/Akash-C17/sample_e-com",
    demoLink: "https://akash-c17.github.io/sample_e-com/",
  },
  {
    index: "08",
    category: "Full-Stack & Web Apps",
    imgPath: travelGuideTn,
    title: "TamilNadu Guide",
    tags: ["React 18", "Bootstrap 5", "Tourism UI"],
    description:
      "Regional heritage and tour-guiding platform showcasing sacred Dravidian temples, UNESCO World Heritage monuments, and coastal & literary memorials across Tamil Nadu with visiting hours, season guides, and curated tours.",
    ghLink: "https://github.com/Akash-C17/travelguide-tn",
    demoLink: "https://akash-c17.github.io/travelguide-tn/",
  },
  {
    index: "09",
    category: "3D & Creative Web",
    imgPath: threejsResume,
    title: "3D Interactive Web Resume",
    tags: ["React", "TypeScript", "Three.js", "Vite"],
    description:
      "Spatial interactive 3D web resume experiment built with React, TypeScript, Three.js, and Vite, deployed live via GitHub Pages.",
    ghLink: "https://github.com/Akash-C17/three.js_experiment-",
    demoLink: "https://akash-c17.github.io/three.js_experiment-/",
  },
  {
    index: "10",
    category: "Full-Stack & Web Apps",
    imgPath: leetFoundation,
    title: "LeetFoundation",
    tags: ["HTML5", "CSS3", "EdTech UI"],
    description:
      "Public landing page and onboarding experience for LeetFoundation — a structured coding practice, compiler, and placement progress tracking platform.",
    ghLink: "https://github.com/Akash-C17/public_landing_page",
    demoLink: "https://akash-c17.github.io/public_landing_page/",
  },
  {
    index: "11",
    category: "AI / ML & GenAI",
    imgPath: fakeNewsDetector,
    title: "Fake News Detector",
    tags: ["Python", "Scikit-Learn", "TF-IDF", "Streamlit"],
    description:
      "End-to-end NLP fake news classification pipeline using TF-IDF vectorization and Logistic Regression served through an interactive Streamlit web application.",
    ghLink: "https://github.com/Akash-C17/fake_news_detector_ml_model",
  },
];

function Projects() {
  const [activeCat, setActiveCat] = useState("All");

  const visibleProjects = useMemo(() => {
    if (activeCat === "All") return ALL_PROJECTS;
    return ALL_PROJECTS.filter((p) => p.category === activeCat);
  }, [activeCat]);

  return (
    <Container fluid className="project-section">
      <Container>
        <h1 className="project-heading">
          SELECTED <strong className="purple">PROJECTS</strong>
        </h1>
        <p className="project-subheading">
          Live web apps, 3D interactive experiences, and AI/ML systems engineered on GitHub.
        </p>

        <div className="project-filter-bar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              className={`project-filter-btn ${activeCat === cat ? "active" : ""}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          {visibleProjects.map((project) => (
            <Col lg={4} md={6} className="project-card" key={project.index}>
              <ProjectCard
                index={project.index}
                imgPath={project.imgPath}
                isBlog={false}
                title={project.title}
                tags={project.tags}
                description={project.description}
                ghLink={project.ghLink}
                demoLink={project.demoLink}
              />
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
