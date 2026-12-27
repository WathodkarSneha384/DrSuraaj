"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { track } from "@/components/Analytics";

export type GalleryItem = {
  id: string;
  src: string;          // full-size image
  thumb: string;        // 480px card image
  width: number;
  height: number;
  badge: string;
  title: string;
  tagline: string;
  detailLabel: string;
  detail: string;
  tags: string[];
  groups: string[];     // filter keys this item belongs to
  alt: string;
  accent?: boolean;
};

/**
 * Image guide gallery: filter chips, a swipeable rail (or a grid) of cards and a
 * full-size viewer. Opening a guide sends a "view_health_guide" event to Analytics.
 */
export default function GuideGallery({
  items,
  filters,
  layout = "rail",
  galleryName,
}: {
  items: GalleryItem[];
  filters: { key: string; label: string }[];
  layout?: "rail" | "grid";
  galleryName: string;
}) {
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState<number | null>(null);
  const rail = useRef<HTMLDivElement>(null);
  const list = items.filter((g) => filter === "all" || g.groups.includes(filter));
  const allFilters = [{ key: "all", label: "All guides" }, ...filters].filter(
    (f) => f.key === "all" || items.some((g) => g.groups.includes(f.key))
  );

  const scroll = (dir: number) => {
    const el = rail.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: "smooth" });
  };
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + list.length) % list.length)),
    [list.length]
  );
  const openAt = (i: number) => {
    setOpen(i);
    track("view_health_guide", { guide_name: list[i].title, gallery: galleryName });
  };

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
        <div className="dg-filters" role="tablist" aria-label="Filter guides">
          {allFilters.map((f) => (
            <button key={f.key} type="button" role="tab" aria-selected={filter === f.key}
              className={`dg-chip${filter === f.key ? " on" : ""}`} onClick={() => setFilter(f.key)}>
              {f.label}
              <span>{f.key === "all" ? items.length : items.filter((g) => g.groups.includes(f.key)).length}</span>
            </button>
          ))}
        </div>
        {layout === "rail" && (
          <div className="dg-arrows">
            <button type="button" aria-label="Previous guides" onClick={() => scroll(-1)}>‹</button>
            <button type="button" aria-label="Next guides" onClick={() => scroll(1)}>›</button>
          </div>
        )}
      </div>

      <div className={layout === "grid" ? "dg-grid" : "dg-rail"} ref={rail}>
        {list.map((g, i) => (
          <article className={`dg-card${g.accent ? " gut" : ""}`} key={g.id} id={layout === "grid" ? g.id : undefined}>
            <button type="button" className="dg-media" onClick={() => openAt(i)} aria-label={`Open full guide: ${g.title}`}>
              <Image src={g.thumb} alt={g.alt} width={480} height={Math.round((g.height * 480) / g.width)}
                sizes="(max-width: 640px) 80vw, 300px" loading="lazy" />
              <span className="dg-badge">{g.badge}</span>
              <span className="dg-zoom">View full guide</span>
            </button>
            <div className="dg-body">
              <h3>{g.title}</h3>
              <p className="dg-tagline">{g.tagline}</p>
              <p className="dg-plate"><b>{g.detailLabel}</b> {g.detail}</p>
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
            <img src={cur.src} alt={cur.alt} width={cur.width} height={cur.height} />
            <figcaption><b>{cur.title}</b><span>{open! + 1} / {list.length}</span></figcaption>
          </figure>
          <button type="button" className="dg-nav next" aria-label="Next guide" onClick={() => step(1)}>›</button>
        </div>
      )}
    </>
  );
}
