import React from "react";
import Link from "next/link";
import { FaChevronDown } from "react-icons/fa";
import { faqItems, FaqItem } from "@/constants/faq";

// Server-rendered, no client JS required: <details>/<summary> gives free
// collapsible behavior straight from the browser, and — unlike the old
// useState-driven version — every answer is present in the static/SSR
// HTML from the start, so crawlers and answer engines see the full text
// instead of only the questions.
function FaqRow({ question, answer, links }: FaqItem) {
  return (
    <details className="entry-card group p-5 md:p-6">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
        <span className="font-bold text-foreground">{question}</span>
        <FaChevronDown className="w-4 h-4 flex-shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
      </summary>
      <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{answer}</p>
      {links && links.length > 0 && (
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="link-underline font-semibold text-primary">
              {link.label}
            </Link>
          ))}
        </p>
      )}
    </details>
  );
}

export default function Faq() {
  return (
    <div className="space-y-4">
      {faqItems.map((item) => (
        <FaqRow key={item.question} {...item} />
      ))}
    </div>
  );
}
