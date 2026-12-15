"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { DIET_GUIDES } from "@/lib/dietGuides";

const FILTERS = [
  { key: "all", label: "All guides" },
  { key: "series", label: "Asian Food Culture Series" },
  { key: "gut", label: "Gut health guides" },
] as const;

const src = (slug: string, small = false) => `/wellness/diet-guides/${slug}${small ? "-480" : ""}.webp`;

/** Dietician infographic gallery: filter chips, swipeable card rail and a full-size viewer. */
export default function DietGuides() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["key"]>("all");
  const [open, setOpen] = useState<number | null>(null);
  const rail = useRef<HTMLDivElement>(null);
  const list = DIET_GUIDES.filter((g) => filter === "all" || g.group === filter);

  const scroll = (dir: number) => {
    const el = rail.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: "smooth" });
  };
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + list.length) % list.length)),
    [list.length]
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    addEventListener("keydown", onKey);
    return () => { removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open, step]);

  useEffect(() => { rail.current?.scrollTo({ left: 0 }); }, [filter]);

  const cur = open === null ? null : list[open];

  return (
    <>
      <div className="dg-bar">
        <div className="dg-filters" role="tablist" aria-label="Filter diet guides">
          {FILTERS.map((f) => (
            <button key={f.key} type="button" role="tab" aria-selected={filter === f.key}
              className={`dg-chip${filter === f.key ? " on" : ""}`} onClick={() => setFilter(f.key)}>
              {f.label}
              <span>{f.key === "all" ? DIET_GUIDES.length : DIET_GUIDES.filter((g) => g.group === f.key).length}</span>
            </button>
          ))}
        </div>
        <div className="dg-arrows">
          <button type="button" aria-label="Previous guides" onClick={() => scroll(-1)}>‹</button>
          <button type="button" aria-label="Next guides" onClick={() => scroll(1)}>›</button>
        </div>
      </div>

      <div className="dg-rail" ref={rail}>
        {list.map((g, i) => (
          <article className={`dg-card${g.group === "gut" ? " gut" : ""}`} key={g.slug}>
            <button type="button" className="dg-media" onClick={() => setOpen(i)} aria-label={`Open full guide: ${g.title}`}>
              <Image src={src(g.slug, true)} alt={g.alt} width={480} height={Math.round((g.height * 480) / g.width)}
                sizes="(max-width: 640px) 80vw, 300px" loading="lazy" />
              <span className="dg-badge">{g.badge}</span>
              <span className="dg-zoom">View full guide</span>
            </button>
            <div className="dg-body">
              <h3>{g.title}</h3>
              <p className="dg-tagline">{g.tagline}</p>
              <p className="dg-plate"><b>{g.group === "gut" ? "Key foods:" : "Signature plate:"}</b> {g.plate}</p>
              <ul className="dg-tags">{g.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>

      {cur && (
        <div className="dg-viewer" role="dialog" aria-modal="true" aria-label={cur.title}
          onClick={(e) => { if (e.target === e.currentTarget) setOpen(null); }}>
          <button type="button" className="dg-close" aria-label="Close" onClick={() => setOpen(null)}>×</button>
          <button type="button" className="dg-nav prev" aria-label="Previous guide" onClick={() => step(-1)}>‹</button>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src(cur.slug)} alt={cur.alt} width={cur.width} height={cur.height} />
            <figcaption><b>{cur.title}</b><span>{open! + 1} / {list.length}</span></figcaption>
          </figure>
          <button type="button" className="dg-nav next" aria-label="Next guide" onClick={() => step(1)}>›</button>
        </div>
      )}
    </>
  );
}
