import { Hero } from "@/components/site/home/hero";
import { ProblemSection } from "@/components/site/home/problem-section";
import { FlowSection } from "@/components/site/home/flow-section";
import { HighlightsSection } from "@/components/site/home/highlights-section";
import { ArticlesPreview } from "@/components/site/home/articles-preview";

/**
 * Beranda — urutan wajib PRD FR-B7:
 * Hero → Masalah → Stepper → Sorotan Data → Cuplikan Artikel.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ProblemSection />
      <FlowSection />
      <HighlightsSection />
      <ArticlesPreview />

    </>
  );
}
