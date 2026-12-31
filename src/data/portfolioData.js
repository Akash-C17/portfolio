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
    architecture:
      "Static-exported Next.js 16 App Router workspace pairing an interactive 3D molecular cluster canvas with a typed project catalog, issue triage filters, and contributor progress panels.",
    highlights: [
      "Indexes 99 curated starter repositories across Beginner, Intermediate, and Advanced tracks.",
      "Interactive orbital cluster with camera reset, zoom controls, and direct issue assignment links.",
      "Static GitHub Pages build pipeline configured cleanly with zero runtime server dependencies.",
    ],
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
    architecture:
      "Procedural Three.js book geometry driven by React Three Fiber frame interpolation, dynamic canvas-painted menu textures, and responsive pointer/keyboard page turning.",
    highlights: [
      "Five paginated culinary spreads rendered onto dynamic high-DPI canvas textures in 3D space.",
      "Spring-eased page turn angles with synchronized lighting and subtle depth shadow falloff.",
      "Accessible category jump buttons synced directly with 3D spread state.",
    ],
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
    architecture:
      "Custom glyph-sampling engine extracting pixel coordinates from offscreen typography masks and spawning theme-driven particle and vector botanical systems on HTML5 Canvas.",
    highlights: [
      "Real-time glyph particle growth across Flower, Halloween, and Five Elements palettes.",
      "Deterministic PNG raster snapshot, clean vector SVG path export, and animated poster rendering.",
      "Zero external rendering frameworks—pure DOM and 2D Canvas math for crisp 60fps interaction.",
    ],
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
    architecture:
      "Multi-route React 18 application managing persistent cart, itemized GST and coupon calculations, virtual dining wallet balances, and interactive table slot bookings.",
    highlights: [
      "18 curated dishes filterable by 7 regional categories with dietary and spice indicators.",
      "Live order drawer computing subtotals, promo code discounts, GST tax lines, and wallet balance.",
      "Dedicated table reservation workflow with party size, slot validation, and booking summary.",
    ],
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
    architecture:
      "Modular vanilla ES6+ state architecture with localized dictionary maps, localStorage cart/wishlist persistence, and simulated UPI/RuPay/COD checkout validation.",
    highlights: [
      "Runtime EN/HI/TA language switcher updating catalog labels, navigation, and delivery messaging.",
      "Indian 6-digit pincode validator estimating metro vs. regional delivery windows and fees.",
      "Slide-over cart and wishlist drawers built without bundler or UI library overhead.",
    ],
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
    architecture:
      "Two-stage deep learning diagnostic pipeline pairing encoder-decoder cardiac ventricle segmentation with ResNet-18 classification and multi-method visual attribution overlays.",
    highlights: [
      "U-Net and nested U-Net++ models trained for pixel-level Left Ventricle boundary extraction.",
      "ResNet-18 echocardiogram classifier instrumented with Grad-CAM spatial activation maps.",
      "SHAP feature attribution layer quantifying regional contribution to clinical predictions.",
    ],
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
    architecture:
      "Typed Next.js workspace using Zustand stores to evaluate roadmap candidates against weighted impact, effort, dependency risk, and AI-assisted synthesis criteria.",
    highlights: [
      "Configurable scoring matrix balancing customer reach, revenue impact, and build complexity.",
      "Structured constraint evaluator flagging engineering bottlenecks before sprint commitment.",
      "Reactive state transitions powered by normalized Zustand stores and clean TypeScript interfaces.",
    ],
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
    architecture:
      "Component-driven React 18 destination directory structuring historical metadata, seasonal travel advisories, and multi-stop heritage circuit cards.",
    highlights: [
      "Curated entries for Chola temples, Mahabalipuram monuments, and coastal literary memorials.",
      "Practical travel reference covering darshan timings, climate windows, and route pairings.",
      "Responsive grid tuned across mobile travelers and desktop itinerary planning.",
    ],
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
    architecture:
      "Vite-bundled WebGL scene orchestrating camera transitions across interactive 3D resume checkpoints with typed React HUD overlays.",
    highlights: [
      "Direct Three.js scene lifecycle integration cleanly managed inside React TypeScript hooks.",
      "Camera waypoint navigation moving smoothly between education, skills, and project stations.",
      "Lightweight Vite production bundle deployed automatically to GitHub Pages.",
    ],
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
    architecture:
      "Semantic static frontend introducing curriculum tracks, student progress workflows, and onboarding CTAs paired with a Supabase/PostgreSQL full-stack core.",
    highlights: [
      "Clear track structure breaking down data structures, algorithms, and mock interview paths.",
      "Fast zero-framework static footprint optimized for instant first paint on campus networks.",
      "Pairs with full relational user, submission, XP, and heatmap workflows in the main platform.",
    ],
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
    architecture:
      "Modular Scikit-Learn text preprocessing and TF-IDF feature pipeline paired with serialized Logistic Regression inference and interactive confidence inspection in Streamlit.",
    highlights: [
      "Stopword cleaning, tokenization, and n-gram TF-IDF vectorization across news datasets.",
      "Fast linear Logistic Regression inference returning binary credibility label and score.",
      "Interactive article testing UI allowing real-time headline and body verification.",
    ],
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

export const STACK_GROUPS = [
  {
    group: "Frontend and 3D Web",
    items: [
      { label: "React", query: "React", note: "React 18/19 SPA and SSR builds" },
      { label: "Next.js", query: "Next.js", note: "App Router and static exports" },
      { label: "TypeScript", query: "TypeScript", note: "End-to-end typed state and APIs" },
      { label: "Three.js", query: "Three.js", note: "WebGL scenes and React Three Fiber" },
      { label: "Tailwind CSS", query: "Tailwind", note: "Design systems and utility UI" },
      { label: "HTML5 Canvas", query: "Canvas", note: "2D generative graphics and exports" },
    ],
  },
  {
    group: "AI, Machine Learning, and Data",
    items: [
      { label: "Python", query: "Python", note: "ML pipelines and data workflows" },
      { label: "PyTorch", query: "PyTorch", note: "Segmentation and ResNet training" },
      { label: "Scikit-Learn", query: "Scikit-Learn", note: "NLP classification and TF-IDF" },
      { label: "Grad-CAM & SHAP", query: "SHAP", note: "Visual and feature model XAI" },
      { label: "Streamlit", query: "Streamlit", note: "Rapid ML evaluation apps" },
    ],
  },
  {
    group: "Backend, Databases, and DevOps",
    items: [
      { label: "Node.js", query: "Node", note: "REST services and build tooling" },
      { label: "PostgreSQL & Supabase", query: "Supabase", note: "Relational schemas and auth" },
      { label: "MongoDB & Redis", query: "MongoDB", note: "Document stores and leaderboards" },
      { label: "Docker & GitHub Actions", query: "GitHub", note: "CI/CD pipelines and Pages deploy" },
    ],
  },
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
