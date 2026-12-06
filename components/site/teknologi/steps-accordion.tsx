"use client";

import { useEffect, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { STEPS } from "@/components/site/teknologi/steps-data";

/**
 * FR-T4 — Accordion 5 tahap operasi (Bab 5.1 proposal), teks ≤ 40 kata/item.
 * FR-T6 — tiap item punya id `tahap-N`; deep-link dari Beranda
 * (/teknologi#tahap-N) membuka item yang cocok.
 */


export function StepsAccordion() {
  const [open, setOpen] = useState<string[]>(["tahap-1"]);

  // Deep-link: /teknologi#tahap-N → buka item tersebut
  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (STEPS.some((s) => s.id === id)) setOpen([id]);
  }, []);

  return (
    <Accordion
      multiple
      value={open}
      onValueChange={(v) => setOpen(v as string[])}
      className="rounded-2xl border border-line bg-card px-5"
    >
      {STEPS.map((s) => (
        <AccordionItem key={s.id} value={s.id} id={s.id} className="scroll-mt-24 border-line">
          <AccordionTrigger className="py-4 text-[15px] font-bold text-ink hover:no-underline">
            {s.title}
          </AccordionTrigger>
          <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
            {s.body}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
