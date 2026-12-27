import GuideGallery, { type GalleryItem } from "@/components/GuideGallery";
import { DIET_GUIDES } from "@/lib/dietGuides";

const src = (slug: string, small = false) => `/wellness/diet-guides/${slug}${small ? "-480" : ""}.webp`;

const ITEMS: GalleryItem[] = DIET_GUIDES.map((g) => ({
  id: g.slug,
  src: src(g.slug),
  thumb: src(g.slug, true),
  width: g.width,
  height: g.height,
  badge: g.badge,
  title: g.title,
  tagline: g.tagline,
  detailLabel: g.group === "gut" ? "Key foods:" : "Signature plate:",
  detail: g.plate,
  tags: g.tags,
  groups: [g.group],
  alt: g.alt,
  accent: g.group === "gut",
}));

/** Asian Food Culture Series gallery on /wellness/. */
export default function DietGuides() {
  return (
    <GuideGallery
      items={ITEMS}
      galleryName="asian-diet-guides"
      filters={[
        { key: "series", label: "Asian Food Culture Series" },
        { key: "gut", label: "Gut health guides" },
      ]}
    />
  );
}
