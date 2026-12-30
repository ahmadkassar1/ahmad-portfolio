"use client";

import { useEffect, useState } from "react";
import type { ProjectView } from "@/data/projects";

/** A project's real screens inside the tile frame, with a switch between two of them. */
export function ProjectScreen({
  name, views, color, hot, children,
}: {
  name: string; views: ProjectView[]; color: string; hot: string; children: React.ReactNode;
}) {
  const [shown, setShown] = useState(0);
  // Pictures stay out of the first load, then come in before the visitor scrolls to them.
  const [loaded, setLoaded] = useState(false);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const done = () => setLoaded(true);
    if (document.readyState === "complete") {
      const id = setTimeout(done);
      return () => clearTimeout(id);
    }
    addEventListener("load", done, { once: true });
    return () => removeEventListener("load", done);
  }, []);
  return (
    <div className="screen">
      <div className="frame" data-tiles="frame" data-color={color} data-hot={hot} style={{ color }}>
        {children}
        <div className="glass">
          {views.map((view, i) => (
            <picture key={view.file} className={i === shown ? "on" : ""}>
              <source media="(max-width: 699px)" srcSet={`/work/${view.file}-tall.webp`} width={660} height={2798} />
              <img src={`/work/${view.file}-wide.webp`} width={1488} height={2371} alt={view.alt} loading={near || (loaded && i === shown) ? "eager" : "lazy"} decoding="async" data-pan />
            </picture>
          ))}
        </div>
      </div>
      <div className="switch" role="group" onPointerEnter={() => setNear(true)} onFocus={() => setNear(true)} aria-label={`${name}: choose a screen`}>
        {views.map((view, i) => (
          <button key={view.file} type="button" aria-pressed={i === shown} onClick={() => setShown(i)} lang={view.lang}>
            {view.label}
          </button>
        ))}
      </div>
    </div>
  );
}
