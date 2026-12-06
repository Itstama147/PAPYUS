import { ArrowDownIcon } from "lucide-react";

/**
 * FR-T2 — Diagram alur interaktif (SVG, tanpa JS):
 * Daun → ①Reaktor → ②Filter Tar → ③Kondensor → ④Kolektor
 * + loop air pendingin 8,0 L / pompa 12 V.
 * Node fokusable (tab) → tooltip spesifikasi saat hover/fokus.
 * Versi ringkas mobile = stack vertikal.
 */

type Node = {
  id: string;
  step?: string;
  title: string;
  lines: [string, string];
  tip: string;
};

const NODES: Node[] = [
  {
    id: "umpan",
    title: "Daun Pepaya",
    lines: ["400 g kering", "dicacah & siap"],
    tip: "Umpan: 400 g daun pepaya kering per batch",
  },
  {
    id: "reaktor",
    step: "1",
    title: "Reaktor 3 L",
    lines: ["±285 °C · 45 mnt", "manometer ≤1,5 bar"],
    tip: "Reaktor 3 L · ±285 °C · 45 menit · manometer 0,5–1,5 bar",
  },
  {
    id: "filter",
    step: "2",
    title: "Filter Tar",
    lines: ["ceramic rings", "56 g tar tertahan"],
    tip: "Ceramic rings menahan 56 g tar — saluran tidak pernah mampat",
  },
  {
    id: "kondensor",
    step: "3",
    title: "Kondensor",
    lines: ["koil spiral", "air 8,0 L · 12 V"],
    tip: "Koil spiral · air pendingin 8,0 L pompa 12 V sirkulasi tertutup",
  },
  {
    id: "kolektor",
    step: "4",
    title: "Kolektor",
    lines: ["gravitasi", "113 mL kondensat"],
    tip: "Kolektor gravitasi → 113 mL kondensat (pH 3,42) per batch",
  },
];

const W = 160;
const GAP = 45;
const X0 = 10;
const stepX = W + GAP; // 205
const NODE_Y = 70;
const NODE_H = 92;

function Tip({ node, x }: { node: Node; x: number }) {
  const tipW = 300;
  const tipX = Math.min(Math.max(x + W / 2 - tipW / 2, 4), 1000 - tipW - 4);
  return (
    <g
      className="pointer-events-none -translate-y-1 opacity-0 transition-[opacity,transform] duration-200 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus:translate-y-0 group-focus:opacity-100 motion-reduce:transition-none"
      aria-hidden
    >
      <rect x={tipX} y={6} width={tipW} height={38} rx={9} fill="#151A17" />
      <text
        x={tipX + tipW / 2}
        y={30}
        textAnchor="middle"
        fontSize={12}
        fill="#FAFAF4"
      >
        {node.tip}
      </text>
    </g>
  );
}

