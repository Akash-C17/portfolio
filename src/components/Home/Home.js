import React, { useState } from "react";
import { Link } from "react-router-dom";
import Home2 from "./Home2";
import { PROJECTS } from "../../data/portfolioData";

const PINBOARD_ITEMS = PROJECTS.slice(0, 5);

function Home() {
  const [featuredId, setFeaturedId] = useState(PINBOARD_ITEMS[0].id);
  const featured =
    PINBOARD_ITEMS.find((p) => p.id === featuredId) || PINBOARD_ITEMS[0];
  const miniatures = PINBOARD_ITEMS.filter((p) => p.id !== featured.id).slice(0, 4);

  return (
    <main>
      <section className="ts-pinboard" aria-label="Introduction and selected work">
        <nav className="menu" data-ts-menu aria-label="Primary">
          <Link to="/" rel="home" data-ts-home="">
            Akash
          </Link>
          <Link to="/project">Projects</Link>
          <Link to="/about">About</Link>
          <Link to="/resume">Resume</Link>
          <a
            href="https://github.com/Akash-C17"
            target="_blank"
            rel="noreferrer"
            data-ts-keep=""
          >
            GitHub
          </a>
        </nav>

        <h1 className="title">Software, 3D Web &amp; Applied AI.</h1>

        <p className="context">
          B.Tech Artificial Intelligence &amp; Data Science undergraduate building
          React and Next.js applications, Three.js spaces, and PyTorch computer-vision
          prototypes in Tamil Nadu.
        </p>

        <div className="pin-action">
          <Link to="/project" className="ts-btn">
            Browse 11 projects
          </Link>
          <Link to="/resume" className="ts-btn ts-btn-ghost">
            View resume
          </Link>
        </div>

        <div className="work">
          <div className="ts-pinboard-plate">
            <img src={featured.imgPath} alt={`${featured.title} interface`} />
          </div>
          <div className="ts-pinboard-caption">
            <div>
              <strong>{featured.title}</strong> ·{" "}
              <span>{featured.subtitle}</span>
            </div>
            {featured.demoLink ? (
              <a
                href={featured.demoLink}
                target="_blank"
                rel="noreferrer"
                className="ts-inline-link"
              >
                Open live site
              </a>
            ) : (
              <a
                href={featured.ghLink}
                target="_blank"
                rel="noreferrer"
                className="ts-inline-link"
              >
                View source
              </a>
            )}
          </div>
        </div>

        <div className="other" aria-label="Switch featured project">
          {miniatures.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFeaturedId(item.id)}
              title={`Preview ${item.title}`}
              className={`ts-pin-thumb ${item.id === featured.id ? "active" : ""}`}
            >
              <img src={item.imgPath} alt={item.title} />
            </button>
          ))}
        </div>
      </section>

      <Home2 />
    </main>
  );
}

export default Home;
