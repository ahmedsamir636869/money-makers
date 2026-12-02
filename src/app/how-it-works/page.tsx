import type { Metadata } from "next";
import { FOUR_STEPS, MANDATORY_FAQS } from "@/data/howItWorksData";
import { HowItWorksView } from "@/components/pages/HowItWorksView";

export const metadata: Metadata = {
  title: "How It Works — 4-Step Journey & Document Checklist | Money Makers Egypt",
  description:
    "Understand Money Makers' 4-step loan facilitation process in Egypt, test your document readiness across 7 profiles, review 5 common mistakes & myths, and read official FAQs.",
  alternates: { canonical: "/how-it-works" },
};

const HOWTO_JSONLD = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to Prepare and Facilitate a Bank Loan Application in Egypt with Money Makers",
  step: FOUR_STEPS.map((st, idx) => ({
    "@type": "HowToStep",
    position: idx + 1,
    name: st.title.en,
    text: st.detail.en,
  })),
};

const FAQ_JSONLD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: MANDATORY_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.q.en,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a.en,
    },
  })),
};

const BREADCRUMB_JSONLD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://moneymakerseg.com/" },
    {
      "@type": "ListItem",
      position: 2,
      name: "How It Works",
      item: "https://moneymakerseg.com/how-it-works",
    },
  ],
};

export default function HowItWorksPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOWTO_JSONLD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSONLD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSONLD) }}
      />
      <HowItWorksView />
    </>
  );
}