export function FlowDiagram() {
  return (
    <div>
      {/* Desktop: SVG horizontal */}
      <div className="hidden md:block">
        <svg
          viewBox="0 0 1000 360"
          className="w-full"
          role="group"
          aria-label="Diagram alur PAPYUS: umpan, reaktor, filter tar, kondensor, kolektor, dan loop air pendingin"
        >
          <defs>
            <marker
              id="arr"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0 0 L10 5 L0 10 z" fill="#8C9288" />
            </marker>
            <marker
              id="arrg"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0 0 L10 5 L0 10 z" fill="#2F9250" />
            </marker>
          </defs>

          {/* Aliran uap antar node */}
          {NODES.slice(0, -1).map((n, i) => {
            const x1 = X0 + i * stepX + W;
            const x2 = X0 + (i + 1) * stepX;
            return (
              <g key={`f${i}`} aria-hidden>
                <line
                  x1={x1}
                  y1={NODE_Y + NODE_H / 2}
                  x2={x2 - 4}
                  y2={NODE_Y + NODE_H / 2}
                  stroke="#C9D3C4"
                  strokeWidth={2}
                  markerEnd="url(#arr)"
                />
                <line
                  className="vapor-line"
                  x1={x1}
                  y1={NODE_Y + NODE_H / 2}
                  x2={x2 - 6}
                  y2={NODE_Y + NODE_H / 2}
                  stroke="#2F9250"
                  strokeWidth={3}
                  strokeDasharray="6 8"
                />
              </g>
            );
          })}

          {/* Node */}
          {NODES.map((n, i) => {
            const x = X0 + i * stepX;
            return (
              <g
                key={n.id}
                className="group cursor-default outline-none"
                tabIndex={0}
                role="img"
                aria-label={`${n.step ? `${n.step}. ` : ""}${n.title}. ${n.lines[0]} ${n.lines[1]}. ${n.tip}`}
              >
                <Tip node={n} x={x} />
                <rect
                  x={x}
                  y={NODE_Y}
                  width={W}
                  height={NODE_H}
                  rx={16}
                  fill="#FFFFFF"
                  stroke="#E4E5DE"
                  strokeWidth={1.5}
                  className="transition-all group-hover:stroke-[#5CC46A] group-focus:stroke-[#FFD93D] group-focus:stroke-2"
                />
                {n.step && (
                  <>
                    <circle cx={x + 24} cy={NODE_Y + 26} r={13} fill="#14583A" />
                    <text
                      x={x + 24}
                      y={NODE_Y + 30}
                      textAnchor="middle"
                      fontSize={13}
                      fontWeight={800}
                      fill="#FFD93D"
                    >
                      {n.step}
                    </text>
                  </>
                )}
                <text
                  x={x + (n.step ? 44 : 16)}
                  y={NODE_Y + 31}
                  fontSize={14}
                  fontWeight={800}
                  fill="#151A17"
                >
                  {n.title}
                </text>
                <text x={x + 16} y={NODE_Y + 60} fontSize={12} fill="#353B36">
                  {n.lines[0]}
                </text>
                <text x={x + 16} y={NODE_Y + 78} fontSize={12} fill="#8C9288">
                  {n.lines[1]}
                </text>
              </g>
            );
          })}

          {/* Loop air pendingin */}
          <g aria-hidden>
            <path
              d="M 430 255 H 645 Q 705 255 705 205 V 168"
              fill="none"
              stroke="#2F9250"
              strokeWidth={2}
              strokeDasharray="6 7"
              className="vapor-line"
              markerEnd="url(#arrg)"
            />
            <path
              d="M 662 172 V 262 Q 662 306 612 306 H 434"
              fill="none"
              stroke="#A97A0B"
              strokeWidth={2}
              markerEnd="url(#arr)"
            />
            <rect x={150} y={232} width={280} height={72} rx={14} fill="#EFF6E7" stroke="#A6E38E" strokeWidth={1.5} />
            <text x={170} y={260} fontSize={13} fontWeight={800} fill="#14583A">
              Reservoir 8,0 L · Pompa 12 V
            </text>
            <text x={170} y={282} fontSize={11} fill="#353B36">
              sirkulasi tertutup · ΔT +12,4 °C (±414,7 kJ)
            </text>
            <text x={505} y={247} fontSize={11} fontWeight={700} fill="#14583A">
              air dingin
            </text>
            <text x={478} y={326} fontSize={11} fontWeight={700} fill="#353B36">
              air panas kembali
            </text>
          </g>
        </svg>
      </div>

      {/* Mobile: stack vertikal */}
      <div className="flex flex-col gap-2 md:hidden">
        {NODES.map((n, i) => (
          <div key={n.id}>
            <div className="flex items-start gap-3 rounded-2xl border border-line bg-card p-4">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-g-900 text-xs font-black text-y-500">
                {n.step ?? "•"}
              </span>
              <div>
                <p className="text-sm font-bold text-ink">{n.title}</p>
                <p className="text-xs text-muted-foreground">{n.tip}</p>
              </div>
            </div>
            {i < NODES.length - 1 && (
              <div className="flex justify-center py-1" aria-hidden>
                <ArrowDownIcon className="size-4 text-g-900" />
              </div>
            )}
          </div>
        ))}
        <div className="rounded-2xl border border-g-300 bg-g-100 p-4 text-xs leading-relaxed text-g-900">
          <span className="font-bold">Loop air pendingin:</span> reservoir 8,0 L ·
          pompa 12 V sirkulasi tertutup · ΔT +12,4 °C (±414,7 kJ).
        </div>
      </div>
    </div>
  );
}
