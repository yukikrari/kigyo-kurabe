import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import type {
  IndustryGroup,
  SierCategory,
  SierCompany,
  SierSubTag,
} from '../types/company';
import {
  ALL_INDUSTRIES,
  calcEstimatedAvgSalary,
  DIFFICULTY_STYLES,
  formatRevenue,
  getCompanyAvgAgeNumeric,
  getCompanyIndustry,
  getPrimarySalary,
  getSalaryByAgeFull,
  getSierSubTags,
  isNttGroupCompany,
} from '../utils/filterAndFormat';
import { CompanyLogo } from './CompanyLogo';

interface PositioningMapProps {
  companies: SierCompany[];
  compareIds: string[];
  onOpenDetail: (company: SierCompany) => void;
}

type AxisOption = {
  id: string;
  label: string;
  unit: string;
  min: number;
  max: number;
  ticks: number[];
  midValue: number;
  invert?: boolean;
  getValue: (c: SierCompany) => number;
};

const AXIS_OPTIONS: AxisOption[] = [
  {
    id: 'primarySalary',
    label: '平均年収（公式優先／推定）',
    unit: '万円',
    min: 400,
    max: 1400,
    ticks: [500, 700, 900, 1100, 1300],
    midValue: 850,
    getValue: (c) => getPrimarySalary(c).value,
  },
  {
    id: 'estimatedAvg',
    label: '推定平均年収（OpenMoney換算）',
    unit: '万円',
    min: 400,
    max: 1400,
    ticks: [500, 700, 900, 1100, 1300],
    midValue: 850,
    getValue: (c) => calcEstimatedAvgSalary(c).estimatedSalary,
  },
  {
    id: 'overtime',
    label: '月平均残業時間（右ほど少残業）',
    unit: 'h',
    min: 12,
    max: 32,
    ticks: [30, 25, 20, 15],
    midValue: 21,
    invert: true,
    getValue: (c) => c.overtimeHours,
  },
  {
    id: 'difficulty',
    label: '選考難易度（右ほど難関）',
    unit: 'pt',
    min: 2.8,
    max: 5.2,
    ticks: [3.0, 3.5, 4.0, 4.5, 5.0],
    midValue: 4.0,
    getValue: (c) => c.difficultyScore,
  },
  {
    id: 'hiring',
    label: '年間新卒採用人数',
    unit: '名',
    min: 0,
    max: 1300,
    ticks: [0, 300, 600, 900, 1200],
    midValue: 200,
    getValue: (c) => c.annualHiring,
  },
  {
    id: 'avgAge',
    label: '社員平均年齢',
    unit: '歳',
    min: 27,
    max: 47,
    ticks: [30, 35, 40, 45],
    midValue: 39,
    getValue: (c) => getCompanyAvgAgeNumeric(c) ?? c.avgAge,
  },
  {
    id: 'age35',
    label: '35歳 推定年収',
    unit: '万円',
    min: 500,
    max: 1250,
    ticks: [600, 800, 1000, 1200],
    midValue: 800,
    getValue: (c) => getSalaryByAgeFull(c).age35 ?? c.salaryByAge.age35,
  },
];

type SierSubFilter = 'all' | 'ntt' | SierSubTag | SierCategory;

const SIER_SUB_FILTERS: Array<{ id: SierSubFilter; label: string }> = [
  { id: 'all', label: 'SIer全体' },
  { id: 'メーカー系', label: 'メーカー系' },
  { id: 'ユーザー系', label: 'ユーザー系' },
  { id: '独立系', label: '独立系' },
  { id: '外資・コンサル系', label: '外資・コンサル系' },
  { id: 'ntt', label: 'NTTグループ系' },
  { id: '金融系', label: '金融系' },
  { id: '保険系', label: '保険系' },
];

