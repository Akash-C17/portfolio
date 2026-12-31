import React, { useEffect, useState } from "react";

const EMAIL = "cakashpvt@gmail.com";

function CopyEmailButton({ compact = false }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(EMAIL);
      } else {
        const input = document.createElement("textarea");
        input.value = EMAIL;
        input.setAttribute("readonly", "");
        input.style.position = "absolute";
        input.style.left = "-9999px";
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`fd-copy-btn ${compact ? "fd-copy-btn-sm" : "fd-btn fd-btn-secondary fd-btn-sm"} ${
        copied ? "is-copied" : ""
      }`}
      aria-live="polite"
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="fd-copy-icon"
      >
        {copied ? (
          <path d="M3.2 8.4L6.4 11.6L12.8 4.4" />
        ) : (
          <>
            <rect x="5.5" y="5.5" width="8" height="8" rx="1.4" />
            <path d="M3.5 10.5H3a1.5 1.5 0 0 1-1.5-1.5V3A1.5 1.5 0 0 1 3 1.5h6a1.5 1.5 0 0 1 1.5 1.5v.5" />
          </>
        )}
      </svg>
      <span>{copied ? "Copied Email" : compact ? EMAIL : "Copy Email"}</span>
    </button>
  );
}

export default CopyEmailButton;
