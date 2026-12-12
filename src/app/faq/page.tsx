import { Faq } from "@/Components/Faq/page";
import DocsShell from "@/Components/Layout/DocsShell";
import { faqItems } from "@/constants/faq";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "FAQ",
  description:
    "Answers to common questions about DevCompass: pricing, vulnerability sources, AI providers, CI/CD usage, current limitations, and how it compares to npm audit and Dependabot.",
  path: "/faq",
});

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
      <DocsShell
        path="/faq"
        title="Frequently Asked Questions"
        description="Everything people ask before installing DevCompass."
      >
        <Faq />
      </DocsShell>
    </>
  );
}