// 企業ロゴや画面全体のトーンを邪魔しない落ち着いた色分け
const GROUP_DOT_COLOR: Record<string, string> = {
  メーカー系: '#1B365D',
  ユーザー系: '#2E6295',
  独立系: '#0F6E6E',
  '外資・コンサル系': '#5B5288',
  'IT・Web・SaaS': '#0F6E6E',
  '通信・インフラ': '#2E6295',
  '鉄道・交通': '#2D6A5A',
  メーカー: '#475569',
  'カード・決済': '#8B5E34',
  '金融（IT職）': '#3A4F7A',
};

function getDotColor(c: SierCompany, industryScope: IndustryGroup | 'all'): string {
  if (industryScope === 'SIer') {
    return GROUP_DOT_COLOR[c.category] ?? '#1B365D';
  }
  const ind = getCompanyIndustry(c);
  if (ind === 'SIer') return GROUP_DOT_COLOR[c.category] ?? '#1B365D';
  return GROUP_DOT_COLOR[ind] ?? '#1B365D';
}

interface QuadrantInfo {
  tl: string;
  tr: string;
  bl: string;
  br: string;
  highlight: 'tr' | 'tl' | 'br' | 'none';
}

function getQuadrantInfo(xId: string, yId: string): QuadrantInfo {
  const yIsSalary =
    yId === 'primarySalary' || yId === 'estimatedAvg' || yId === 'age35';
  if (xId === 'overtime' && yIsSalary) {
    return {
      tr: '高年収 × 少残業（バランス優良）',
      tl: '高年収 × 残業やや多め',
      br: '少残業 × 標準年収',
      bl: '標準レンジ',
      highlight: 'tr',
    };
  }
  if (xId === 'difficulty' && yIsSalary) {
    return {
      tl: '高年収 × 狙い目ゾーン',
      tr: '高年収 × 難関企業',
      bl: '標準 × 狙い目',
      br: '難関 × 成長・若手重視',
      highlight: 'tl',
    };
  }
  if (xId === 'hiring' && yId === 'difficulty') {
    return {
      br: '採用枠広め × 狙い目',
      tr: '大規模採用 × 難関大手',
      tl: '少数精鋭 × 難関',
      bl: '少数採用 × 標準',
      highlight: 'br',
    };
  }
  return {
    tl: '',
    tr: '',
    bl: '',
    br: '',
    highlight: 'none',
  };
}

interface PositionedNode {
  company: SierCompany;
  x: number;
  y: number;
  rawX: number;
  rawY: number;
  labelPos: { x: number; y: number; anchor: 'start' | 'end' | 'middle' } | null;
}

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 1000) / 1000;
}

