import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type {
  DifficultyRank,
  FilterState,
  HousingAllowanceLevel,
  IndustryGroup,
  PlacementType,
  SierCategory,
  SierCompany,
  SierSubTag,
  WorkLocationArea,
} from '../types/company';
import {
  ALL_INDUSTRIES,
  countActiveFilters,
  DIFFICULTY_RANKS,
  getCompanyIndustry,
  getPlacementInfo,
  getSierSubTags,
  HOUSING_ALLOWANCE_LEVELS,
  isNttGroupCompany,
  isTokyoHighLikelihood,
  PLACEMENT_TYPES,
  WORK_LOCATION_AREAS,
} from '../utils/filterAndFormat';

const SIER_SUB_TAGS: Array<{ id: SierSubTag; label: string }> = [
  { id: '金融系', label: '金融系（銀行・証券等）' },
  { id: '保険系', label: '保険系（生保・損保）' },
];

const SIER_LINEAGES: SierCategory[] = [
  'メーカー系',
  'ユーザー系',
  '独立系',
  '外資・コンサル系',
];

interface FilterSidebarProps {
  filter: FilterState;
  allCompanies: SierCompany[];
  onChange: (next: FilterState) => void;
  onReset: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filter,
  allCompanies,
  onChange,
  onReset,
}) => {
  const [showMore, setShowMore] = useState(false);
  const activeCount = countActiveFilters(filter);
  const extraCount =
    filter.workLocations.length +
    filter.housingLevels.length +
    filter.placementTypes.length;

  const toggleItem = <T,>(list: T[], item: T): T[] =>
    list.includes(item) ? list.filter((i) => i !== item) : [...list, item];

  const industryCounts = ALL_INDUSTRIES.reduce(
    (acc, ind) => {
      acc[ind] = allCompanies.filter(
        (c) => getCompanyIndustry(c) === ind
      ).length;
      return acc;
    },
    {} as Record<IndustryGroup, number>
  );

  const lineageCounts = SIER_LINEAGES.reduce(
    (acc, cat) => {
      acc[cat] = allCompanies.filter((c) => c.category === cat).length;
      return acc;
    },
    {} as Record<SierCategory, number>
  );

  const nttCount = allCompanies.filter(isNttGroupCompany).length;
  const tokyoHighCount = allCompanies.filter(isTokyoHighLikelihood).length;
  const subTagCounts = SIER_SUB_TAGS.reduce(
    (acc, tag) => {
      acc[tag.id] = allCompanies.filter((c) =>
        getSierSubTags(c).includes(tag.id)
      ).length;
      return acc;
    },
    {} as Record<SierSubTag, number>
  );

  return (
    <aside className="space-y-5 text-slate-900">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#D8E1EC] pb-3">
        <span className="text-[11.5px] font-bold tracking-wider text-[#1B365D]">
          絞り込み条件
          {activeCount > 0 && (
            <span className="ml-1.5 rounded-[3px] bg-[#E3ECF7] px-1.5 py-0.5 text-[10.5px] text-[#1B365D] font-num">
              {activeCount}
            </span>
          )}
        </span>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="text-[11px] font-medium text-slate-500 underline-offset-2 transition hover:text-[#1B365D] hover:underline"
          >
            すべて解除
          </button>
        )}
      </div>

      {/* 1. 業界（大分類） */}
      <div className="space-y-1.5">
        <div className="text-[11px] font-semibold tracking-wide text-[#4A5E7A]">
          業界
        </div>
        <div className="space-y-0.5">
          {ALL_INDUSTRIES.map((ind) => {
            const checked = filter.industries.includes(ind);
            return (
              <label
                key={ind}
                className={`flex cursor-pointer items-center justify-between rounded px-2 py-1.5 text-xs transition-colors ${
                  checked
                    ? 'bg-[#E5EEF9] font-semibold text-[#1B365D]'
                    : 'text-slate-700 hover:bg-white/80'
                }`}
              >
                <span className="flex items-center gap-2 whitespace-nowrap">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      onChange({
                        ...filter,
                        industries: toggleItem(filter.industries, ind),
                      })
                    }
                    className="h-3.5 w-3.5 rounded-[2px] border-slate-300 accent-[#1B365D]"
                  />
                  <span>{ind}</span>
                </span>
                <span
                  className={`text-[11px] font-num ${
                    checked ? 'text-[#264B7F]' : 'text-slate-400'
                  }`}
                >
                  {industryCounts[ind]}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* 2. SIer系統・グループ（細分化） */}
      <div className="space-y-1.5 border-t border-[#DFE7F1] pt-4">
        <div className="text-[11px] font-semibold tracking-wide text-[#4A5E7A]">
          SIer系統・グループ
        </div>
        <div className="space-y-0.5">
          {SIER_LINEAGES.map((cat) => {
            const checked = filter.categories.includes(cat);
            return (
              <label
                key={cat}
                className={`flex cursor-pointer items-center justify-between rounded px-2 py-1.5 text-xs transition-colors ${
                  checked
                    ? 'bg-[#E5EEF9] font-semibold text-[#1B365D]'
                    : 'text-slate-700 hover:bg-white/80'
                }`}
              >
                <span className="flex items-center gap-2 whitespace-nowrap">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      onChange({
                        ...filter,
                        categories: toggleItem(filter.categories, cat),
                      })
                    }
                    className="h-3.5 w-3.5 rounded-[2px] border-slate-300 accent-[#1B365D]"
                  />
                  <span>{cat}</span>
                </span>
                <span
                  className={`text-[11px] font-num ${
                    checked ? 'text-[#264B7F]' : 'text-slate-400'
                  }`}
                >
                  {lineageCounts[cat]}
                </span>
              </label>
            );
          })}
          <label
            className={`flex cursor-pointer items-center justify-between rounded px-2 py-1.5 text-xs transition-colors ${
              filter.nttGroupOnly
                ? 'bg-[#E5EEF9] font-semibold text-[#1B365D]'
                : 'text-slate-700 hover:bg-white/80'
            }`}
          >
            <span className="flex items-center gap-2 whitespace-nowrap">
              <input
                type="checkbox"
                checked={filter.nttGroupOnly}
                onChange={() =>
                  onChange({ ...filter, nttGroupOnly: !filter.nttGroupOnly })
                }
                className="h-3.5 w-3.5 rounded-[2px] border-slate-300 accent-[#1B365D]"
              />
              <span>NTTグループ系のみ</span>
            </span>
            <span
              className={`text-[11px] font-num ${
                filter.nttGroupOnly ? 'text-[#264B7F]' : 'text-slate-400'
              }`}
            >
              {nttCount}
            </span>
          </label>
          {SIER_SUB_TAGS.map((tag) => {
            const checked = filter.sierSubTags.includes(tag.id);
            return (
              <label
                key={tag.id}
                className={`flex cursor-pointer items-center justify-between rounded px-2 py-1.5 text-xs transition-colors ${
                  checked
                    ? 'bg-[#E5EEF9] font-semibold text-[#1B365D]'
                    : 'text-slate-700 hover:bg-white/80'
                }`}
              >
                <span className="flex items-center gap-2 whitespace-nowrap">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      onChange({
                        ...filter,
                        sierSubTags: toggleItem(filter.sierSubTags, tag.id),
                      })
                    }
                    className="h-3.5 w-3.5 rounded-[2px] border-slate-300 accent-[#1B365D]"
                  />
                  <span>{tag.label}</span>
                </span>
                <span
                  className={`text-[11px] font-num ${
                    checked ? 'text-[#264B7F]' : 'text-slate-400'
                  }`}
                >
                  {subTagCounts[tag.id]}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* 2.5 東京勤務（理系職） */}
      <div className="space-y-1.5 border-t border-[#DFE7F1] pt-4">
        <div className="text-[11px] font-semibold tracking-wide text-[#4A5E7A]">
          勤務地傾向（理系職）
        </div>
        <label
          className={`flex cursor-pointer items-start justify-between gap-2 rounded border px-2.5 py-2 text-xs transition-colors ${
            filter.tokyoHighOnly
              ? 'border-[#0F6E6E]/40 bg-[#E7F2F2] font-semibold text-[#0F6E6E]'
              : 'border-[#D8E1EC] bg-white text-slate-700 hover:border-[#B4C5DA]'
          }`}
        >
          <span className="flex items-start gap-2">
            <input
              type="checkbox"
              checked={filter.tokyoHighOnly}
              onChange={() =>
                onChange({ ...filter, tokyoHighOnly: !filter.tokyoHighOnly })
              }
              className="mt-0.5 h-3.5 w-3.5 rounded-[2px] border-slate-300 accent-[#0F6E6E]"
            />
            <span className="leading-snug">
              東京・首都圏勤務の可能性が高い
              <span className="block text-[10px] font-normal text-slate-500">
                地方製作所・全国転勤中心を除外
              </span>
            </span>
          </span>
          <span
            className={`shrink-0 text-[11px] font-num ${
              filter.tokyoHighOnly ? 'text-[#0F6E6E]' : 'text-slate-400'
            }`}
          >
            {tokyoHighCount}
          </span>
        </label>
      </div>

      {/* 3. 平均年収 */}
      <div className="border-t border-[#DFE7F1] pt-4">
        <div className="mb-2 flex items-baseline justify-between">
          <span className="text-[11px] font-semibold tracking-wide text-[#4A5E7A]">
            平均年収（下限）
          </span>
          <span className="text-xs font-semibold text-[#1B365D] font-num">
            {filter.minSalary <= 400 ? '指定なし' : `${filter.minSalary}万円以上`}
          </span>
        </div>
        <input
          type="range"
          min={400}
          max={1200}
          step={50}
          value={filter.minSalary}
          onChange={(e) =>
            onChange({ ...filter, minSalary: Number(e.target.value) })
          }
          className="w-full cursor-pointer"
        />
        <div className="mt-1 flex justify-between text-[10px] text-slate-400 font-num">
          <span>400万</span>
          <span>800万</span>
          <span>1,200万</span>
        </div>
      </div>

      {/* 4. 月残業 */}
      <div className="border-t border-[#DFE7F1] pt-4">
        <div className="mb-2 flex items-baseline justify-between">
          <span className="text-[11px] font-semibold tracking-wide text-[#4A5E7A]">
            月平均残業（上限）
          </span>
          <span className="text-xs font-semibold text-[#1B365D] font-num">
            {filter.maxOvertime >= 35 ? '指定なし' : `${filter.maxOvertime}h以下`}
          </span>
        </div>
        <div className="grid grid-cols-4 overflow-hidden rounded border border-[#D4DFEC] divide-x divide-[#D4DFEC]">
          {[
            { val: 35, label: 'すべて' },
            { val: 25, label: '≤25h' },
            { val: 22, label: '≤22h' },
            { val: 20, label: '≤20h' },
          ].map((opt) => (
            <button
              key={opt.val}
              type="button"
              onClick={() => onChange({ ...filter, maxOvertime: opt.val })}
              className={`py-1.5 text-[11px] font-medium transition-colors font-num ${
                filter.maxOvertime === opt.val
                  ? 'bg-[#1B365D] font-semibold text-white'
                  : 'bg-white text-slate-600 hover:bg-[#EFF4FA] hover:text-[#1B365D]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* 5. 難易度 */}
      <div className="border-t border-[#DFE7F1] pt-4">
        <div className="mb-2 text-[11px] font-semibold tracking-wide text-[#4A5E7A]">
          選考難易度
        </div>
        <div className="grid grid-cols-5 overflow-hidden rounded border border-[#D4DFEC] divide-x divide-[#D4DFEC]">
          {DIFFICULTY_RANKS.map((rank: DifficultyRank) => {
            const active = filter.difficultyRanks.includes(rank);
            return (
              <button
                key={rank}
                type="button"
                onClick={() =>
                  onChange({
                    ...filter,
                    difficultyRanks: toggleItem(filter.difficultyRanks, rank),
                  })
                }
                className={`py-1.5 text-[11px] font-semibold transition-colors font-num ${
                  active
                    ? 'bg-[#1B365D] text-white'
                    : 'bg-white text-slate-700 hover:bg-[#EFF4FA] hover:text-[#1B365D]'
                }`}
              >
                {rank}
              </button>
            );
          })}
        </div>
      </div>

      {/* 6. 新卒採用人数 */}
      <div className="border-t border-[#DFE7F1] pt-4">
        <div className="mb-2 flex items-baseline justify-between">
          <span className="text-[11px] font-semibold tracking-wide text-[#4A5E7A]">
            新卒採用人数（下限）
          </span>
          <span className="text-xs font-semibold text-[#1B365D] font-num">
            {filter.minHiring <= 0 ? '指定なし' : `${filter.minHiring}名以上`}
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={500}
          step={10}
          value={filter.minHiring}
          onChange={(e) =>
            onChange({ ...filter, minHiring: Number(e.target.value) })
          }
          className="w-full cursor-pointer"
        />
        <div className="mt-2.5 grid grid-cols-3 gap-1.5">
          {[
            { val: 0, label: 'すべて' },
            { val: 30, label: '30名+' },
            { val: 50, label: '50名+' },
            { val: 100, label: '100名+' },
            { val: 200, label: '200名+' },
            { val: 300, label: '300名+' },
          ].map((opt) => (
            <button
              key={opt.val}
              type="button"
              onClick={() => onChange({ ...filter, minHiring: opt.val })}
              className={`rounded border py-1 text-[10.5px] font-medium transition-colors font-num ${
                filter.minHiring === opt.val
                  ? 'border-[#1B365D] bg-[#1B365D] font-semibold text-white'
                  : 'border-[#D4DFEC] bg-white text-slate-600 hover:border-[#B6C7DE] hover:bg-[#EFF4FA]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Collapsible: 勤務地・家賃補助 */}
      <div className="border-t border-[#DFE7F1] pt-4">
        <button
          type="button"
          onClick={() => setShowMore((v) => !v)}
          className="flex w-full items-center justify-between text-[11px] font-semibold tracking-wide text-slate-600 transition hover:text-[#162B4D]"
        >
          <span>
            勤務地・家賃補助
            {extraCount > 0 && (
              <span className="ml-1.5 rounded-[3px] bg-[#EEF2F7] px-1.5 py-0.5 text-[10px] text-[#162B4D] font-num">
                {extraCount}
              </span>
            )}
          </span>
          {showMore ? (
            <ChevronUp className="h-3.5 w-3.5 text-slate-400" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
          )}
        </button>

        {showMore && (
          <div className="mt-3 space-y-3.5">
            <div className="space-y-1">
              <div className="text-[10.5px] font-medium text-slate-400">
                配属・転勤タイプ
              </div>
              {PLACEMENT_TYPES.map((pt: PlacementType) => {
                const checked = filter.placementTypes.includes(pt);
                const count = allCompanies.filter(
                  (c) => getPlacementInfo(c).type === pt
                ).length;
                return (
                  <label
                    key={pt}
                    className={`flex cursor-pointer items-center justify-between gap-2 rounded px-1.5 py-1 text-xs transition-colors ${
                      checked
                        ? 'bg-[#EEF2F7] font-medium text-[#1B365D]'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          onChange({
                            ...filter,
                            placementTypes: toggleItem(
                              filter.placementTypes,
                              pt
                            ),
                          })
                        }
                        className="h-3.5 w-3.5 rounded-[2px] border-slate-300 accent-[#1B365D]"
                      />
                      <span>{pt}</span>
                    </span>
                    <span className="text-[10.5px] text-slate-400 font-num">
                      {count}
                    </span>
                  </label>
                );
              })}
            </div>

            <div className="space-y-1 border-t border-slate-100 pt-3">
              <div className="text-[10.5px] font-medium text-slate-400">
                勤務地エリア
              </div>
              {WORK_LOCATION_AREAS.map((area: WorkLocationArea) => {
                const checked = filter.workLocations.includes(area);
                return (
                  <label
                    key={area}
                    className={`flex cursor-pointer items-center gap-2 rounded px-1.5 py-1 text-xs transition-colors ${
                      checked
                        ? 'bg-[#EEF2F7] font-medium text-[#162B4D]'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        onChange({
                          ...filter,
                          workLocations: toggleItem(filter.workLocations, area),
                        })
                      }
                      className="h-3.5 w-3.5 rounded-[2px] border-slate-300 accent-[#162B4D]"
                    />
                    <span>{area}</span>
                  </label>
                );
              })}
            </div>

            <div className="space-y-1 border-t border-slate-100 pt-3">
              <div className="text-[10.5px] font-medium text-slate-400">
                家賃補助・独身寮
              </div>
              {HOUSING_ALLOWANCE_LEVELS.map((lv: HousingAllowanceLevel) => {
                const checked = filter.housingLevels.includes(lv);
                return (
                  <label
                    key={lv}
                    className={`flex cursor-pointer items-center gap-2 rounded px-1.5 py-1 text-xs transition-colors ${
                      checked
                        ? 'bg-[#EEF2F7] font-medium text-[#162B4D]'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        onChange({
                          ...filter,
                          housingLevels: toggleItem(filter.housingLevels, lv),
                        })
                      }
                      className="h-3.5 w-3.5 rounded-[2px] border-slate-300 accent-[#162B4D]"
                    />
                    <span>{lv}</span>
                  </label>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
