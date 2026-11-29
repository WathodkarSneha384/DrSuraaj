"use client";

import Link from "next/link";
import { useRef } from "react";

const posts = [
  {
    href: "/niacin-vitamin-b3/",
    image: "/images/niacin-vitamin-b3.jpg",
    alt: "Niacin, vitamin B3 poster",
    kicker: "Vitamins & Nutrition",
    title: "Niacin (vitamin B3): energy, cholesterol and the brain",
    text: "What B3 does for energy and repair, and what the Parkinson’s, schizophrenia and depression evidence shows.",
  },
  {
    href: "/chromium-picolinate-benefits-insulin-resistance/",
    image: "/images/chromium-picolinate.jpg",
    alt: "Chromium picolinate poster",
    kicker: "Diabetes & Metabolic Health",
    title: "Chromium picolinate: the insulin sensitivity mineral?",
    text: "Blood sugar, PCOS, cravings and weight: what the trials support, and what they do not.",
  },
  {
    href: "/triglycerides-insulin-resistance-fatty-liver/",
    image: "/images/triglycerides.jpg",
    alt: "Triglycerides poster",
    kicker: "Diabetes & Metabolic Health",
    title: "Triglycerides: the hidden fat in your blood",
    text: "Where triglycerides come from, and how they connect to insulin resistance and fatty liver.",
  },
] as const;

export default function BlogCarousel() {
  const track = useRef<HTMLDivElement>(null);

  const move = (direction: number) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("a");
    const distance = card ? card.getBoundingClientRect().width + 16 : el.clientWidth;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * distance, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <div className="blog-carousel">
      <div className="blog-carousel-bar">
        <button type="button" aria-label="Previous articles" onClick={() => move(-1)}>‹</button>
        <button type="button" aria-label="Next articles" onClick={() => move(1)}>›</button>
      </div>
      <div className="blog-carousel-track" ref={track} tabIndex={0} aria-label="More articles from the health library">
        {posts.map((post) => (
          <Link key={post.href} className="blog-slide" href={post.href}>
            <img src={post.image} alt={post.alt} />
            <small>{post.kicker}</small>
            <h3>{post.title}</h3>
            <p>{post.text}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
