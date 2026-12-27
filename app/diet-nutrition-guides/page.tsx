import type { Metadata } from "next";
import Link from "next/link";
import HealthGuides from "@/components/HealthGuides";
import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/PageShell";
import { HEALTH_GUIDES, HEALTH_GUIDE_CATEGORIES } from "@/lib/healthGuides";
import { SITE_URL } from "@/lib/site";

const URL = `${SITE_URL}/diet-nutrition-guides/`;

export const metadata: Metadata = {
  title: "Diet & Nutrition Guides for 40+ Health Conditions | Dr. Suraaj",
  description:
    "Free doctor-made diet charts for diabetes, thyroid, PCOS, BP, cholesterol, fatty liver, gut health, weight loss and vitamin deficiencies, from Dr. Suraaj Clinic, Wakad, Pune.",
  alternates: { canonical: "/diet-nutrition-guides/" },
  openGraph: {
    type: "website",
    title: "Diet & Nutrition Guides by Condition – Dr. Suraaj Clinic",
    description: "50 doctor-made nutrition guides: diabetes, thyroid, PCOS, heart, liver, gut, bones, skin, hair and vitamin deficiencies.",
    url: "/diet-nutrition-guides/",
    images: [{ url: "/health-guides/type-2-diabetes-diet-plan.webp", width: 1216, height: 1293, alt: "Type 2 diabetes diet guide by Dr. Suraaj Clinic" }],
  },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${URL}#page`,
      url: URL,
      name: "Diet & Nutrition Guides for 40+ Health Conditions",
      description: "Doctor-made diet and nutrition guides from Dr. Suraaj Clinic & Advanced Wellness Center, Wakad, Pune.",
      inLanguage: "en-IN",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      publisher: { "@id": `${SITE_URL}/#clinic` },
      mainEntity: { "@id": `${URL}#guides` },
    },
    {
      "@type": "ImageGallery",
      "@id": `${URL}#guides`,
      name: "Disease Series: diet & nutrition guides",
      image: HEALTH_GUIDES.map((g) => ({
        "@type": "ImageObject",
        contentUrl: `${SITE_URL}/health-guides/${g.slug}.webp`,
        thumbnailUrl: `${SITE_URL}/health-guides/${g.slug}-480.webp`,
        url: `${URL}#${g.slug}`,
        name: g.title,
        caption: g.summary,
        width: g.width,
        height: g.height,
        creator: { "@type": "Organization", name: "Dr. Suraaj Clinic & Advanced Wellness Center" },
        copyrightHolder: { "@type": "Organization", name: "Dr. Suraaj Clinic & Advanced Wellness Center" },
        creditText: "Dr. Suraaj Clinic & Advanced Wellness Center",
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Health Library", item: `${SITE_URL}/blog/` },
        { "@type": "ListItem", position: 3, name: "Diet & Nutrition Guides", item: URL },
      ],
    },
  ],
};

export default function Page() {
  return (
    <PageShell>
      <JsonLd data={schema} />
      <main>
        <section className="hg-hero"><div className="wrap reveal">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> › <Link href="/blog/">Health Library</Link> › Diet &amp; Nutrition Guides</nav>
          <span className="eyebrow" style={{ marginTop: 14 }}>Dr. Suraaj&apos;s Disease Series</span>
          <h1>Diet &amp; Nutrition Guides for Diabetes, Thyroid, PCOS, Heart, Gut &amp; More</h1>
          <p className="lead">Fifty one-page guides from Dr. Suraaj Clinic &amp; Advanced Wellness Center in Wakad, Pune. Each one explains a condition&apos;s symptoms and causes, the vitamins, minerals and amino acids involved, and the diet and lifestyle changes that help.</p>
          <div className="hg-stats"><span>{HEALTH_GUIDES.length} guides</span><span>{HEALTH_GUIDE_CATEGORIES.length} health topics</span><span>By an MD physician &amp; dietician team</span></div>
        </div></section>

        <section className="diet-guides" style={{ paddingTop: 40 }}><div className="wrap">
          <HealthGuides layout="grid" />
          <p className="hg-note">These guides are general health education, not a prescription. Supplements and diet changes should be matched to your reports, medicines and conditions. Book a consultation for a personalised plan.</p>
          <div className="dg-cta reveal" style={{ marginTop: 26 }}>
            <p><b>Get a diet plan made for you</b>Consult Dr. Suraaj and our dietician in Wakad, Pune, or online from anywhere.</p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/wellness/#book" className="btn btn-primary">Book a Consultation</Link>
              <a href="https://wa.me/919371710257?text=Hi%2C%20I%20saw%20your%20diet%20and%20nutrition%20guides%20and%20would%20like%20a%20consultation" className="btn btn-gold" target="_blank" rel="noopener">WhatsApp Us</a>
            </div>
          </div>
        </div></section>
      </main>
    </PageShell>
  );
}
