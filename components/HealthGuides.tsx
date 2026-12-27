import GuideGallery, { type GalleryItem } from "@/components/GuideGallery";
import { HEALTH_GUIDES, HEALTH_GUIDE_CATEGORIES, type HealthGuide } from "@/lib/healthGuides";

const label = (c: HealthGuide["category"]) => HEALTH_GUIDE_CATEGORIES.find((x) => x.key === c)!.label;

export const toGalleryItem = (g: HealthGuide): GalleryItem => ({
  id: g.slug,
  src: `/health-guides/${g.slug}.webp`,
  thumb: `/health-guides/${g.slug}-480.webp`,
  width: g.width,
  height: g.height,
  badge: label(g.category),
  title: g.title,
  tagline: g.summary,
  detailLabel: "Key nutrients:",
  detail: g.nutrients,
  tags: g.tags,
  groups: [g.category],
  alt: `${g.title}: diet and nutrition guide by Dr. Suraaj Clinic & Advanced Wellness Center, Wakad, Pune`,
});

/** Disease-wise diet & nutrition guides. place = which page's subset to show. */
export default function HealthGuides({ place, layout = "rail" }: { place?: "clinic" | "wellness"; layout?: "rail" | "grid" }) {
  const items = HEALTH_GUIDES.filter((g) => !place || g.places.includes(place)).map(toGalleryItem);
  return <GuideGallery items={items} filters={HEALTH_GUIDE_CATEGORIES} layout={layout} galleryName={place ? `health-guides-${place}` : "health-guides-all"} />;
}
