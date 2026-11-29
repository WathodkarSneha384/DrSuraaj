import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/PageShell";

const path = "/niacin-vitamin-b3/";

export const metadata: Metadata = {
  title: "Niacin (Vitamin B3), NAD and Brain Health | Dr. Suraaj",
  description: "What niacin does for energy, cholesterol and DNA repair, and what trials show for Parkinson's disease, schizophrenia and depression. By Dr. Suraaj, Wakad, Pune.",
  alternates: { canonical: path },
  openGraph: {
    type: "article",
    title: "Niacin (Vitamin B3): Energy, Cholesterol and the Brain",
    description: "A physician's look at vitamin B3, NAD, and the evidence in Parkinson's disease, schizophrenia and depression.",
    url: path,
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: "Dr. Suraaj Clinic & Advanced Wellness Center, Wakad, Pune" }],
  },
  authors: [{ name: "Dr. Suraaj Gadiwadd" }],
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["MedicalWebPage", "Article"],
      "@id": `https://www.drsuraajclinic.com${path}#article`,
      url: `https://www.drsuraajclinic.com${path}`,
      headline: "Niacin (Vitamin B3): Energy, Cholesterol and Brain Health",
      description: "How vitamin B3 supports cellular energy, and what clinical research shows for Parkinson's disease, schizophrenia and depression.",
      image: "https://www.drsuraajclinic.com/images/dr-suraaj-portrait.jpg",
      inLanguage: "en-IN",
      datePublished: "2026-11-29",
      dateModified: "2026-11-29",
      about: {
        "@type": "DietarySupplement",
        name: "Niacin",
        alternateName: ["Vitamin B3", "Nicotinic acid", "Nicotinamide"],
      },
      audience: { "@type": "PeopleAudience", audienceType: "Patients" },
      author: {
        "@type": "Physician",
        "@id": "https://www.drsuraajclinic.com/#doctor",
        name: "Dr. Suraaj Gadiwadd",
        url: "https://www.drsuraajclinic.com/#about",
      },
      publisher: { "@id": "https://www.drsuraajclinic.com/#clinic" },
      isPartOf: { "@type": "WebSite", url: "https://www.drsuraajclinic.com/" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.drsuraajclinic.com/" },
        { "@type": "ListItem", position: 2, name: "Health Library", item: "https://www.drsuraajclinic.com/blog/" },
        { "@type": "ListItem", position: 3, name: "Niacin (Vitamin B3)", item: `https://www.drsuraajclinic.com${path}` },
      ],
    },
  ],
};

const toc = [
  ["niacin-and-brain-health", "Niacin and brain health"],
  ["parkinsons-disease", "Parkinson's disease"],
  ["schizophrenia", "Schizophrenia"],
  ["depression", "Depression"],
  ["nad-and-neurological-health", "NAD and neurological health"],
] as const;

