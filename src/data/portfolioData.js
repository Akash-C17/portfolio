import projectHub from "../Assets/Projects/projecthub.png";
import foodMenu3d from "../Assets/Projects/3d-foodmenu.png";
import textGlyph from "../Assets/Projects/text-glyph.png";
import prioraAi from "../Assets/Projects/priora-ai.png";
import echolvXai from "../Assets/Projects/echolv-xai.png";
import nammaDakshin from "../Assets/Projects/namma-dakshin.png";
import sampleEcom from "../Assets/Projects/sample-ecom.png";
import travelGuideTn from "../Assets/Projects/travelguide-tn.png";
import threejsResume from "../Assets/Projects/threejs-resume.png";
import leetFoundation from "../Assets/Projects/leetfoundation.png";
import fakeNewsDetector from "../Assets/Projects/fake-news-detector.png";

export const CATEGORIES = [
  "All",
  "3D & Creative",
  "Full-Stack",
  "AI & ML",
];

export const PROJECTS = [
  {
    id: "projecthub",
    title: "MergeForge",
    subtitle: "3D Open-Source Engineering Hub",
    category: "3D & Creative",
    year: "December 2026",
    imgPath: projectHub,
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS"],
    description:
      "Interactive 3D molecular node space and contributor hub covering 99 open-source starter projects, live GitHub issues, assignees, and pull request tracking.",
    ghLink: "https://github.com/Akash-C17/projecthub",
    demoLink: "https://akash-c17.github.io/projecthub/",
  },
  {
    id: "3d-foodmenu",
    title: "Hearth & Table",
    subtitle: "Floating 3D Restaurant Menu",
    category: "3D & Creative",
    year: "December 2026",
    imgPath: foodMenu3d,
    stack: ["React 19", "TypeScript", "Three.js", "React Three Fiber"],
    description:
      "Interactive floating 3D restaurant menu with smooth page turns across Starters, Mains, Desserts, Drinks, and Indian Kitchen.",
    ghLink: "https://github.com/Akash-C17/3d_foodmenu",
    demoLink: "https://akash-c17.github.io/3d_foodmenu/",
  },
  {
    id: "text-glyph",
    title: "FloweryText",
    subtitle: "Generative Typography Studio",
    category: "3D & Creative",
    year: "December 2026",
    imgPath: textGlyph,
    stack: ["JavaScript", "HTML5 Canvas", "Generative Art"],
    description:
      "Type any word and watch it bloom across Flower, Halloween, and 5 Elements visual worlds with PNG, SVG, and looping poster export.",
    ghLink: "https://github.com/Akash-C17/text-glyph",
    demoLink: "https://akash-c17.github.io/text-glyph/",
  },
  {
    id: "namma-dakshin",
    title: "Namma Dakshin",
    subtitle: "South Indian Restaurant & Ordering",
    category: "Full-Stack",
    year: "2026",
    imgPath: nammaDakshin,
    stack: ["React 18", "Tailwind CSS", "React Router"],
    description:
      "South Indian dining, table reservation, and ordering web app with an 18-dish menu across 7 categories, promo codes, GST cart, and wallet top-up.",
    ghLink: "https://github.com/Akash-C17/namma-dakshin",
    demoLink: "https://akash-c17.github.io/namma-dakshin/",
  },
  {
    id: "sample-ecom",
    title: "BazaarKart.in",
    subtitle: "Indian E-Commerce Storefront",
    category: "Full-Stack",
    year: "2026",
    imgPath: sampleEcom,
    stack: ["HTML5", "CSS3", "JavaScript ES6+"],
    description:
      "Zero-dependency Indian storefront with INR pricing, 6-digit pincode delivery check, English/Hindi/Tamil switcher, cart/wishlist drawers, and checkout.",
    ghLink: "https://github.com/Akash-C17/sample_e-com",
    demoLink: "https://akash-c17.github.io/sample_e-com/",
  },
  {
    id: "echolv-xai",
    title: "EchoLV-XAI",
    subtitle: "Explainable Cardiac Imaging AI",
    category: "AI & ML",
    year: "2026",
    imgPath: echolvXai,
    stack: ["Python", "PyTorch", "U-Net++", "Grad-CAM", "SHAP"],
    description:
      "Explainable AI research prototype for Left Ventricle segmentation (U-Net and U-Net++) and ResNet-18 echocardiogram classification with Grad-CAM and SHAP.",
    ghLink: "https://github.com/Akash-C17/EchoLV-XAI",
  },
  {
    id: "priora-ai",
    title: "PRIORA AI",
    subtitle: "GenAI Product Decision System",
    category: "AI & ML",
    year: "2026",
    imgPath: prioraAi,
    stack: ["Next.js 16", "TypeScript", "Zustand", "Framer Motion"],
    description:
      "GenAI-powered feature prioritization tool combining ROI scoring, engineering constraint evaluation, and structured trade-off analysis.",
    ghLink: "https://github.com/Akash-C17/Prioritizer_app",
  },
  {
    id: "travelguide-tn",
    title: "TamilNadu Guide",
    subtitle: "Regional Heritage & Tourism",
    category: "Full-Stack",
    year: "2026",
    imgPath: travelGuideTn,
    stack: ["React 18", "Bootstrap 5"],
    description:
      "Regional tour-guiding site featuring Dravidian temples, UNESCO World Heritage monuments, visiting hours, seasonal tips, and curated routes.",
    ghLink: "https://github.com/Akash-C17/travelguide-tn",
    demoLink: "https://akash-c17.github.io/travelguide-tn/",
  },
  {
    id: "threejs-resume",
    title: "3D Web Resume",
    subtitle: "Spatial Interactive Portfolio",
    category: "3D & Creative",
    year: "2026",
    imgPath: threejsResume,
    stack: ["React", "TypeScript", "Three.js", "Vite"],
    description:
      "Interactive 3D developer resume experiment built with React, TypeScript, Three.js, and Vite.",
    ghLink: "https://github.com/Akash-C17/three.js_experiment-",
    demoLink: "https://akash-c17.github.io/three.js_experiment-/",
  },
  {
    id: "leetfoundation",
    title: "LeetFoundation",
    subtitle: "Coding Practice Landing Page",
    category: "Full-Stack",
    year: "2026",
    imgPath: leetFoundation,
    stack: ["HTML5", "CSS3", "UI Design"],
    description:
      "Public landing and onboarding page for LeetFoundation, a structured coding practice and placement preparation platform.",
    ghLink: "https://github.com/Akash-C17/public_landing_page",
    demoLink: "https://akash-c17.github.io/public_landing_page/",
  },
  {
    id: "fake-news-detector",
    title: "Fake News Detector",
    subtitle: "NLP Credibility Classifier",
    category: "AI & ML",
    year: "2026",
    imgPath: fakeNewsDetector,
    stack: ["Python", "Scikit-Learn", "TF-IDF", "Streamlit"],
    description:
      "End-to-end NLP classification pipeline using TF-IDF vectorization and Logistic Regression served inside a Streamlit web application.",
    ghLink: "https://github.com/Akash-C17/fake_news_detector_ml_model",
  },
];

export const OPEN_SOURCE_HIGHLIGHTS = [
  { repo: "openslop/openslop", note: "Fixed media thumbnail inset outline alignment (#1885)" },
  { repo: "HarshDubey23/SELLABLE", note: "Decimal budget parsing and 500-char CLI intent validation (#453)" },
  { repo: "harsha6107/mcp-hitl-guard", note: "Added SafeJsonlView.from_bytes() helper and documentation (#88)" },
  { repo: "Veer376/browser-sense", note: "Added --reload and --stays listener flags (#58, #59)" },
  { repo: "mohmad-dev/egypt-id-js", note: "Added governorate region and age-in-weeks helpers (#90)" },
  { repo: "daniel-b92/bruno-vs-code-extension", note: "Multiline description quote diagnostics fix" },
];

export const CORE_STACK = [
  "Python",
  "TypeScript",
  "JavaScript",
  "SQL & PostgreSQL",
  "React.js",
  "Next.js",
  "Three.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Supabase",
  "Redis",
  "PyTorch",
  "Tailwind CSS",
  "Docker",
  "GitHub Actions",
  "AWS",
];
