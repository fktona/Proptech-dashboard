"use client";

import { Icons } from "@/app/icons";
import { useState, useRef, useCallback } from "react";

interface BarGroup {
  label: string;
  values: [number, number, number]; // [blue, green, red]
}

interface BarChartProps {
  data?: BarGroup[];
  threshold?: number;
  yMax?: number;
  tooltipLabel?: string;
  colors?: [string, string, string];
  visibleCount?: number;
}

const DEFAULT_DATA: BarGroup[] = [
  { label: "Jan", values: [35, 27, 10] },
  { label: "Feb", values: [5,  27, 10] },
  { label: "Mar", values: [14, 6,  3]  },
  { label: "Apr", values: [14, 25, 10] },
  { label: "May", values: [10, 2,  7]  },
  { label: "Jun", values: [36, 48, 7]  },
  { label: "Jul", values: [23, 36, 17] },
  { label: "Aug", values: [23, 6,  17] },
  { label: "Sep", values: [36, 33, 6]  },
  { label: "Oct", values: [20, 15, 8]  },
  { label: "Nov", values: [28, 22, 12] },
  { label: "Dec", values: [18, 30, 9]  },
];

const Y_TICKS = [0, 10, 20, 30, 40, 50];

export default function BarChart({
  data = DEFAULT_DATA,
  threshold = 42,
  yMax = 50,
  tooltipLabel = "455",
  colors = ["#4545FE", "#12B76A", "#F04438"],
  visibleCount = 9,
}: BarChartProps) {
  const [offset, setOffset] = useState(0);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; value: string } | null>(null);
  const chartRef = useRef<SVGSVGElement>(null);

  const maxVisible = data.length - visibleCount;
  const visible = data.slice(offset, offset + visibleCount);

  const prev = useCallback(() => setOffset((o) => Math.max(0, o - 1)), []);
  const next = useCallback(() => setOffset((o) => Math.min(maxVisible, o + 1)), [maxVisible]);

  // Layout constants
  const W = 720;
  const H = 340;
  const PAD_LEFT = 52;
  const PAD_RIGHT = 16;
  const PAD_TOP = 20;
  const PAD_BOTTOM = 36;
  const chartW = W - PAD_LEFT - PAD_RIGHT;
  const chartH = H - PAD_TOP - PAD_BOTTOM;

  const groupW = chartW / visibleCount;
  const barW = Math.floor(groupW * 0.18);
  const barGap = Math.floor(groupW * 0.04);

  const toY = (v: number) => PAD_TOP + chartH - (v / yMax) * chartH;
  const thresholdY = toY(threshold);

  return (
    <div className="relative flex items-center gap-2 w-full select-none">
      <button
        onClick={prev}
        disabled={offset === 0}
        className="shrink-0 w-[13.5px] h-[13.5px] rounded-full bg-[#F0F0F0] flex items-center justify-center disabled:opacity-30 hover:bg-[#E0E0E0] transition-colors"
      >
                <Icons.FilledRight size={13.5} color="#191919" className="rotate-180" />
      </button>

      {/* SVG Chart */}
      <div className="flex-1 overflow-hidden">
        <svg
          ref={chartRef}
          viewBox={`0 0 ${W} ${H}`}
          className="w-full"
          style={{ height: "auto" }}
          onMouseLeave={() => setTooltip(null)}
        >
          {/* Y axis gridlines + labels */}
          {Y_TICKS.map((tick) => {
            const y = toY(tick);
            return (
              <g key={tick}>
                <line
                  x1={PAD_LEFT}
                  x2={W - PAD_RIGHT}
                  y1={y}
                  y2={y}
                  stroke={tick === 0 ? "#D0D0D0" : "#F0F0F0"}
                  strokeWidth={tick === 0 ? 1.5 : 1}
                />
                <text
                  x={PAD_LEFT - 8}
                  y={y + 4}
                  textAnchor="end"
                  fontSize={11}
                  fill="#888"
                  fontFamily="inherit"
                >
                  {tick === 0 ? "0" : `${tick}m`}
                </text>
              </g>
            );
          })}

          {visible.map((group, gi) => {
            const groupX = PAD_LEFT + gi * groupW + groupW / 2;
            const totalBarW = (barW + barGap) * 3 - barGap;
            const startX = groupX - totalBarW / 2;

            return (
              <g key={group.label}>
                {group.values.map((val, bi) => {
                  const bx = startX + bi * (barW + barGap);
                  const bh = (val / yMax) * chartH;
                  const by = toY(val);

                  return (
                    <rect
                      key={bi}
                      x={bx}
                      y={by}
                      width={barW}
                      height={bh}
                      rx={2}
                      fill={colors[bi]}
                      onMouseEnter={(e) => {
                        const rect = chartRef.current?.getBoundingClientRect();
                        if (!rect) return;
                        setTooltip({
                          x: bx + barW / 2,
                          y: by - 8,
                          value: String(val),
                        });
                      }}
                      className="cursor-pointer opacity-90 hover:opacity-100 transition-opacity"
                    />
                  );
                })}
                <text
                  x={groupX}
                  y={H - PAD_BOTTOM + 18}
                  textAnchor="middle"
                  fontSize={12}
                  fill="#888"
                  fontFamily="inherit"
                >
                  {group.label}
                </text>
              </g>
            );
          })}
          {tooltip && (
            <g>
              <rect
                x={tooltip.x - 18}
                y={tooltip.y - 18}
                width={36}
                height={20}
                rx={4}
                fill="#C0392B"
              />
              <text
                x={tooltip.x}
                y={tooltip.y - 4}
                textAnchor="middle"
                fontSize={11}
                fill="white"
                fontFamily="inherit"
                fontWeight="600"
              >
                {tooltip.value}
              </text>
            </g>
          )}
        </svg>
      </div>
      <button
        onClick={next}
        disabled={offset >= maxVisible}
        className="shrink-0 w-[13.5px] h-[13.5px] rounded-full bg-[#F0F0F0] flex items-center justify-center disabled:opacity-30 hover:bg-[#E0E0E0] transition-colors"
      >
        <Icons.FilledRight size={13.5} color="#191919" />
      </button>
    </div>
  );
}
