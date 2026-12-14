"use client";
// The firm's logo in the header. Uses /aravana-logo.png from the public folder (the same file as aravanalaw.com).
// If that file is missing, the scales emblem + wordmark are shown instead, so the header never looks broken.

import { useState } from "react";

export default function Logo() {
  const [missing, setMissing] = useState(false);
  return (
    <a className="brand" href="/" aria-label="Aravana Law, home">
      {!missing ? (
        <img className="logo" src="/aravana-logo.png" alt="Aravana Law" onError={() => setMissing(true)} />
      ) : (
        <>
          <span className="mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3v18" /><path d="M8 21h8" /><path d="M5 7h14" /><path d="M12 3l1.5 4" /><path d="M12 3l-1.5 4" />
              <path d="M2.5 14 5 7l2.5 7" /><path d="M16.5 14 19 7l2.5 7" /><path d="M2.5 14a2.5 2.5 0 0 0 5 0" /><path d="M16.5 14a2.5 2.5 0 0 0 5 0" />
            </svg>
          </span>
          <span className="wordmark"><b>Aravana Law</b><small>Security deposit recovery · NY &amp; NJ</small></span>
        </>
      )}
    </a>
  );
}