export default function Page() {
  return (
    <PageShell>
      <JsonLd data={schema} />
      <div className="article-page">
        <section className="a-hero">
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> › <Link href="/blog/">Health Library</Link> › Niacin
            </nav>
            <span className="a-tag">Vitamins &amp; Nutrition</span>
            <h1>Niacin (Vitamin B3): Energy, Cholesterol and the Brain</h1>
            <p className="dek">A water-soluble B vitamin that fuels energy, supports healthy cholesterol, DNA repair and many vital body functions. Researchers are also asking whether that same pathway matters for the brain.</p>
            <div className="byline">
              <Image alt="Dr. Suraaj Gadiwadd" src="/images/dr-suraaj-square.jpg" width={56} height={56} />
              <div>
                <b>Dr. Suraaj Gadiwadd</b>
                <span>Physician · PG Diploma, Clinical Endocrinology &amp; Diabetes · Wakad, Pune</span>
              </div>
              <span style={{ marginLeft: "auto" }}>Updated 29 Nov 2026 · 8 min read</span>
            </div>
          </div>
        </section>
        <div className="wrap a-layout">
          <aside className="toc" aria-label="Table of contents">
            <h2>In this article</h2>
            <ol>
              {toc.map(([id, label]) => (
                <li key={id}><a href={`#${id}`}>{label}</a></li>
              ))}
            </ol>
          </aside>
          <article>
            <p>Niacin, also called vitamin B3, is used by cells to make NAD (nicotinamide adenine dinucleotide) and NADP. Those molecules take part in energy production, metabolism, antioxidant defence and DNA repair.</p>
            <p>The picture below is the short version. The sections after it look at one of the most discussed questions: whether vitamin B3 is relevant to Parkinson&apos;s disease, schizophrenia and depression.</p>
            <figure className="guide-figure">
              <img src="/images/niacin-vitamin-b3.jpg" alt="Niacin, vitamin B3: cellular energy, NAD and NADP, lipid metabolism, DNA repair, food sources, pellagra, Hartnup disease, carcinoid syndrome, NAXE/NAXD, and physician-supervised use" />
            </figure>

            <h2 id="niacin-and-brain-health">Niacin and brain health</h2>
            <p>The brain has high energy requirements. Neurons depend on mitochondrial function, cellular energy production, antioxidant defence and DNA repair. NAD, derived from vitamin B3, participates in all of these processes.</p>
            <p>Could this make niacin relevant to neurological and psychiatric disorders? The evidence has to be read condition by condition.</p>

            <h3 id="parkinsons-disease">A. Parkinson&apos;s disease</h3>
            <p>Parkinson&apos;s disease involves progressive degeneration of dopamine-producing neurons, particularly in the substantia nigra.</p>
            <p>Researchers have investigated NAD metabolism because of its involvement in:</p>
            <ul className="list">
              <li>Mitochondrial energy production</li>
              <li>Oxidative stress</li>
              <li>Cellular repair</li>
              <li>Neuronal metabolism</li>
            </ul>
            <p>An early clinical study, NADPARK, investigated nicotinamide riboside (NR), an NAD precursor, in people with Parkinson&apos;s disease. NR increased NAD levels in the brain in some participants and altered certain metabolic biomarkers. A smaller study also reported encouraging exploratory findings.</p>
            <p>A larger answer came in 2026. The NOPARK phase 3 trial, published in JAMA, studied 410 people with early Parkinson&apos;s disease. Participants received nicotinamide riboside 500 mg twice daily, or placebo, for 52 weeks.</p>
            <p>The results did not show a clinical benefit. The primary outcome favoured placebo.</p>
            <div className="callout warn"><strong>Clinical takeaway:</strong> NAD metabolism is an interesting research target in Parkinson&apos;s disease. Current clinical evidence does not support nicotinamide riboside as a treatment for slowing or reversing the disease.</div>

            <h3 id="schizophrenia">B. Schizophrenia</h3>
            <p>The relationship between niacin and schizophrenia has a long history. Some researchers proposed that niacin metabolism might be involved in psychiatric disorders, and high-dose niacin was promoted in older orthomolecular approaches. Those historical claims have not been established by modern clinical evidence.</p>
            <p>What is established is that severe niacin deficiency can cause neurological and psychiatric symptoms, including:</p>
            <ul className="list">
              <li>Confusion</li>
              <li>Cognitive impairment</li>
              <li>Hallucinations</li>
              <li>Paranoia</li>
              <li>Behavioural change</li>
            </ul>
            <p>These features belong to pellagra. They should not be confused with primary schizophrenia.</p>
            <p>A small 2025 randomised study gave a combination of B vitamins, including 50 mg nicotinamide, alongside antipsychotic treatment, and reported improvement in some negative-symptom scores. Because several B vitamins were given together, the effect of niacin alone cannot be separated out.</p>
            <div className="callout warn"><strong>Clinical takeaway:</strong> Correcting a real nutritional deficiency matters in people with schizophrenia. There is not enough evidence to recommend niacin as a standalone treatment, or as a replacement for antipsychotic medication.</div>

            <h3 id="depression">C. Depression</h3>
            <p>Niacin deficiency can interfere with cellular energy metabolism and brain function. In severe deficiency, as in pellagra, people may experience depression, anxiety, apathy, irritability, poor concentration and memory disturbance. Advanced deficiency can cause delirium and hallucinations.</p>
            <p>NAD is involved in neuronal metabolism, mitochondrial activity and several signalling pathways. Too little niacin can compromise normal cell function.</p>
            <p>There is an important distinction. Treating niacin deficiency can improve deficiency-related neuropsychiatric symptoms. That does not mean extra niacin improves depression in someone who already has enough vitamin B3.</p>
            <p>Current evidence does not establish niacin supplementation as an effective standalone antidepressant.</p>
            <div className="callout"><strong>Clinical takeaway:</strong> When someone presents with depression, fatigue, poor nutrition or unexplained cognitive symptoms, a nutritional assessment belongs alongside a standard psychiatric evaluation.</div>

            <h2 id="nad-and-neurological-health">NAD and neurological health</h2>
            <p>The biological thread across these conditions is NAD metabolism. NAD takes part in:</p>
            <ul className="list">
              <li>Mitochondrial energy production</li>
              <li>Cellular stress responses</li>
              <li>DNA repair</li>
              <li>Neuronal metabolism</li>
              <li>Some cellular signalling pathways</li>
            </ul>
            <p>Researchers continue to study NAD metabolism in neurodegenerative and psychiatric conditions. Raising NAD levels does not automatically mean a disease will improve. A trial has to show a meaningful change in patients, not only a change in a laboratory marker.</p>
            <p>The cholesterol effects in the picture, including <Link href="/triglycerides-insulin-resistance-fatty-liver/">triglycerides</Link>, are a separate question from brain health, and they also belong in a physician&apos;s review rather than a self-chosen high dose.</p>
            <aside className="cta-inline">
              <div>
                <b>Wondering whether a B vitamin is relevant for you?</b>
                <span>Bring your symptoms, diet and current medicines. We will look for a real deficiency before anyone adds a supplement.</span>
              </div>
              <a className="btn btn-gold" href="https://wa.me/919371710257?text=Hi%2C%20I%20would%20like%20to%20discuss%20niacin%20and%20my%20health" target="_blank" rel="noopener">Book on WhatsApp</a>
            </aside>

            <div className="author-box reveal">
              <Image alt="Dr. Suraaj Gadiwadd" src="/images/dr-suraaj-square.jpg" width={120} height={120} />
              <div>
                <span className="a-tag">About the author</span>
                <h3>Dr. Suraaj Gadiwadd</h3>
                <p>M.D. (General Medicine), Kazan State Medical University · Medical Council of India Reg. No. 14-52930 · Post Graduate Diploma in Clinical Endocrinology &amp; Diabetes. 14+ years of clinical practice with a focus on diabetes, metabolic health and nutrition. <Link href="/#credentials">View credentials</Link></p>
              </div>
            </div>
            <div className="end-cta reveal">
              <h3>Nutrition review at Dr. Suraaj Clinic, Wakad</h3>
              <p>Vitamins are considered after your diet, symptoms and medicines have been reviewed.</p>
              <ul>
                <li>Assessment for real vitamin deficiency</li>
                <li>Cholesterol and metabolic review</li>
                <li>A clear answer on whether a supplement is appropriate</li>
                <li>No replacement of prescribed neurological or psychiatric treatment</li>
              </ul>
              <div className="row">
                <a className="btn btn-gold" href="https://wa.me/919371710257?text=Hi%2C%20I%20would%20like%20to%20discuss%20niacin%20and%20my%20health" target="_blank" rel="noopener">Book on WhatsApp</a>
                <a className="btn btn-ghost-light" href="tel:+919371710257">Call +91 93717 10257</a>
              </div>
            </div>
            <div className="refs">
              <b style={{ color: "var(--green-900)" }}>Scientific references</b>
              <ol>
                <li><a href="https://www.cell.com/cell-metabolism/fulltext/S1550-4131(22)00045-6" target="_blank" rel="noopener">Brakedal B et al. The NADPARK study: a randomized phase I trial of nicotinamide riboside supplementation in Parkinson&apos;s disease. Cell Metabolism.</a></li>
                <li><a href="https://doi.org/10.1001/jama.2026.18828" target="_blank" rel="noopener">NOPARK trial. Nicotinamide riboside for patients with early-stage Parkinson disease. JAMA, 2026.</a></li>
              </ol>
              <p className="disclaimer"><b>Medical disclaimer:</b> This article is for general education. Niacin and NAD precursors should be individualised and should not replace prescribed treatment for Parkinson&apos;s disease, schizophrenia, depression or cholesterol disorders.</p>
            </div>
          </article>
        </div>
      </div>
    </PageShell>
  );
}
