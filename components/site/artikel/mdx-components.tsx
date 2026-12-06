import Image from "next/image";
import type { ComponentProps, ReactNode } from "react";

/** Tipografi editorial untuk prosedur artikel (FR-A5) — dipetakan via compileMDX. */

export const mdxComponents = {
  h2: (p: ComponentProps<"h2">) => (
    <h2
      {...p}
      className="mt-10 mb-3 scroll-mt-24 text-2xl font-extrabold tracking-tight text-ink"
    />
  ),
  h3: (p: ComponentProps<"h3">) => (
    <h3 {...p} className="mt-8 mb-2 text-lg font-bold text-ink" />
  ),
  p: (p: ComponentProps<"p">) => (
    <p {...p} className="my-4 text-[16.5px] leading-[1.8] text-ink-2" />
  ),
  a: (p: ComponentProps<"a">) => (
    <a
      {...p}
      className="font-medium text-g-900 underline decoration-y-500 decoration-2 underline-offset-4 hover:text-g-900"
    />
  ),
  blockquote: (p: ComponentProps<"blockquote">) => (
    <blockquote
      {...p}
      className="my-6 rounded-r-2xl border-l-4 border-[#FFD93D] bg-y-100/60 px-6 py-5 text-lg leading-relaxed font-medium text-ink [&_p]:my-1"
    />
  ),
  ul: (p: ComponentProps<"ul">) => (
    <ul {...p} className="my-4 list-disc space-y-1.5 pl-6 text-[16.5px] leading-[1.8] text-ink-2" />
  ),
  ol: (p: ComponentProps<"ol">) => (
    <ol
      {...p}
      className="my-4 list-decimal space-y-1.5 pl-6 text-[16.5px] leading-[1.8] text-ink-2 marker:font-bold marker:text-g-900"
    />
  ),
  li: (p: ComponentProps<"li">) => <li {...p} className="[&>p]:my-0" />,
  strong: (p: ComponentProps<"strong">) => (
    <strong {...p} className="font-bold text-ink" />
  ),
  em: (p: ComponentProps<"em">) => <em {...p} className="italic" />,
  code: (p: ComponentProps<"code">) => (
    <code
      {...p}
      className="rounded-md bg-g-100 px-1.5 py-0.5 font-mono text-[0.85em] text-g-900"
    />
  ),
  hr: () => <hr className="my-10 border-line" />,
  table: (p: ComponentProps<"table">) => (
    <div role="region" aria-label="Tabel data — gulir mendatar" tabIndex={0} className="my-6 overflow-x-auto rounded-2xl border border-line focus-visible:ring-2 focus-visible:ring-g-700/40">
      <table {...p} className="w-full border-collapse text-sm" />
    </div>
  ),
  thead: (p: ComponentProps<"thead">) => <thead {...p} className="bg-g-100" />,
  th: (p: ComponentProps<"th">) => (
    <th
      {...p}
      className="border-b border-line px-4 py-3 text-left text-xs font-bold tracking-wide text-g-900 uppercase"
    />
  ),
  tbody: (p: ComponentProps<"tbody">) => <tbody {...p} />,
  tr: (p: ComponentProps<"tr">) => (
    <tr {...p} className="border-b border-line last:border-0" />
  ),
  td: (p: ComponentProps<"td">) => (
    <td {...p} className="px-4 py-3 text-ink-2 tabular-nums" />
  ),
  Callout,
  Fig,
};

/** Callout data (polah shadcn Alert gelap) — “72% dalam 48 jam”, dsb. */
function Callout({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <aside
      className="my-6 rounded-3xl bg-g-900 p-5 text-white md:p-6"
      style={{ backgroundImage: "var(--grad-taman)", backgroundSize: "cover" }}
    >
      {title ? (
        <p className="text-[11px] font-black tracking-widest text-y-500 uppercase">{title}</p>
      ) : null}
      <div className="mt-2 text-[15.5px] leading-relaxed font-medium text-white/95 [&_p]:my-1">
        {children}
      </div>
    </aside>
  );
}

/** Gambar ber-caption (FR-A5) — rasio 16:10, NFR-3 next/image. */
function Fig({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  return (
    <figure className="my-7">
      <div className="overflow-hidden rounded-3xl border border-line">
        <Image
          src={src}
          alt={alt}
          width={1280}
          height={800}
          className="h-auto w-full"
          sizes="(max-width: 767px) 100vw, 720px"
        />
      </div>
      {caption ? (
        <figcaption className="mt-2.5 px-1 text-xs leading-relaxed text-muted-foreground">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
