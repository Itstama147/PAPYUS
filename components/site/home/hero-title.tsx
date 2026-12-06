"use client";

import { ClientOnly } from "@/components/site/client-only";
import { SplitText } from "@/components/site/home/animated";

export const HERO_TITLE =
  "Daun pepaya terbuang → bio-insektisida HPT & aditif kandang dalam 45 menit.";
export const HERO_TITLE_CLASS =
  "mt-6 max-w-4xl text-4xl leading-[1.08] font-extrabold tracking-tight text-ink md:text-5xl md:col-start-1 md:row-start-2 lg:text-6xl";

/** Judul hero: fallback SSR = H1 teks asli; SplitText naik setelah hydrate. */
export function HeroTitle() {
  return (
    <ClientOnly fallback={<h1 className={HERO_TITLE_CLASS}>{HERO_TITLE}</h1>}>
      <SplitText
        text={HERO_TITLE}
        tag="h1"
        trigger="load"
        splitType="words"
        effect="rise"
        mask
        delay={55}
        duration={1.05}
        staggerFrom="start"
        textAlign="left"
        color="#151A17"
        accentColor="#2F9250"
        className={HERO_TITLE_CLASS}
      />
    </ClientOnly>
  );
}
