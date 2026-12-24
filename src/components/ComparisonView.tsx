import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  COMPARISON_PRESETS,
  SCORE_KEYS,
  SCORE_LABELS,
} from '../data/companies';
import type { SierCompany } from '../types/company';
import {
  calcEstimatedAvgSalary,
  DIFFICULTY_STYLES,
  formatEmployees,
  formatRevenue,
  getCompanyAvgAgeDisplay,
  getCompanyIndustry,
  getPrimarySalary,
  getSalaryAudit,
  getSalaryByAgeFull,
  getSalaryCredibility,
} from '../utils/filterAndFormat';
import { CompanyLogo } from './CompanyLogo';
import { COMPARE_COLORS, RadarChart } from './RadarChart';

interface ComparisonViewProps {
  allCompanies: SierCompany[];
  compareIds: string[];
  onSetCompareIds: (ids: string[]) => void;
  onRemoveCompare: (id: string) => void;
  onAddCompare: (id: string) => void;
  onOpenDetail: (company: SierCompany) => void;
}

export const ComparisonView: React.FC<ComparisonViewProps> = ({
  allCompanies,
  compareIds,
  onSetCompareIds,
  onRemoveCompare,
  onAddCompare,
  onOpenDetail,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredCompanyId, setHoveredCompanyId] = useState<string | null>(null);

  const selectedCompanies = compareIds
    .map((id) => allCompanies.find((c) => c.id === id))
    .filter((c): c is SierCompany => Boolean(c));

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return allCompanies
      .filter(
        (c) =>
          !compareIds.includes(c.id) &&
          [c.name, c.shortName, c.englishName, c.parentGroup, c.category, getCompanyIndustry(c)]
            .join(' ')
            .toLowerCase()
            .includes(q)
      )
      .slice(0, 8);
  }, [allCompanies, compareIds, searchQuery]);

  const availableToAdd = allCompanies.filter((c) => !compareIds.includes(c.id));

  const maxPrimarySalary = selectedCompanies.length
    ? Math.max(...selectedCompanies.map((c) => getPrimarySalary(c).value))
    : 0;
  const maxEstimatedAvg = selectedCompanies.length
    ? Math.max(
        ...selectedCompanies.map(
          (c) => calcEstimatedAvgSalary(c).estimatedSalary
        )
      )
    : 0;
  const minOvertime = selectedCompanies.length
    ? Math.min(...selectedCompanies.map((c) => c.overtimeHours))
    : 999;
  const maxPaidLeave = selectedCompanies.length
    ? Math.max(...selectedCompanies.map((c) => c.paidLeaveRate))
    : 0;
  const maxHiring = selectedCompanies.length
    ? Math.max(...selectedCompanies.map((c) => c.annualHiring))
    : 0;

  const handleQuickAdd = (id: string) => {
    if (!id) return;
    onAddCompare(id);
    setSearchQuery('');
  };

  return (
    <div className="space-y-5">
      {/* Self-contained Comparison Builder Surface */}
      <div className="space-y-3.5 rounded-md border border-[#D8E1EC] bg-white px-5 py-4">
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2.5">
            {compareIds.length < 4 && (
              <>
                <div className="relative w-64">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="企業名を検索して追加（最大4社）"
                    className="h-9 w-full rounded border border-[#D8E1EC] bg-[#F5F8FC] pl-9 pr-8 text-xs text-slate-900 placeholder:text-slate-400 transition focus:border-[#1B365D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B365D]/10"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-800"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}

                  {searchResults.length > 0 && (
                    <div className="absolute left-0 right-0 top-10 z-30 max-h-64 overflow-y-auto rounded border border-slate-200 bg-white shadow-md">
                      {searchResults.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => handleQuickAdd(c.id)}
                          className="flex w-full items-center justify-between border-b border-slate-100 px-3 py-2 text-left text-xs transition hover:bg-[#F3F6FA] last:border-b-0"
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            <CompanyLogo company={c} size="xs" />
                            <span className="truncate font-medium text-slate-900">
                              {c.name}
                            </span>
                          </span>
                          <span className="ml-2 shrink-0 text-[10.5px] text-slate-400">
                            {getCompanyIndustry(c)}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <select
                  value=""
                  onChange={(e) => handleQuickAdd(e.target.value)}
                  className="h-9 max-w-[240px] cursor-pointer rounded border border-slate-200 bg-white px-2.5 text-xs text-slate-700 transition hover:border-slate-300 focus:border-[#162B4D] focus:outline-none focus:ring-2 focus:ring-[#162B4D]/10"
                >
                  <option value="">一覧から選ぶ（{availableToAdd.length}社）...</option>
                  {availableToAdd.map((c) => (
                    <option key={c.id} value={c.id}>
                      [{getCompanyIndustry(c)}] {c.name}
                    </option>
                  ))}
                </select>
              </>
            )}

            {selectedCompanies.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {selectedCompanies.map((c) => (
                  <span
                    key={c.id}
                    className="inline-flex items-center gap-1.5 rounded border border-[#D4DFEE] bg-[#EEF2F7] px-2 py-1 text-xs font-medium text-[#162B4D]"
                  >
                    <CompanyLogo company={c} size="xs" />
                    <span>{c.shortName}</span>
                    <button
                      type="button"
                      onClick={() => onRemoveCompare(c.id)}
                      className="rounded p-0.5 text-slate-500 transition hover:bg-white/70 hover:text-slate-900"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
                <button
                  type="button"
                  onClick={() => onSetCompareIds([])}
                  className="ml-1 text-xs font-medium text-slate-500 underline-offset-2 transition hover:text-[#162B4D] hover:underline"
                >
                  クリア
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3">
          <span className="mr-1 text-[11px] font-semibold tracking-wide text-slate-400">
            おすすめ比較
          </span>
          {COMPARISON_PRESETS.map((preset) => {
            const isActive =
              preset.companyIds.length === compareIds.length &&
              preset.companyIds.every((id) => compareIds.includes(id));
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onSetCompareIds(preset.companyIds)}
                className={`rounded border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  isActive
                    ? 'border-[#162B4D] bg-[#162B4D] font-semibold text-white'
                    : 'border-slate-200 bg-[#F8FAFC] text-slate-600 hover:border-[#162B4D]/40 hover:bg-white hover:text-[#162B4D]'
                }`}
              >
                {preset.title}
              </button>
            );
          })}
        </div>
      </div>

      {selectedCompanies.length === 0 ? (
        <div className="rounded-md border border-slate-200/90 bg-white py-16 text-center">
          <p className="text-sm font-semibold text-[#162B4D]">
            比較したい企業を選択してください（最大4社）
          </p>
          <p className="mt-1.5 text-xs text-slate-500">
            上の検索欄・プルダウンから自由に選ぶか、おすすめ比較を押すと横並び比較表とレーダーチャートが表示されます。
          </p>
        </div>
      ) : (
        <>
          {/* Radar + Score Matrix */}
          <div className="grid grid-cols-1 gap-8 rounded-md border border-[#D8E1EC] bg-white p-5 lg:grid-cols-12">
            <div className="flex flex-col items-center justify-center lg:col-span-5 lg:border-r lg:border-slate-100 lg:pr-6">
              <div className="mb-2 w-full text-xs font-bold tracking-wide text-[#162B4D]">
                6軸評価バランス
              </div>
              <RadarChart
                companies={selectedCompanies}
                size={270}
                highlightId={hoveredCompanyId}
              />
            </div>

            <div className="lg:col-span-7">
              <div className="mb-3.5 flex items-baseline justify-between">
                <h3 className="text-xs font-bold tracking-wide text-[#162B4D]">
                  項目別スコア内訳（5.0満点）
                </h3>
                <span className="text-[11px] text-slate-400">
                  行にカーソルを合わせるとチャートを強調
                </span>
              </div>

              <div className="space-y-3">
                {SCORE_KEYS.map((key) => {
                  const maxVal = Math.max(
                    ...selectedCompanies.map((c) => c.scores[key])
                  );
                  return (
                    <div
                      key={key}
                      className="grid grid-cols-12 items-start gap-2 border-b border-slate-100 pb-2.5 last:border-b-0"
                    >
                      <div className="col-span-3 pt-0.5 text-xs font-medium text-slate-600">
                        {SCORE_LABELS[key]}
                      </div>
                      <div className="col-span-9 space-y-1.5">
                        {selectedCompanies.map((c, idx) => {
                          const color =
                            COMPARE_COLORS[idx % COMPARE_COLORS.length];
                          const val = c.scores[key];
                          const isTop =
                            val === maxVal && selectedCompanies.length > 1;
                          return (
                            <div
                              key={c.id}
                              onMouseEnter={() => setHoveredCompanyId(c.id)}
                              onMouseLeave={() => setHoveredCompanyId(null)}
                              className="flex cursor-default items-center gap-2.5 rounded px-1 py-0.5 transition hover:bg-slate-50"
                            >
                              <span className="w-24 truncate text-[11px] text-slate-600">
                                {c.shortName}
                              </span>
                              <div className="h-1.5 flex-1 overflow-hidden rounded-[2px] bg-slate-100">
                                <div
                                  className="h-full transition-all duration-200"
                                  style={{
                                    width: `${(val / 5) * 100}%`,
                                    backgroundColor: color.stroke,
                                  }}
                                />
                              </div>
                              <span
                                className={`w-7 text-right text-[11px] font-num ${
                                  isTop
                                    ? 'font-bold text-[#162B4D]'
                                    : 'text-slate-500'
                                }`}
                              >
                                {val.toFixed(1)}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Full Hairline Comparison Matrix */}
          <div className="overflow-x-auto rounded-md border border-[#D8E1EC] bg-white">
            <table className="w-full min-w-[780px] table-fixed border-collapse text-left">
              <thead>
                <tr className="border-b border-[#D4DFEC] bg-[#EEF3F9]">
                  <th className="w-44 whitespace-nowrap px-4 py-3.5 text-[11px] font-semibold tracking-wide text-[#4A5E7A]">
                    比較項目
                  </th>
                  {selectedCompanies.map((c, idx) => {
                    const color = COMPARE_COLORS[idx % COMPARE_COLORS.length];
                    return (
                      <th
                        key={c.id}
                        className="border-l border-slate-200/80 px-4 py-3.5 align-top"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex min-w-0 items-start gap-2.5">
                            <CompanyLogo company={c} size="sm" />
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span
                                  className={`h-2 w-2 shrink-0 rounded-[2px] ${color.badge}`}
                                />
                                <span className="text-[10.5px] font-medium text-slate-500">
                                  {c.category}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => onOpenDetail(c)}
                                className="mt-1 block text-left text-[13.5px] font-bold text-slate-950 transition hover:text-[#162B4D] hover:underline underline-offset-2"
                              >
                                {c.name}
                              </button>
                              <div className="mt-0.5 text-[10.5px] font-normal text-slate-400">
                                {c.parentGroup}
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveCompare(c.id)}
                            className="rounded p-1 text-slate-400 transition hover:bg-slate-200/70 hover:text-slate-900"
                            aria-label={`${c.name}を比較から外す`}
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200/80 text-xs">
                {/* Section: 年収・信憑性 */}
                <tr className="bg-[#EEF3F9]/80">
                  <td
                    colSpan={selectedCompanies.length + 1}
                    className="px-4 py-2 text-[11px] font-bold tracking-wider text-[#1B365D]"
                  >
                    年収・信憑性（公式公表優先 ／ 非上場はOpenMoney企業平均年齢換算）
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-slate-600">
                    平均年収（メイン）
                  </td>
                  {selectedCompanies.map((c) => {
                    const primary = getPrimarySalary(c);
                    const cred = getSalaryCredibility(c);
                    const best =
                      primary.value === maxPrimarySalary &&
                      selectedCompanies.length > 1;
                    return (
                      <td
                        key={c.id}
                        className={`border-l border-slate-100 px-4 py-3.5 font-num ${
                          best ? 'bg-[#F8FAFD]' : ''
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`rounded-[3px] px-1.5 py-0.5 text-[9.5px] font-semibold leading-none ${
                              primary.isOfficial
                                ? 'bg-[#162B4D] text-white'
                                : 'border border-[#D5E0EE] bg-[#EEF2F7] text-[#23457A]'
                            }`}
                          >
                            {primary.shortBadge}
                          </span>
                          <span
                            className={`text-[15px] font-bold whitespace-nowrap ${
                              best ? 'text-[#162B4D]' : 'text-slate-900'
                            }`}
                          >
                            {primary.displayText}
                          </span>
                        </div>
                        <div className="mt-1 text-[11px] text-slate-500">
                          {getCompanyAvgAgeDisplay(c)} ／ 信頼度：{cred.rank}
                          {cred.sampleCount !== null
                            ? `（確認済 ${cred.sampleCount}件）`
                            : ''}
                        </div>
                      </td>
                    );
                  })}
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-medium text-slate-600">
                    推定根拠 / 参考レンジ
                  </td>
                  {selectedCompanies.map((c) => {
                    const est = calcEstimatedAvgSalary(c);
                    const audit = getSalaryAudit(c);
                    const best =
                      est.estimatedSalary === maxEstimatedAvg &&
                      selectedCompanies.length > 1;
                    return (
                      <td
                        key={c.id}
                        className="border-l border-slate-100 px-4 py-2.5 font-num text-slate-700"
                      >
                        {audit ? (
                          <>
                            <div>
                              <strong className={best ? 'text-[#162B4D]' : 'text-slate-900'}>
                                {audit.status === 'official'
                                  ? `公式 ${audit.primarySalary}万円`
                                  : `${audit.minSalary}〜${audit.maxSalary}万円（代表${audit.primarySalary}万）`}
                              </strong>
                            </div>
                            <div className="text-[10.5px] text-slate-400">
                              {audit.estimationMethodShort}
                            </div>
                          </>
                        ) : (
                          <>
                            <div>
                              {c.reviewEstSalary}万 ({c.reviewAvgAge.toFixed(1)}歳) →{' '}
                              <strong className={best ? 'text-[#162B4D]' : 'text-slate-900'}>
                                {est.minSalary}〜{est.maxSalary}万
                              </strong>
                            </div>
                            <div className="text-[10.5px] text-slate-400">
                              {est.curve.shortLabel}（×{est.multiplier.toFixed(2)} ／ 参考幅±
                              {est.halfWidth}万）
                            </div>
                          </>
                        )}
                      </td>
                    );
                  })}
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-medium text-slate-600">
                    年齢別目安（30 / 35 / 40歳）
                  </td>
                  {selectedCompanies.map((c) => {
                    const ages = getSalaryByAgeFull(c);
                    return (
                      <td
                        key={c.id}
                        className="border-l border-slate-100 px-4 py-2.5 font-num text-slate-700"
                      >
                        {ages.age30 !== null ? `${ages.age30}` : '未確認'} /{' '}
                        <strong className="text-[#162B4D]">
                          {ages.age35 !== null ? `${ages.age35}` : '未確認'}
                        </strong>{' '}
                        / {ages.age40 !== null ? `${ages.age40}` : '未確認'}
                        {ages.age30 !== null || ages.age35 !== null || ages.age40 !== null
                          ? '万円'
                          : ''}
                      </td>
                    );
                  })}
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-medium text-slate-600">
                    大卒初任給 / 売上・社員数
                  </td>
                  {selectedCompanies.map((c) => (
                    <td
                      key={c.id}
                      className="border-l border-slate-100 px-4 py-2.5 font-num text-slate-700"
                    >
                      <div>初任給 {c.newGradSalary.toFixed(1)}万円/月</div>
                      <div className="text-[11px] text-slate-400">
                        {formatRevenue(c.revenue)} ／ 約{formatEmployees(c.employees)}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Section: 労働環境・選考・採用・福利厚生 */}
                <tr className="bg-[#EEF3F9]/80">
                  <td
                    colSpan={selectedCompanies.length + 1}
                    className="px-4 py-2 text-[11px] font-bold tracking-wider text-[#1B365D]"
                  >
                    残業・難易度・採用人数・勤務地・家賃補助
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-600">
                    月平均残業 / 有給取得率
                  </td>
                  {selectedCompanies.map((c) => {
                    const bestOt =
                      c.overtimeHours === minOvertime &&
                      selectedCompanies.length > 1;
                    const bestPl =
                      c.paidLeaveRate === maxPaidLeave &&
                      selectedCompanies.length > 1;
                    return (
                      <td
                        key={c.id}
                        className="border-l border-slate-100 px-4 py-3 font-num"
                      >
                        <span
                          className={
                            bestOt || c.overtimeHours <= 20
                              ? 'font-bold text-[#0F6E6E]'
                              : 'font-semibold text-slate-900'
                          }
                        >
                          {c.overtimeHours}時間/月
                        </span>
                        <span className="mx-1.5 text-slate-300">/</span>
                        <span
                          className={
                            bestPl
                              ? 'font-bold text-[#162B4D]'
                              : 'text-slate-700'
                          }
                        >
                          有給 {c.paidLeaveRate}%
                        </span>
                        <div className="mt-0.5 text-[11px] text-slate-500">
                          {c.remoteWorkLevel}
                        </div>
                      </td>
                    );
                  })}
                </tr>
                <tr>
                  <td className="px-4 py-3 align-top font-semibold text-slate-600">
                    選考難易度
                  </td>
                  {selectedCompanies.map((c) => {
                    const ds = DIFFICULTY_STYLES[c.difficultyRank];
                    return (
                      <td
                        key={c.id}
                        className="border-l border-slate-100 px-4 py-3 align-top"
                      >
                        <div className="flex items-center gap-1.5 font-num">
                          <span
                            className={`inline-block rounded-[3px] border px-1.5 py-0.5 text-xs leading-tight ${ds.badge}`}
                          >
                            {c.difficultyRank}
                          </span>
                          <span className="text-[11px] text-slate-500">
                            （{ds.shortDesc}）
                          </span>
                        </div>
                        <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">
                          {c.difficultyNote}
                        </p>
                      </td>
                    );
                  })}
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-semibold text-slate-600">
                    年間新卒採用人数
                  </td>
                  {selectedCompanies.map((c) => {
                    const best =
                      c.annualHiring === maxHiring &&
                      selectedCompanies.length > 1;
                    return (
                      <td
                        key={c.id}
                        className="border-l border-slate-100 px-4 py-2.5 font-num"
                      >
                        <span
                          className={
                            best
                              ? 'font-bold text-[#162B4D]'
                              : 'font-semibold text-slate-900'
                          }
                        >
                          約{c.annualHiring.toLocaleString()}名 / 年
                        </span>
                      </td>
                    );
                  })}
                </tr>
                <tr>
                  <td className="px-4 py-2.5 align-top font-medium text-slate-600">
                    主な勤務地
                  </td>
                  {selectedCompanies.map((c) => (
                    <td
                      key={c.id}
                      className="border-l border-slate-100 px-4 py-2.5 align-top text-[11.5px] leading-relaxed text-slate-700"
                    >
                      {c.workLocationDetail}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-4 py-2.5 align-top font-medium text-slate-600">
                    家賃補助・独身寮
                  </td>
                  {selectedCompanies.map((c) => (
                    <td
                      key={c.id}
                      className="border-l border-slate-100 px-4 py-2.5 align-top"
                    >
                      <div className="font-semibold text-[#162B4D]">
                        {c.housingAllowanceLevel}
                      </div>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500">
                        {c.housingAllowanceDetail}
                      </p>
                    </td>
                  ))}
                </tr>

                {/* Section: 定性特徴 */}
                <tr className="bg-[#EEF3F9]/80">
                  <td
                    colSpan={selectedCompanies.length + 1}
                    className="px-4 py-2 text-[11px] font-bold tracking-wider text-[#1B365D]"
                  >
                    強み・注意点
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 align-top font-medium text-slate-600">
                    主な強み
                  </td>
                  {selectedCompanies.map((c) => (
                    <td
                      key={c.id}
                      className="border-l border-slate-100 px-4 py-3 align-top"
                    >
                      <ul className="space-y-1.5 text-[11.5px] leading-relaxed text-slate-700">
                        {c.strengths.map((s) => (
                          <li key={s}>・{s}</li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-4 py-3 align-top font-medium text-slate-600">
                    知っておきたい観点
                  </td>
                  {selectedCompanies.map((c) => (
                    <td
                      key={c.id}
                      className="border-l border-slate-100 px-4 py-3 align-top"
                    >
                      <ul className="space-y-1.5 text-[11.5px] leading-relaxed text-slate-600">
                        {c.cautions.map((item) => (
                          <li key={item}>・{item}</li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};
