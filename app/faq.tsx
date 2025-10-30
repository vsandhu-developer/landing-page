"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "How do we start?", a: "Kick off with a 30‑minute discovery call. We clarify scope, success metrics, timeline and assemble the right team." },
  { q: "What’s your pricing model?", a: "Flexible: fixed‑scope milestones for clarity or time & materials for evolving products. Always transparent reporting." },
  { q: "Do you offer staff augmentation?", a: "Yes. Senior engineers join your team long‑term or short‑term, aligned to your stack and processes." },
  { q: "Can you take over an existing project?", a: "Absolutely. We audit, stabilize, and accelerate delivery with a pragmatic plan." },
];

export function FAQ() {
  return (
    <section id="faq" className="border-b">
      <div className="mx-auto max-w-3xl px-4 py-16">
        <h2 className="text-3xl font-bold md:text-4xl">FAQ</h2>
        <div className="mt-6 rounded-none border p-2">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
