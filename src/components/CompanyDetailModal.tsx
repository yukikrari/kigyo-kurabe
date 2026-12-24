import React, { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { SCORE_KEYS, SCORE_LABELS } from '../data/companies';
import type { SierCompany } from '../types/company';
import {
  calcEstimatedAvgSalary,
  DIFFICULTY_STYLES,
  formatEmployees,
  formatRevenue,
  getAgeBiasInsight,
  getCompanyAvgAgeDisplay,
  getCompanyIndustry,
  getOfficialSourceLabel,
  getPlacementInfo,
  getPrimarySalary,
  getSalaryAudit,
  getSalaryByAgeFull,
  getSalaryCredibility,
  getSierSubTags,
  PLACEMENT_TYPE_STYLES,
} from '../utils/filterAndFormat';
import { CompanyLogo } from './CompanyLogo';
import { RadarChart } from './RadarChart';

interface CompanyDetailModalProps {
  company: SierCompany | null;
  allCompanies: SierCompany[];
  isSelectedForCompare: boolean;
  compareFull: boolean;
  onClose: () => void;
  onToggleCompare: (id: string) => void;
  onCompareWithPeers: (companyIds: string[]) => void;
}

export const CompanyDetailModal: React.FC<CompanyDetailModalProps> = ({
  company,
  allCompanies,
  isSelectedForCompare,
  compareFull,
  onClose,
  onToggleCompare,
  onCompareWithPeers,
}) => {
  useEffect(() => {
    if (!company) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [company, onClose]);

  if (!company) return null;

  const disableCompare = !isSelectedForCompare && compareFull;
  const primarySalary = getPrimarySalary(company);
  const estSalary = calcEstimatedAvgSalary(company);
  const credibility = getSalaryCredibility(company);
  const ageInsight = getAgeBiasInsight(company);
  const salaryAudit = getSalaryAudit(company);
  const salaryByAgeFull = getSalaryByAgeFull(company);
  const diffStyle = DIFFICULTY_STYLES[company.difficultyRank];
  const industry = getCompanyIndustry(company);
  const placement = getPlacementInfo(company);
  const placementStyle = PLACEMENT_TYPE_STYLES[placement.type];
  const subTags = getSierSubTags(company);
  const isLowOvertime = company.overtimeHours <= 20;

  const peers = allCompanies
    .filter((c) => c.id !== company.id && c.category === company.category)
    .sort(
      (a, b) =>
        Math.abs(getPrimarySalary(a).value - primarySalary.value) -
        Math.abs(getPrimarySalary(b).value - primarySalary.value)
    )
    .slice(0, 3);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/35 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="animate-drawer-in flex h-full w-full max-w-[660px] flex-col border-l border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Navy Accent Strip + Header */}
        <div className="border-t-[3px] border-[#1B365D] border-b border-[#D8E1EC] bg-white px-6 py-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex min-w-0 items-start gap-3.5">
              <CompanyLogo company={company} size="lg" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
                  <span className="font-semibold text-[#162B4D]">
                    {industry === 'SIer'
                      ? `SIer・${company.category}${subTags.length > 0 ? `（${subTags.join('・')}）` : ''}`
                      : industry}
                  </span>
                  <span className="text-slate-300">/</span>
                  <span>{company.parentGroup}</span>
                  <span className="text-slate-300">/</span>
                  <span>{company.ticker}</span>
                </div>
                <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-950">
                  {company.name}
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-900"
              aria-label="閉じる"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Editorial Body */}
        <div className="flex-1 overflow-y-auto px-6">
          {/* Core 4 Metrics Row */}
          <div className="grid grid-cols-2 divide-y divide-[#DCE5F0] border-b border-[#D8E1EC] bg-[#EEF3F9] -mx-6 px-6 py-4 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            <div className="pb-3 sm:pb-0 sm:pr-4">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                <span
                  className={`rounded-[3px] px-1.5 py-0.5 text-[9.5px] font-semibold leading-none ${
                    primarySalary.isOfficial
                      ? 'bg-[#162B4D] text-white'
                      : 'border border-[#D5E0EE] bg-[#EEF2F7] text-[#23457A]'
                  }`}
                >
                  {primarySalary.shortBadge}
                </span>
                <span>平均年収</span>
              </div>
              <div className="mt-1.5 whitespace-nowrap text-lg font-bold text-[#162B4D] font-num">
                {primarySalary.compactRangeText}
                <span className="ml-0.5 text-xs font-normal text-slate-500">
                  万円
                </span>
              </div>
              <div className="mt-0.5 text-[10.5px] text-slate-400 font-num">
                {getCompanyAvgAgeDisplay(company)}
              </div>
            </div>

            <div className="pb-3 pl-0 sm:pb-0 sm:px-4">
              <div className="text-[11px] text-slate-500">月平均残業</div>
              <div
                className={`mt-1.5 text-xl font-bold font-num ${
                  isLowOvertime ? 'text-[#0F6E6E]' : 'text-slate-900'
                }`}
              >
                {company.overtimeHours}
                <span className="ml-0.5 text-xs font-normal text-slate-500">
                  h
                </span>
              </div>
              <div className="mt-0.5 text-[10.5px] text-slate-400 font-num">
                有給取得 {company.paidLeaveRate}%
              </div>
            </div>

            <div className="pt-3 sm:pt-0 sm:px-4">
              <div className="text-[11px] text-slate-500">選考難易度</div>
              <div className="mt-1.5 flex items-center gap-2 font-num">
                <span
                  className={`inline-block rounded-[3px] border px-2 py-0.5 text-sm leading-tight ${diffStyle.badge}`}
                >
                  {company.difficultyRank}
                </span>
              </div>
              <div className="mt-1 text-[10.5px] text-slate-400">
                {diffStyle.shortDesc}
              </div>
            </div>

            <div className="pt-3 sm:pt-0 sm:pl-4">
              <div className="text-[11px] text-slate-500">年間新卒採用</div>
              <div className="mt-1.5 text-xl font-bold text-slate-900 font-num">
                {company.annualHiring.toLocaleString()}
                <span className="ml-0.5 text-xs font-normal text-slate-500">
                  名
                </span>
              </div>
              <div className="mt-0.5 text-[10.5px] text-slate-400">
                {company.remoteWorkLevel}
              </div>
            </div>
          </div>

          {/* Summary */}
          <section className="border-b border-slate-200 py-5">
            <p className="text-[12.5px] leading-[1.75] text-slate-700">
              {company.summary}
            </p>
          </section>

          {/* Salary Analysis & Credibility */}
          <section className="border-b border-slate-200 py-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-bold tracking-wide text-[#162B4D]">
                年収データ・信憑性（{salaryAudit ? '個別精査済' : '公式公表優先 ／ 参考推定'}）
              </h3>
              <span
                className={`rounded-[3px] border px-2 py-0.5 text-[10.5px] font-semibold ${credibility.badgeClass}`}
              >
                信頼度：{credibility.rank}
              </span>
            </div>

            {salaryAudit?.corporateNote && (
              <div className="mt-3 rounded-[3px] border border-[#EAD5BC] bg-[#FDF7F0] px-3 py-2 text-[11px] leading-relaxed text-[#7A4815]">
                <strong className="font-semibold">法人・再編注記：</strong>
                {salaryAudit.corporateNote}
              </div>
            )}

            <dl className="mt-3.5 divide-y divide-slate-100 border-y border-slate-200 text-xs">
              <div className="flex items-baseline justify-between gap-3 py-2.5">
                <dt className="shrink-0 text-slate-500">データ区分・手法</dt>
                <dd className="text-right font-medium text-slate-900">
                  {getOfficialSourceLabel(company)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 py-2.5">
                <dt className="shrink-0 text-slate-500">全社員平均年齢</dt>
                <dd className="text-right font-medium text-slate-900 font-num">
                  {salaryAudit
                    ? salaryAudit.companyAvgAgeNote
                    : `${company.avgAge.toFixed(1)}歳`}
                </dd>
              </div>
              {salaryAudit ? (
                <>
                  <div className="flex items-baseline justify-between gap-3 py-2.5">
                    <dt className="shrink-0 text-slate-500">口コミ各媒体の実測</dt>
                    <dd className="max-w-[70%] text-right text-[11.5px] leading-relaxed text-slate-800 font-num">
                      {salaryAudit.reviewSummary}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 py-2.5">
                    <dt className="shrink-0 text-slate-500">
                      {salaryAudit.status === 'official'
                        ? '公式平均年収'
                        : '推定レンジ（代表値）'}
                    </dt>
                    <dd className="text-right font-num text-slate-800">
                      <strong className="text-[#162B4D]">
                        {primarySalary.displayText}
                      </strong>
                      {salaryAudit.status === 'estimated' && (
                        <span className="ml-1.5 text-[11px] text-slate-500">
                          （代表値 {salaryAudit.primarySalary}万円）
                        </span>
                      )}
                      <div className="mt-0.5 text-[10.5px] text-slate-400">
                        対象時期：{salaryAudit.dataYear} ／ 調査日：{salaryAudit.auditedAt}
                      </div>
                    </dd>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-baseline justify-between gap-3 py-2.5">
                    <dt className="shrink-0 text-slate-500">適用賃金カーブ</dt>
                    <dd className="text-right font-medium text-slate-900">
                      {estSalary.curve.label}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 py-2.5">
                    <dt className="shrink-0 text-slate-500">口コミ基準 → 参考レンジ</dt>
                    <dd className="text-right font-num text-slate-800">
                      {estSalary.reviewSalary}万 ({estSalary.reviewAvgAge.toFixed(1)}歳) ×{' '}
                      {estSalary.multiplier.toFixed(2)} ＝{' '}
                      <strong className="text-[#162B4D]">
                        {estSalary.minSalary}〜{estSalary.maxSalary}万円
                      </strong>
                      <div className="mt-0.5 text-[10.5px] text-slate-400">
                        中央目安 {estSalary.estimatedSalary}万円 ／ 参考レンジ幅 ±
                        {estSalary.halfWidth}万円
                      </div>
                    </dd>
                  </div>
                </>
              )}
              <div className="py-2.5">
                <dt className="text-slate-500">
                  年齢別年収目安（25 / 30 / 35 / 40 / 45 / 50歳）
                </dt>
                <dd className="mt-2">
                  <div className="grid grid-cols-3 gap-1.5 font-num sm:grid-cols-6">
                    {(
                      [
                        ['25歳', salaryByAgeFull.age25],
                        ['30歳', salaryByAgeFull.age30],
                        ['35歳', salaryByAgeFull.age35],
                        ['40歳', salaryByAgeFull.age40],
                        ['45歳', salaryByAgeFull.age45],
                        ['50歳', salaryByAgeFull.age50],
                      ] as Array<[string, number | null]>
                    ).map(([label, val]) => (
                      <div
                        key={label}
                        className="rounded-[3px] border border-[#DCE5F0] bg-[#F7FAFD] px-2 py-1.5 text-center"
                      >
                        <div className="text-[10px] text-slate-400">{label}</div>
                        <div
                          className={`mt-0.5 text-[12px] font-semibold ${
                            val !== null ? 'text-[#162B4D]' : 'text-slate-400 font-normal text-[10.5px]'
                          }`}
                        >
                          {val !== null ? `${val}万` : '未確認'}
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="mt-1.5 text-[10.5px] leading-relaxed text-slate-500">
                    {salaryByAgeFull.basisNote}
                  </p>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 py-2.5">
                <dt className="shrink-0 text-slate-500">大卒初任給（月額目安）</dt>
                <dd className="font-num font-semibold text-slate-900">
                  {company.newGradSalary.toFixed(1)}万円
                </dd>
              </div>
            </dl>

            <div className="mt-3.5 space-y-2 rounded border border-[#D8E1EC] bg-[#F4F7FB] px-3.5 py-3">
              {salaryAudit && (
                <p className="text-[11.5px] leading-relaxed text-slate-800">
                  <strong className="font-semibold text-[#162B4D]">算出根拠：</strong>
                  {salaryAudit.estimationMethodDetail}
                </p>
              )}
              <p className="text-[11.5px] leading-relaxed text-slate-700">
                {credibility.detail}
              </p>
              {!salaryAudit && (
                <p className="text-[11px] leading-relaxed text-slate-500">
                  {ageInsight.detail}
                </p>
              )}
              {salaryAudit && salaryAudit.sources.length > 0 && (
                <div className="border-t border-[#DCE5F0] pt-2 text-[10.5px] text-slate-600">
                  <div className="font-semibold text-[#162B4D]">主な参照出典</div>
                  <ul className="mt-1 space-y-0.5">
                    {salaryAudit.sources.map((src) => (
                      <li key={src.label}>
                        {src.url ? (
                          <a
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#23457A] underline-offset-2 hover:underline"
                          >
                            {src.label}
                          </a>
                        ) : (
                          <span>{src.label}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {salaryAudit && salaryAudit.unconfirmedItems.length > 0 && (
                <div className="border-t border-[#DCE5F0] pt-2 text-[10.5px] text-slate-500">
                  <span className="font-semibold text-slate-600">未確認事項：</span>
                  {salaryAudit.unconfirmedItems.join(' ／ ')}
                </div>
              )}
            </div>
          </section>

          {/* Work Conditions, Locations, Housing, Selection */}
          <section className="border-b border-slate-200 py-5">
            <h3 className="text-xs font-bold tracking-wide text-[#162B4D]">
              基本情報・勤務地・家賃補助・選考傾向
            </h3>
            <dl className="mt-3 divide-y divide-slate-100 border-y border-slate-200 text-xs">
              <div className="grid grid-cols-12 gap-2 py-2.5">
                <dt className="col-span-4 text-slate-500">選考のポイント</dt>
                <dd className="col-span-8 leading-relaxed text-slate-800">
                  {company.difficultyNote}
                </dd>
              </div>
              <div className="grid grid-cols-12 gap-2 py-2.5">
                <dt className="col-span-4 text-slate-500">主な勤務地・実配属</dt>
                <dd className="col-span-8 leading-relaxed text-slate-800">
                  <div className="mb-1 flex flex-wrap items-center gap-1.5">
                    <span
                      className={`rounded-[2px] border px-1.5 py-0.5 text-[10px] font-semibold leading-none ${placementStyle.badge}`}
                    >
                      {placement.type}
                    </span>
                    <span className="text-[11px] font-medium text-slate-600">
                      理系職の東京勤務見込み：
                      <strong
                        className={
                          placement.tokyoLikelihood === 'high'
                            ? 'text-[#0F6E6E]'
                            : placement.tokyoLikelihood === 'medium'
                            ? 'text-[#264B7F]'
                            : 'text-[#8F5318]'
                        }
                      >
                        {placement.tokyoLikelihood === 'high'
                          ? '高め'
                          : placement.tokyoLikelihood === 'medium'
                          ? '中程度（他拠点あり）'
                          : '低め（地方・他地域中心）'}
                      </strong>
                    </span>
                  </div>
                  <div>{company.workLocationDetail}</div>
                  {placement.note && (
                    <div className="mt-1 rounded-[3px] border border-[#EAD5BC] bg-[#FDF7F0] px-2.5 py-1.5 text-[11px] leading-relaxed text-[#7A4815]">
                      {placement.note}
                    </div>
                  )}
                </dd>
              </div>
              <div className="grid grid-cols-12 gap-2 py-2.5">
                <dt className="col-span-4 text-slate-500">家賃補助・独身寮</dt>
                <dd className="col-span-8 leading-relaxed text-slate-800">
                  <span className="font-semibold text-[#162B4D]">
                    {company.housingAllowanceLevel}
                  </span>
                  <div className="mt-0.5 text-[11.5px] text-slate-600">
                    {company.housingAllowanceDetail}
                  </div>
                </dd>
              </div>
              <div className="grid grid-cols-12 gap-2 py-2.5">
                <dt className="col-span-4 text-slate-500">企業規模・本社</dt>
                <dd className="col-span-8 font-num text-slate-800">
                  売上 {formatRevenue(company.revenue)} ／ 従業員 約
                  {formatEmployees(company.employees)} ／ {company.hq}（設立
                  {company.founded}年）
                </dd>
              </div>
              <div className="grid grid-cols-12 gap-2 py-2.5">
                <dt className="col-span-4 text-slate-500">事業モデル・領域</dt>
                <dd className="col-span-8 text-slate-800">
                  {company.businessModel}（{company.strengthDomains.join('・')}）
                </dd>
              </div>
            </dl>
          </section>

          {/* Qualitative Strengths & Cautions */}
          <section className="grid grid-cols-1 gap-6 border-b border-slate-200 py-5 sm:grid-cols-2">
            <div>
              <h3 className="text-xs font-bold tracking-wide text-[#162B4D]">
                主な強み
              </h3>
              <ul className="mt-2.5 space-y-2 text-[11.5px] leading-relaxed text-slate-700">
                {company.strengths.map((s) => (
                  <li key={s} className="flex gap-1.5">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#162B4D]" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold tracking-wide text-slate-700">
                知っておきたい観点
              </h3>
              <ul className="mt-2.5 space-y-2 text-[11.5px] leading-relaxed text-slate-600">
                {company.cautions.map((c) => (
                  <li key={c} className="flex gap-1.5">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-400" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 6-Axis Radar */}
          <section className="border-b border-slate-200 py-5">
            <h3 className="mb-3 text-xs font-bold tracking-wide text-[#162B4D]">
              6軸評価バランス
            </h3>
            <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-2">
              <RadarChart companies={[company]} size={220} showLegend={false} />
              <div className="space-y-2.5">
                {SCORE_KEYS.map((key) => {
                  const val = company.scores[key];
                  return (
                    <div key={key} className="flex items-center gap-2.5 text-xs">
                      <span className="w-20 shrink-0 text-slate-500">
                        {SCORE_LABELS[key]}
                      </span>
                      <div className="h-1.5 flex-1 overflow-hidden rounded-[2px] bg-slate-100">
                        <div
                          className="h-full bg-[#162B4D]"
                          style={{ width: `${(val / 5) * 100}%` }}
                        />
                      </div>
                      <span className="w-6 text-right font-semibold text-slate-900 font-num">
                        {val.toFixed(1)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Peer comparison link */}
          {peers.length > 0 && (
            <section className="py-5">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded border border-[#D8E1EC] bg-[#F4F7FB] px-4 py-3">
                <div>
                  <div className="text-xs font-semibold text-[#162B4D]">
                    同分類（{company.category}）の近接企業と比較
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    {company.shortName}・{peers.map((p) => p.shortName).join('・')}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onCompareWithPeers([company.id, ...peers.map((p) => p.id)])
                  }
                  className="rounded border border-[#162B4D] bg-white px-3 py-1.5 text-xs font-semibold text-[#162B4D] transition hover:bg-[#162B4D] hover:text-white"
                >
                  この{peers.length + 1}社を比較表で開く
                </button>
              </div>
            </section>
          )}
        </div>

        {/* Sticky Footer */}
        <div className="flex items-center justify-between border-t border-[#D8E1EC] bg-[#F4F7FB] px-6 py-3.5">
          <a
            href={company.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 underline-offset-2 transition hover:text-[#162B4D] hover:underline"
          >
            <span>公式サイトを開く</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            disabled={disableCompare}
            onClick={() => onToggleCompare(company.id)}
            className={`rounded px-4 py-2 text-xs font-semibold transition ${
              isSelectedForCompare
                ? 'border border-[#162B4D] bg-white text-[#162B4D] hover:bg-[#EEF2F7]'
                : disableCompare
                ? 'cursor-not-allowed bg-slate-200 text-slate-400'
                : 'bg-[#162B4D] text-white hover:bg-[#1E3A5F]'
            }`}
          >
            {isSelectedForCompare ? '比較リストから外す' : '比較リストに追加'}
          </button>
        </div>
      </div>
    </div>
  );
};
