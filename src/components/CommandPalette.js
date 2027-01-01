import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PROJECTS } from "../data/portfolioData";

const QUICK_ROUTES = [
  {
    id: "route-home",
    label: "Go to Overview",
    meta: "Home · Disciplines, Canvas, Research",
    type: "route",
    target: "/",
  },
  {
    id: "route-project",
    label: "Go to Projects Archive",
    meta: "11 Shipped Builds · 3D Stack, Arch, Deck, Grid",
    type: "route",
    target: "/project",
  },
  {
    id: "route-about",
    label: "Go to About & GitHub",
    meta: "Coursework, Hackathons, Daily Commits",
    type: "route",
    target: "/about",
  },
  {
    id: "route-resume",
    label: "Go to Resume Viewer",
    meta: "Akash_Resume.pdf · Full-Stack & AI",
    type: "route",
    target: "/resume",
  },
  {
    id: "action-copy-email",
    label: "Copy Direct Email",
    meta: "cakashpvt@gmail.com",
    type: "copy",
    target: "cakashpvt@gmail.com",
  },
  {
    id: "action-github",
    label: "Open GitHub Profile",
    meta: "github.com/Akash-C17",
    type: "external",
    target: "https://github.com/Akash-C17",
  },
];

function CommandPalette({ isOpen, onClose }) {
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const allItems = useMemo(() => {
    const projectItems = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      label: p.title,
      meta: `${p.category} · ${p.stack.slice(0, 3).join(", ")}`,
      search: `${p.title} ${p.subtitle} ${p.category} ${p.stack.join(" ")}`.toLowerCase(),
      type: "project",
      target: p.id,
    }));

    const routeItems = QUICK_ROUTES.map((item) => ({
      ...item,
      search: `${item.label} ${item.meta}`.toLowerCase(),
    }));

    return [...projectItems, ...routeItems];
  }, []);

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return allItems.slice(0, 9);
    return allItems.filter((item) => item.search.includes(trimmed)).slice(0, 10);
  }, [allItems, query]);

  useEffect(() => {
    if (!isOpen) return undefined;
    setQuery("");
    setSelectedIdx(0);
    setCopiedNotice(false);

    const focusTimer = window.setTimeout(() => {
      if (inputRef.current) inputRef.current.focus();
    }, 10);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (selectedIdx >= filtered.length) {
      setSelectedIdx(0);
    }
  }, [filtered.length, selectedIdx]);

  const executeItem = async (item) => {
    if (!item) return;
    if (item.type === "project") {
      navigate(`/project?project=${encodeURIComponent(item.target)}`);
      onClose();
    } else if (item.type === "route") {
      navigate(item.target);
      onClose();
    } else if (item.type === "external") {
      window.open(item.target, "_blank", "noopener,noreferrer");
      onClose();
    } else if (item.type === "copy") {
      try {
        await navigator.clipboard.writeText(item.target);
        setCopiedNotice(true);
        window.setTimeout(() => onClose(), 650);
      } catch {
        onClose();
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fd-cmd-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="fd-cmd-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Quick Navigation and Project Search"
      >
        <div className="fd-cmd-input-row">
          <label htmlFor="global-cmd-search" className="fd-sr-only">
            Search projects, routes, or actions
          </label>
          <input
            ref={inputRef}
            id="global-cmd-search"
            type="search"
            className="fd-cmd-input"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelectedIdx(0);
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.preventDefault();
                onClose();
              } else if (event.key === "ArrowDown") {
                event.preventDefault();
                if (filtered.length) setSelectedIdx((prev) => (prev + 1) % filtered.length);
              } else if (event.key === "ArrowUp") {
                event.preventDefault();
                if (filtered.length) {
                  setSelectedIdx((prev) => (prev - 1 + filtered.length) % filtered.length);
                }
              } else if (event.key === "Enter" && filtered[selectedIdx]) {
                event.preventDefault();
                executeItem(filtered[selectedIdx]);
              }
            }}
            placeholder="Jump to a project, stack, page, or action…"
            autoComplete="off"
          />
          <button
            type="button"
            className="fd-cmd-esc"
            onClick={onClose}
            aria-label="Close quick search"
          >
            Esc
          </button>
        </div>

        <div className="fd-cmd-list" role="listbox" aria-label="Search Results">
          {filtered.length === 0 ? (
            <div className="fd-cmd-empty">No matching projects or actions.</div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={idx === selectedIdx}
                className={`fd-cmd-item ${idx === selectedIdx ? "is-selected" : ""}`}
                onMouseEnter={() => setSelectedIdx(idx)}
                onClick={() => executeItem(item)}
              >
                <span className="fd-cmd-item-main">
                  <strong translate="no">{item.label}</strong>
                  <span>{item.type === "copy" && copiedNotice ? "Copied to clipboard" : item.meta}</span>
                </span>
                <span className="fd-cmd-item-badge">
                  {item.type === "project"
                    ? "Case Study"
                    : item.type === "copy"
                    ? "Action"
                    : item.type === "external"
                    ? "GitHub"
                    : "Page"}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default CommandPalette;