export const PositioningMap: React.FC<PositioningMapProps> = ({
  companies,
  compareIds,
  onOpenDetail,
}) => {
  const [industryScope, setIndustryScope] = useState<IndustryGroup | 'all'>('SIer');
  const [sierSub, setSierSub] = useState<SierSubFilter>('all');
  const [xAxisId, setXAxisId] = useState('overtime');
  const [yAxisId, setYAxisId] = useState('primarySalary');
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const industryCounts = useMemo(() => {
    const map: Record<string, number> = { all: companies.length };
    for (const ind of ALL_INDUSTRIES) {
      map[ind] = companies.filter((c) => getCompanyIndustry(c) === ind).length;
    }
    return map;
  }, [companies]);

  const sierSubCounts = useMemo(() => {
    const siers = companies.filter((c) => getCompanyIndustry(c) === 'SIer');
    return {
      all: siers.length,
      メーカー系: siers.filter((c) => c.category === 'メーカー系').length,
      ユーザー系: siers.filter((c) => c.category === 'ユーザー系').length,
      独立系: siers.filter((c) => c.category === '独立系').length,
      '外資・コンサル系': siers.filter((c) => c.category === '外資・コンサル系').length,
      ntt: siers.filter(isNttGroupCompany).length,
      金融系: siers.filter((c) => getSierSubTags(c).includes('金融系')).length,
      保険系: siers.filter((c) => getSierSubTags(c).includes('保険系')).length,
    } as Record<SierSubFilter, number>;
  }, [companies]);

  const visibleCompanies = useMemo(() => {
    if (industryScope === 'all') return companies;
    const byIndustry = companies.filter(
      (c) => getCompanyIndustry(c) === industryScope
    );
    if (industryScope !== 'SIer' || sierSub === 'all') return byIndustry;
    if (sierSub === 'ntt') return byIndustry.filter(isNttGroupCompany);
    if (sierSub === '金融系' || sierSub === '保険系') {
      return byIndustry.filter((c) => getSierSubTags(c).includes(sierSub));
    }
    return byIndustry.filter((c) => c.category === sierSub);
  }, [companies, industryScope, sierSub]);

  const matchedIds = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return new Set<string>();
    return new Set(
      visibleCompanies
        .filter((c) =>
          [c.name, c.shortName, c.englishName, c.parentGroup]
            .join(' ')
            .toLowerCase()
            .includes(q)
        )
        .map((c) => c.id)
    );
  }, [visibleCompanies, searchQuery]);

  const xAxis = AXIS_OPTIONS.find((a) => a.id === xAxisId) ?? AXIS_OPTIONS[2];
  const yAxis = AXIS_OPTIONS.find((a) => a.id === yAxisId) ?? AXIS_OPTIONS[0];
  const quadrant = getQuadrantInfo(xAxis.id, yAxis.id);

  const width = 960;
  const height = 500;
  const pad = { top: 28, right: 32, bottom: 52, left: 86 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const scaleX = (val: number) => {
    const ratio = (val - xAxis.min) / (xAxis.max - xAxis.min);
    const clamped = Math.max(0.025, Math.min(0.975, ratio));
    const norm = xAxis.invert ? 1 - clamped : clamped;
    return pad.left + norm * plotW;
  };

  const scaleY = (val: number) => {
    const ratio = (val - yAxis.min) / (yAxis.max - yAxis.min);
    const clamped = Math.max(0.025, Math.min(0.975, ratio));
    const norm = yAxis.invert ? 1 - clamped : clamped;
    return pad.top + (1 - norm) * plotH;
  };

  const midX = scaleX(xAxis.midValue);
  const midY = scaleY(yAxis.midValue);

  // 決定論的な重なり解消（微小ジッター＋反発）＆重ならない企業名ラベル配置
  const nodes: PositionedNode[] = useMemo(() => {
    const pts = visibleCompanies.map((c) => {
      const rawX = scaleX(xAxis.getValue(c));
      const rawY = scaleY(yAxis.getValue(c));
      // 同一座標の団子を避ける初期微小シード
      const s1 = (hashSeed(c.id) - 0.5) * 6;
      const s2 = (hashSeed(c.id + '_y') - 0.5) * 4;
      return {
        company: c,
        rawX,
        rawY,
        x: rawX + s1,
        y: rawY + s2,
      };
    });

    const minDist = visibleCompanies.length > 60 ? 11.5 : 14;
    const maxOffsetX = visibleCompanies.length > 60 ? 22 : 16;
    const maxOffsetY = 9;

    for (let iter = 0; iter < 20; iter++) {
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const a = pts[i];
          const b = pts[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.01;
          if (dist < minDist) {
            const push = (minDist - dist) * 0.52;
            const ux = dx / dist;
            const uy = dy / dist;
            // 横方向優先で分散させ、縦軸（年収等）の位置ズレを最小化
            a.x -= ux * push * 1.15;
            b.x += ux * push * 1.15;
            a.y -= uy * push * 0.45;
            b.y += uy * push * 0.45;
          }
        }
      }
      for (const p of pts) {
        p.x = Math.max(
          pad.left + 8,
          Math.min(pad.left + plotW - 8, Math.max(p.rawX - maxOffsetX, Math.min(p.rawX + maxOffsetX, p.x)))
        );
        p.y = Math.max(
          pad.top + 8,
          Math.min(pad.top + plotH - 8, Math.max(p.rawY - maxOffsetY, Math.min(p.rawY + maxOffsetY, p.y)))
        );
      }
    }

    // ラベル配置（衝突判定つき）
    const placedBoxes: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];
    const maxLabels = visibleCompanies.length <= 36 ? visibleCompanies.length : 28;
    let labelCount = 0;

    // 検索ヒット・比較選択・主要企業を優先してラベル配置
    const order = [...pts.keys()].sort((ia, ib) => {
      const ca = pts[ia].company;
      const cb = pts[ib].company;
      const prioA =
        (matchedIds.has(ca.id) ? 100000 : 0) +
        (compareIds.includes(ca.id) ? 50000 : 0) +
        getPrimarySalary(ca).value * 2 +
        ca.annualHiring;
      const prioB =
        (matchedIds.has(cb.id) ? 100000 : 0) +
        (compareIds.includes(cb.id) ? 50000 : 0) +
        getPrimarySalary(cb).value * 2 +
        cb.annualHiring;
      return prioB - prioA;
    });

    const labelMap = new Map<
      string,
      { x: number; y: number; anchor: 'start' | 'end' | 'middle' }
    >();

    for (const idx of order) {
      const p = pts[idx];
      const force = matchedIds.has(p.company.id) || compareIds.includes(p.company.id);
      if (!force && labelCount >= maxLabels) continue;

      const textLen = p.company.shortName.length;
      const boxW = Math.min(116, Math.max(38, textLen * 9.2));
      const boxH = 13;

      const candidates: Array<{
        x: number;
        y: number;
        anchor: 'start' | 'end' | 'middle';
        x1: number;
        y1: number;
        x2: number;
        y2: number;
      }> = [
        {
          x: p.x + 8,
          y: p.y + 3.5,
          anchor: 'start',
          x1: p.x + 7,
          y1: p.y - 6,
          x2: p.x + 7 + boxW,
          y2: p.y + 7,
        },
        {
          x: p.x - 8,
          y: p.y + 3.5,
          anchor: 'end',
          x1: p.x - 7 - boxW,
          y1: p.y - 6,
          x2: p.x - 7,
          y2: p.y + 7,
        },
        {
          x: p.x,
          y: p.y - 9,
          anchor: 'middle',
          x1: p.x - boxW / 2,
          y1: p.y - 9 - boxH,
          x2: p.x + boxW / 2,
          y2: p.y - 9,
        },
        {
          x: p.x,
          y: p.y + 16,
          anchor: 'middle',
          x1: p.x - boxW / 2,
          y1: p.y + 6,
          x2: p.x + boxW / 2,
          y2: p.y + 6 + boxH,
        },
      ];

      for (const cand of candidates) {
        if (
          cand.x1 < pad.left + 2 ||
          cand.x2 > pad.left + plotW - 2 ||
          cand.y1 < pad.top + 2 ||
          cand.y2 > pad.top + plotH - 2
        ) {
          continue;
        }
        const overlaps = placedBoxes.some(
          (b) =>
            cand.x1 < b.x2 + 2 &&
            cand.x2 > b.x1 - 2 &&
            cand.y1 < b.y2 + 2 &&
            cand.y2 > b.y1 - 2
        );
        if (!overlaps || force) {
          placedBoxes.push({ x1: cand.x1, y1: cand.y1, x2: cand.x2, y2: cand.y2 });
          labelMap.set(p.company.id, { x: cand.x, y: cand.y, anchor: cand.anchor });
          labelCount++;
          break;
        }
      }
    }

    return pts.map((p) => ({
      ...p,
      labelPos: labelMap.get(p.company.id) ?? null,
    }));
  }, [visibleCompanies, xAxis, yAxis, matchedIds, compareIds]);

  const hoveredNode = useMemo(
    () => nodes.find((n) => n.company.id === hoveredId) ?? null,
    [nodes, hoveredId]
  );

  // フローティングツールチップの座標（端で見切れないよう自動反転）
  const tooltipStyle = useMemo(() => {
    if (!hoveredNode) return null;
    const leftPct = (hoveredNode.x / width) * 100;
    const topPct = (hoveredNode.y / height) * 100;
    const flipX = leftPct > 62;
    const flipY = topPct > 65;
    return {
      left: `${leftPct}%`,
      top: `${topPct}%`,
      transform: `translate(${flipX ? 'calc(-100% - 14px)' : '14px'}, ${
        flipY ? 'calc(-100% - 10px)' : '-24px'
      })`,
    };
  }, [hoveredNode]);

  const hasSearch = searchQuery.trim().length > 0;

  return (
    <div className="space-y-4">
      {/* Step 1: 業界別セレクター（主軸） */}
      <div className="rounded-md border border-[#D8E1EC] bg-white px-5 py-4 space-y-3.5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1.5 text-[11px] font-bold tracking-wide text-[#4A5E7A]">
              業界を選ぶ
            </span>
            {[
              ...ALL_INDUSTRIES.map((ind) => ({ id: ind as IndustryGroup | 'all', label: ind })),
              { id: 'all' as const, label: '全業界まとめて' },
            ].map((item) => {
              const active = industryScope === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setIndustryScope(item.id);
                    if (item.id !== 'SIer') setSierSub('all');
                  }}
                  className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[#1B365D] bg-[#1B365D] text-white'
                      : 'border-[#D4DFEC] bg-[#F5F8FC] text-slate-700 hover:border-[#9FB3CC] hover:bg-white hover:text-[#1B365D]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`text-[10.5px] font-num ${
                      active ? 'text-white/80' : 'text-slate-400'
                    }`}
                  >
                    {industryCounts[item.id]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 企業位置スポットライト検索 */}
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="企業名でマップ上の位置を探す"
              className="h-8 w-full rounded border border-[#D8E1EC] bg-[#F5F8FC] pl-8 pr-7 text-xs text-slate-900 placeholder:text-slate-400 transition focus:border-[#1B365D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B365D]/10"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-800"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* SIer選択時のみ：系統サブフィルター */}
        {industryScope === 'SIer' && (
          <div className="flex flex-wrap items-center gap-1.5 border-t border-[#E6EDF5] pt-3">
            <span className="mr-1 text-[11px] font-semibold text-slate-500">
              SIer内の系統で絞る
            </span>
            {SIER_SUB_FILTERS.map((sub) => {
              const active = sierSub === sub.id;
              const dotColor =
                sub.id !== 'all' && sub.id !== 'ntt'
                  ? GROUP_DOT_COLOR[sub.id]
                  : undefined;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setSierSub(sub.id)}
                  className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    active
                      ? 'border-[#1B365D] bg-[#E6EEF8] font-semibold text-[#1B365D]'
                      : 'border-[#DCE5F0] bg-white text-slate-600 hover:border-[#B4C5DA] hover:text-[#1B365D]'
                  }`}
                >
                  {dotColor && (
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: dotColor }}
                    />
                  )}
                  <span>{sub.label}</span>
                  <span className="text-[10px] text-slate-400 font-num">
                    {sierSubCounts[sub.id]}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Step 2: 軸・プリセット */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6EDF5] pt-3">
          <div className="flex flex-wrap items-center gap-3">
            <label className="text-xs font-medium text-slate-600">
              横軸
              <select
                value={xAxisId}
                onChange={(e) => setXAxisId(e.target.value)}
                className="ml-2 h-8 cursor-pointer rounded border border-[#D4DFEC] bg-white px-2.5 text-xs font-semibold text-slate-800 transition hover:border-[#9FB3CC] focus:border-[#1B365D] focus:outline-none"
              >
                {AXIS_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-xs font-medium text-slate-600">
              縦軸
              <select
                value={yAxisId}
                onChange={(e) => setYAxisId(e.target.value)}
                className="ml-2 h-8 cursor-pointer rounded border border-[#D4DFEC] bg-white px-2.5 text-xs font-semibold text-slate-800 transition hover:border-[#9FB3CC] focus:border-[#1B365D] focus:outline-none"
              >
                {AXIS_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-0.5 text-[11px] font-medium text-slate-400">
              見方プリセット
            </span>
            {[
              { label: '残業 × 年収', x: 'overtime', y: 'primarySalary' },
              { label: '難易度 × 年収', x: 'difficulty', y: 'primarySalary' },
              { label: '採用数 × 難易度', x: 'hiring', y: 'difficulty' },
            ].map((p) => {
              const active = xAxisId === p.x && yAxisId === p.y;
              return (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setXAxisId(p.x);
                    setYAxisId(p.y);
                  }}
                  className={`rounded border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    active
                      ? 'border-[#1B365D] bg-[#1B365D] font-semibold text-white'
                      : 'border-[#DCE5F0] bg-[#F5F8FC] text-slate-600 hover:border-[#B4C5DA] hover:bg-white hover:text-[#1B365D]'
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Chart Card */}
      <div className="overflow-hidden rounded-md border border-[#D8E1EC] bg-white">
        {/* Compact Status & Legend Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4DFEC] bg-[#EEF3F9] px-4 py-2 text-[11.5px] text-slate-600">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[#1B365D]">
              {industryScope === 'all'
                ? '全業界'
                : industryScope === 'SIer' && sierSub !== 'all'
                ? `SIer（${SIER_SUB_FILTERS.find((s) => s.id === sierSub)?.label}）`
                : industryScope}
            </span>
            <span className="font-num font-bold text-[#1B365D]">
              {visibleCompanies.length}社
            </span>
            {hasSearch && (
              <span className="rounded bg-[#1B365D] px-1.5 py-0.5 text-[10.5px] font-semibold text-white font-num">
                検索ヒット {matchedIds.size}社
              </span>
            )}
          </div>
          <span className="text-[11px] text-slate-500">
            点にカーソルを合わせると企業情報を表示 ／ クリックで詳細を開きます（重なりを避けるため横方向に微調整配置）
          </span>
        </div>

        {/* Relative Wrapper for SVG + Floating Hover Card */}
        <div className="relative w-full overflow-x-auto p-3 sm:p-4">
          <div className="relative min-w-[720px]">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="h-auto w-full select-none"
              role="img"
              aria-label="業界別 企業分布マップ"
            >
              {/* Soft 4-Quadrant Background Tints */}
              {quadrant.highlight === 'tr' && (
                <rect
                  x={midX}
                  y={pad.top}
                  width={pad.left + plotW - midX}
                  height={midY - pad.top}
                  fill="#EBF5F5"
                  fillOpacity={0.75}
                />
              )}
              {quadrant.highlight === 'tl' && (
                <rect
                  x={pad.left}
                  y={pad.top}
                  width={midX - pad.left}
                  height={midY - pad.top}
                  fill="#EBF5F5"
                  fillOpacity={0.75}
                />
              )}
              {quadrant.highlight === 'br' && (
                <rect
                  x={midX}
                  y={midY}
                  width={pad.left + plotW - midX}
                  height={pad.top + plotH - midY}
                  fill="#EBF5F5"
                  fillOpacity={0.75}
                />
              )}

              {/* Subtle Vertical Gridlines (Clean Round Ticks) */}
              {xAxis.ticks.map((tickVal) => {
                const x = scaleX(tickVal);
                return (
                  <g key={`x-${tickVal}`}>
                    <line
                      x1={x}
                      y1={pad.top}
                      x2={x}
                      y2={pad.top + plotH}
                      stroke="#EEF2F7"
                      strokeWidth={1}
                    />
                    <text
                      x={x}
                      y={pad.top + plotH + 18}
                      textAnchor="middle"
                      className="fill-slate-500 text-[10.5px] font-num"
                    >
                      {xAxis.unit === 'pt' ? tickVal.toFixed(1) : tickVal.toLocaleString()}
                      {xAxis.unit === 'pt' ? '' : xAxis.unit}
                    </text>
                  </g>
                );
              })}

              {/* Subtle Horizontal Gridlines (Clean Round Ticks) */}
              {yAxis.ticks.map((tickVal) => {
                const y = scaleY(tickVal);
                return (
                  <g key={`y-${tickVal}`}>
                    <line
                      x1={pad.left}
                      y1={y}
                      x2={pad.left + plotW}
                      y2={y}
                      stroke="#EEF2F7"
                      strokeWidth={1}
                    />
                    <text
                      x={pad.left - 10}
                      y={y}
                      textAnchor="end"
                      dominantBaseline="central"
                      className="fill-slate-500 text-[10.5px] font-num"
                    >
                      {yAxis.unit === 'pt' ? tickVal.toFixed(1) : tickVal.toLocaleString()}
                      {yAxis.unit === 'pt' ? '' : yAxis.unit}
                    </text>
                  </g>
                );
              })}

              {/* Quadrant Reference Divider Lines */}
              <line
                x1={midX}
                y1={pad.top}
                x2={midX}
                y2={pad.top + plotH}
                stroke="#C8D6E6"
                strokeWidth={1}
                strokeDasharray="4 4"
              />
              <line
                x1={pad.left}
                y1={midY}
                x2={pad.left + plotW}
                y2={midY}
                stroke="#C8D6E6"
                strokeWidth={1}
                strokeDasharray="4 4"
              />

              {/* Subtle Quadrant Labels */}
              {quadrant.tr && (
                <text
                  x={pad.left + plotW - 10}
                  y={pad.top + 16}
                  textAnchor="end"
                  className={`text-[10.5px] font-semibold ${
                    quadrant.highlight === 'tr'
                      ? 'fill-[#0F6E6E]'
                      : 'fill-slate-400'
                  }`}
                >
                  {quadrant.tr}
                </text>
              )}
              {quadrant.tl && (
                <text
                  x={pad.left + 10}
                  y={pad.top + 16}
                  textAnchor="start"
                  className={`text-[10.5px] font-semibold ${
                    quadrant.highlight === 'tl'
                      ? 'fill-[#0F6E6E]'
                      : 'fill-slate-400'
                  }`}
                >
                  {quadrant.tl}
                </text>
              )}
              {quadrant.br && (
                <text
                  x={pad.left + plotW - 10}
                  y={pad.top + plotH - 10}
                  textAnchor="end"
                  className={`text-[10.5px] font-semibold ${
                    quadrant.highlight === 'br'
                      ? 'fill-[#0F6E6E]'
                      : 'fill-slate-400'
                  }`}
                >
                  {quadrant.br}
                </text>
              )}
              {quadrant.bl && (
                <text
                  x={pad.left + 10}
                  y={pad.top + plotH - 10}
                  textAnchor="start"
                  className="fill-slate-400 text-[10.5px] font-medium"
                >
                  {quadrant.bl}
                </text>
              )}

              {/* Outer Plot Frame */}
              <rect
                x={pad.left}
                y={pad.top}
                width={plotW}
                height={plotH}
                fill="none"
                stroke="#CBD6E4"
                strokeWidth={1}
              />

              {/* Axis Titles (Properly spaced from tick numbers) */}
              <text
                x={pad.left + plotW / 2}
                y={height - 10}
                textAnchor="middle"
                className="fill-[#4A5E7A] text-[11.5px] font-semibold"
              >
                {xAxis.label} →
              </text>
              <text
                x={18}
                y={pad.top + plotH / 2}
                textAnchor="middle"
                transform={`rotate(-90 18 ${pad.top + plotH / 2})`}
                className="fill-[#4A5E7A] text-[11.5px] font-semibold"
              >
                {yAxis.label} →
              </text>

              {/* Non-Hovered Data Points & Labels */}
              {nodes.map((node) => {
                const c = node.company;
                const isHover = hoveredId === c.id;
                const isMatched = matchedIds.has(c.id);
                const isSelected = compareIds.includes(c.id);
                const dimmed =
                  (hasSearch && !isMatched && !isHover) ||
                  (hoveredId !== null && !isHover);
                const dotColor = getDotColor(c, industryScope);

                return (
                  <g
                    key={c.id}
                    onMouseEnter={() => setHoveredId(c.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => onOpenDetail(c)}
                    className="cursor-pointer transition-opacity duration-150"
                    style={{ opacity: dimmed ? 0.25 : 1 }}
                  >
                    {/* Subtle search/compare outer ring */}
                    {(isMatched || isSelected || isHover) && (
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isHover ? 10 : 8.5}
                        fill="none"
                        stroke={isHover ? '#0F6E6E' : '#1B365D'}
                        strokeWidth={1.6}
                        strokeOpacity={0.45}
                      />
                    )}

                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isHover ? 6.5 : isMatched || isSelected ? 5.5 : 4.8}
                      fill={isHover ? '#0F6E6E' : dotColor}
                      fillOpacity={isHover || isMatched || isSelected ? 1 : 0.85}
                      stroke="#FFFFFF"
                      strokeWidth={1.5}
                    />

                    {node.labelPos && !isHover && (
                      <text
                        x={node.labelPos.x}
                        y={node.labelPos.y}
                        textAnchor={node.labelPos.anchor}
                        className={`pointer-events-none text-[10px] ${
                          isMatched || isSelected
                            ? 'fill-[#1B365D] font-bold'
                            : 'fill-slate-600 font-medium'
                        }`}
                        style={{
                          paintOrder: 'stroke',
                          stroke: '#FFFFFF',
                          strokeWidth: 3,
                          strokeLinejoin: 'round',
                        }}
                      >
                        {c.shortName}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Floating Hover Tooltip Card right beside the dot */}
            {hoveredNode && tooltipStyle && (
              <div
                style={tooltipStyle}
                className="pointer-events-none absolute z-20 w-64 rounded-md border border-[#C6D4E5] bg-white/98 p-3 shadow-lg backdrop-blur-xs"
              >
                {(() => {
                  const c = hoveredNode.company;
                  const sal = getPrimarySalary(c);
                  const diff = DIFFICULTY_STYLES[c.difficultyRank];
                  return (
                    <>
                      <div className="flex items-start gap-2.5">
                        <CompanyLogo company={c} size="sm" />
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-xs font-bold text-[#1B365D]">
                            {c.name}
                          </div>
                          <div className="mt-0.5 truncate text-[10.5px] text-slate-500">
                            {getCompanyIndustry(c) === 'SIer'
                              ? `SIer・${c.category}`
                              : getCompanyIndustry(c)}{' '}
                            ／ {c.parentGroup}
                          </div>
                        </div>
                      </div>

                      <div className="mt-2.5 grid grid-cols-3 gap-2 border-t border-[#E6EDF5] pt-2 text-[11px] font-num">
                        <div className="col-span-2">
                          <div className="flex items-center gap-1 text-[10px] text-slate-400">
                            <span
                              className={`rounded-[2px] px-1 py-0.5 text-[9px] font-semibold leading-none ${
                                sal.isOfficial
                                  ? 'bg-[#1B365D] text-white'
                                  : 'bg-[#EEF3F9] text-[#264B7F]'
                              }`}
                            >
                              {sal.shortBadge}
                            </span>
                            <span>平均年収</span>
                          </div>
                          <div className="mt-0.5 font-bold text-slate-900">
                            {sal.displayText}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-[10px] text-slate-400">難易度</div>
                          <div className="mt-0.5">
                            <span
                              className={`inline-block rounded-[2px] border px-1.5 py-0.5 text-[10px] leading-none ${diff.badge}`}
                            >
                              {c.difficultyRank}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-2 flex items-center justify-between border-t border-[#F0F4F9] pt-1.5 text-[10.5px] text-slate-600 font-num">
                        <span>
                          残業{' '}
                          <strong
                            className={
                              c.overtimeHours <= 20
                                ? 'text-[#0F6E6E]'
                                : 'text-slate-900'
                            }
                          >
                            {c.overtimeHours}h
                          </strong>
                        </span>
                        <span>
                          採用 <strong>{c.annualHiring}名</strong>
                        </span>
                        <span className="text-slate-400">
                          売上 {formatRevenue(c.revenue)}
                        </span>
                      </div>
                    </>
                  );
                })()}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
