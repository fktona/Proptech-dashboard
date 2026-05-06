"use client";

import { DEFAULT_DATA } from "@/data/dummy";
import { BarChartProps } from "@/types";
import { useState, useRef, useCallback } from "react";



const Y_TICKS = [0, 10, 20, 30, 40, 50];

export default function BarChart({
  data = DEFAULT_DATA,
  threshold = 42,
  yMax = 50,
  colors = ["#4545FE", "#12B76A", "#F04438"],
  visibleCount = 9,
}: BarChartProps) {
  const [offset, setOffset] = useState(0);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; value: string } | null>(null);
  const chartRef = useRef<SVGSVGElement>(null);

  const maxOffset = data.length - visibleCount;
  const visible = data.slice(offset, offset + visibleCount);

  const prev = useCallback(() => setOffset((o) => Math.max(0, o - 1)), []);
  const next = useCallback(() => setOffset((o) => Math.min(maxOffset, o + 1)), [maxOffset]);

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
    <div className="relative flex items-center gap-2 w-full select-none h-[160px]">
      <button
        onClick={prev}
        disabled={offset === 0}
        className="shrink-0 w-8 h-8 rounded-full bg-[#F0F0F0] flex items-center justify-center disabled:opacity-30 hover:bg-[#E0E0E0] transition-colors"
      >
        <svg width="7" height="12" viewBox="0 0 6 10" fill="none">
          <path d="M5 1L1 5L5 9" stroke="#191919" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div className="flex-1 overflow-hidden">
        <svg
          ref={chartRef}
          viewBox={`0 0 ${W} ${H}`}
          className="w-full"
          style={{ height: "160px", width: "100%" }}
          onMouseLeave={() => setTooltip(null)}
        >
          {Y_TICKS.map((tick) => {
            const y = toY(tick);
            return (
              <g key={tick}>
                <line
                  x1={PAD_LEFT} x2={W - PAD_RIGHT}
                  y1={y} y2={y}
                  stroke={tick === 0 ? "#D0D0D0" : "#F0F0F0"}
                  strokeWidth={tick === 0 ? 1.5 : 1}
                />
                <text x={PAD_LEFT - 8} y={y + 4} textAnchor="end" fontSize={11} fill="#888" fontFamily="inherit">
                  {tick === 0 ? "0" : `${tick}m`}
                </text>
              </g>
            );
          })}
          <line
            x1={PAD_LEFT} x2={W - PAD_RIGHT}
            y1={thresholdY} y2={thresholdY}
            stroke="#E04040" strokeWidth={1.5}
          />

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
                      x={bx} y={by}
                      width={barW} height={bh}
                      rx={2}
                      fill={colors[bi]}
                      onMouseEnter={() => setTooltip({ x: bx + barW / 2, y: by - 8, value: String(val) })}
                      className="cursor-pointer opacity-90 hover:opacity-100 transition-opacity"
                    />
                  );
                })}
                <text
                  x={groupX} y={H - PAD_BOTTOM + 18}
                  textAnchor="middle" fontSize={12} fill="#888" fontFamily="inherit"
                >
                  {group.label}
                </text>
              </g>
            );
          })}

          {tooltip && (
            <g>
              <rect x={tooltip.x - 18} y={tooltip.y - 18} width={36} height={20} rx={4} fill="#C0392B" />
              <text x={tooltip.x} y={tooltip.y - 4} textAnchor="middle" fontSize={11} fill="white" fontFamily="inherit" fontWeight="600">
                {tooltip.value}
              </text>
            </g>
          )}
        </svg>
      </div>

      <button
        onClick={next}
        disabled={offset >= maxOffset}
        className="shrink-0 w-8 h-8 rounded-full bg-[#F0F0F0] flex items-center justify-center disabled:opacity-30 hover:bg-[#E0E0E0] transition-colors"
      >
        <svg width="7" height="12" viewBox="0 0 6 10" fill="none">
          <path d="M1 1L5 5L1 9" stroke="#191919" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
