import React, { useState } from 'react';
import { SCORE_KEYS, SCORE_LABELS } from '../data/companies';
import type { SierCompany } from '../types/company';

// Refined Navy & Slate Editorial Palette
export const COMPARE_COLORS = [
  {
    stroke: '#162B4D',
    fill: 'rgba(22, 43, 77, 0.13)',
    badge: 'bg-[#162B4D]',
    dash: undefined,
  },
  {
    stroke: '#2E6295',
    fill: 'rgba(46, 98, 149, 0.10)',
    badge: 'bg-[#2E6295]',
    dash: undefined,
  },
  {
    stroke: '#0F6E6E',
    fill: 'rgba(15, 110, 110, 0.08)',
    badge: 'bg-[#0F6E6E]',
    dash: '4 3',
  },
  {
    stroke: '#64748B',
    fill: 'rgba(100, 116, 139, 0.08)',
    badge: 'bg-slate-500',
    dash: '2 2',
  },
];

interface RadarChartProps {
  companies: SierCompany[];
  size?: number;
  highlightId?: string | null;
  showLegend?: boolean;
}

export const RadarChart: React.FC<RadarChartProps> = ({
  companies,
  size = 280,
  highlightId = null,
  showLegend = true,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const activeId = hoveredId ?? highlightId;

  const center = size / 2;
  const maxRadius = size * 0.34;
  const levels = [1, 2, 3, 4, 5];
  const angleStep = (Math.PI * 2) / SCORE_KEYS.length;

  const getPoint = (axisIndex: number, value: number) => {
    const angle = angleStep * axisIndex - Math.PI / 2;
    const radius = (value / 5) * maxRadius;
    return {
      x: center + radius * Math.cos(angle),
      y: center + radius * Math.sin(angle),
    };
  };

  return (
    <div className="flex flex-col items-center">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="overflow-visible select-none"
        role="img"
        aria-label="企業6軸評価レーダーチャート"
      >
        {/* Grid polygons */}
        {levels.map((level) => {
          const pts = SCORE_KEYS.map((_, idx) => {
            const p = getPoint(idx, level);
            return `${p.x},${p.y}`;
          }).join(' ');
          return (
            <polygon
              key={level}
              points={pts}
              fill="none"
              stroke={level === 5 ? '#CBD5E1' : '#E2E8F0'}
              strokeWidth={1}
            />
          );
        })}

        {/* Axes & labels */}
        {SCORE_KEYS.map((key, idx) => {
          const end = getPoint(idx, 5);
          const labelPos = getPoint(idx, 6.1);
          let textAnchor: 'middle' | 'start' | 'end' = 'middle';
          if (labelPos.x > center + 12) textAnchor = 'start';
          else if (labelPos.x < center - 12) textAnchor = 'end';

          return (
            <g key={key}>
              <line
                x1={center}
                y1={center}
                x2={end.x}
                y2={end.y}
                stroke="#E2E8F0"
                strokeWidth={1}
              />
              <text
                x={labelPos.x}
                y={labelPos.y}
                textAnchor={textAnchor}
                dominantBaseline="central"
                className="fill-slate-600 text-[10.5px] font-medium"
              >
                {SCORE_LABELS[key]}
              </text>
            </g>
          );
        })}

        {/* Scale markers */}
        {[2, 4, 5].map((lv) => {
          const p = getPoint(0, lv);
          return (
            <text
              key={lv}
              x={p.x + 5}
              y={p.y}
              className="fill-slate-400 text-[9px] font-num"
              dominantBaseline="central"
            >
              {lv}
            </text>
          );
        })}

        {/* Company polygons */}
        {companies.map((company, cIdx) => {
          const palette = COMPARE_COLORS[cIdx % COMPARE_COLORS.length];
          const isDimmed = activeId !== null && activeId !== company.id;
          const isFocused = activeId === company.id;

          const points = SCORE_KEYS.map((key, idx) => {
            const p = getPoint(idx, company.scores[key]);
            return `${p.x},${p.y}`;
          }).join(' ');

          return (
            <g
              key={company.id}
              onMouseEnter={() => setHoveredId(company.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="cursor-pointer transition-opacity duration-150"
              style={{ opacity: isDimmed ? 0.18 : 1 }}
            >
              <polygon
                points={points}
                fill={palette.fill}
                stroke={palette.stroke}
                strokeWidth={isFocused ? 2.4 : 1.75}
                strokeDasharray={palette.dash}
                strokeLinejoin="round"
              />
              {SCORE_KEYS.map((key, idx) => {
                const p = getPoint(idx, company.scores[key]);
                return (
                  <circle
                    key={key}
                    cx={p.x}
                    cy={p.y}
                    r={isFocused ? 3.5 : 2.5}
                    fill="#FFFFFF"
                    stroke={palette.stroke}
                    strokeWidth={1.75}
                  />
                );
              })}
            </g>
          );
        })}
      </svg>

      {showLegend && companies.length > 0 && (
        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
          {companies.map((company, idx) => {
            const palette = COMPARE_COLORS[idx % COMPARE_COLORS.length];
            const isActive = activeId === company.id;
            return (
              <button
                key={company.id}
                type="button"
                onMouseEnter={() => setHoveredId(company.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`inline-flex items-center gap-1.5 text-[11px] transition ${
                  isActive
                    ? 'font-bold text-[#162B4D]'
                    : 'font-medium text-slate-600 hover:text-[#162B4D]'
                }`}
              >
                <span className={`h-2 w-2 rounded-[2px] ${palette.badge}`} />
                <span>{company.shortName}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
