import React from 'react';
import { ArrowUpDown, ChevronRight } from 'lucide-react';
import type { SierCompany, SortKey } from '../types/company';
import {
  DIFFICULTY_STYLES,
  getCompanyAvgAgeDisplay,
  getCompanyIndustry,
  getPlacementInfo,
  getPrimarySalary,
  getSierSubTags,
  HOUSING_STYLES,
  PLACEMENT_TYPE_STYLES,
} from '../utils/filterAndFormat';
import { CompanyLogo } from './CompanyLogo';

interface CompanyTableProps {
  companies: SierCompany[];
  sortBy: SortKey;
  onSortChange: (sort: SortKey) => void;
  onOpenDetail: (company: SierCompany) => void;
}

export const CompanyTable: React.FC<CompanyTableProps> = ({
  companies,
  sortBy,
  onSortChange,
  onOpenDetail,
}) => {
  const renderSortBtn = (label: string, key: SortKey, alignRight = false) => {
    const active = sortBy === key;
    return (
      <button
        type="button"
        onClick={() => onSortChange(key)}
        className={`inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-semibold tracking-wide transition-colors ${
          alignRight ? 'justify-end' : ''
        } ${
          active
            ? 'text-[#1B365D]'
            : 'text-[#4A5E7A] hover:text-[#1B365D]'
        }`}
      >
        <span>{label}</span>
        <ArrowUpDown
          className={`h-3 w-3 shrink-0 transition-colors ${
            active ? 'text-[#1B365D]' : 'text-[#9FB0C7]'
          }`}
        />
      </button>
    );
  };

  return (
    <div className="overflow-hidden rounded-md border border-[#D8E1EC] bg-white">
      {/* Mobile Compact Vertical List (Zero horizontal scroll on phones) */}
      <div className="divide-y divide-[#E9EFF6] md:hidden">
        {companies.map((c) => {
          const salaryInfo = getPrimarySalary(c);
          const industry = getCompanyIndustry(c);
          const diffStyle = DIFFICULTY_STYLES[c.difficultyRank];
          const placement = getPlacementInfo(c);
          const placementStyle = PLACEMENT_TYPE_STYLES[placement.type];
          const subTags = getSierSubTags(c);
          const isLowOvertime = c.overtimeHours <= 20;
          const isHighSalary = salaryInfo.value >= 900;

          return (
            <button
              key={c.id}
              type="button"
              onClick={() => onOpenDetail(c)}
              className="block w-full px-3.5 py-3 text-left transition-colors active:bg-[#F3F7FC]"
            >
              <div className="flex items-start justify-between gap-2.5">
                <div className="flex min-w-0 flex-1 items-center gap-2.5">
                  <CompanyLogo company={c} size="md" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[13px] font-bold text-slate-900">
                      {c.name}
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-[10.5px] text-slate-500">
                      <span className="font-medium text-[#264B7F]">
                        {industry === 'SIer'
                          ? `${c.category}${subTags.length > 0 ? `・${subTags[0].replace('系', '')}` : ''}`
                          : industry}
                      </span>
                      <span className="text-slate-300">/</span>
                      <span className="truncate">{c.parentGroup}</span>
                    </div>
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-[3px] border px-1.5 py-0.5 text-[10.5px] leading-tight font-num ${diffStyle.badge}`}
                >
                  {c.difficultyRank}
                </span>
              </div>

              <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t border-[#F0F4F9] pt-2 font-num">
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <span
                    className={`rounded-[3px] px-1.5 py-0.5 text-[9.5px] font-semibold leading-none ${
                      salaryInfo.isOfficial
                        ? 'bg-[#1B365D] text-white'
                        : 'border border-[#CEDAE8] bg-[#EFF4FA] text-[#264B7F]'
                    }`}
                  >
                    {salaryInfo.shortBadge}
                  </span>
                  <span
                    className={`text-[14px] font-bold ${
                      isHighSalary ? 'text-[#1B365D]' : 'text-slate-900'
                    }`}
                  >
                    {salaryInfo.compactRangeText}
                  </span>
                  <span className="text-[10.5px] text-slate-500">万円</span>
                </div>

                <div className="flex items-center gap-3 text-[11.5px] text-slate-600">
                  <span>
                    残業{' '}
                    <strong
                      className={
                        isLowOvertime ? 'text-[#0F6E6E]' : 'text-slate-900'
                      }
                    >
                      {c.overtimeHours}h
                    </strong>
                  </span>
                  <span>
                    採用{' '}
                    <strong className="text-slate-900">
                      {c.annualHiring}名
                    </strong>
                  </span>
                </div>
              </div>

              <div className="mt-1.5 flex items-center gap-1.5 text-[10px]">
                <span
                  className={`rounded-[2px] border px-1 py-0.5 leading-none font-medium ${placementStyle.badge}`}
                >
                  {placementStyle.shortLabel}
                </span>
                <span className="truncate text-slate-500">
                  {placement.shortLabel}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Tablet & Desktop Full-Fit Table (Zero horizontal scroll) */}
      <table className="hidden w-full border-collapse text-left md:table">
        <thead>
          <tr className="border-b border-[#D4DFEC] bg-[#EEF3F9]">
            <th className="whitespace-nowrap py-3 pl-4 pr-2">
              {renderSortBtn('企業名 / 親会社', 'name_asc')}
            </th>
            <th className="whitespace-nowrap px-2.5 py-3 text-[11px] font-semibold tracking-wide text-[#4A5E7A]">
              業界 / 分類
            </th>
            <th className="whitespace-nowrap px-2.5 py-3 text-right">
              {renderSortBtn('平均年収', 'salary_desc', true)}
            </th>
            <th className="whitespace-nowrap px-2.5 py-3 text-right">
              {renderSortBtn('月残業', 'overtime_asc', true)}
            </th>
            <th className="whitespace-nowrap px-2 py-3 text-center">
              {renderSortBtn('難易度', 'difficulty_desc')}
            </th>
            <th className="whitespace-nowrap px-2.5 py-3 text-right">
              {renderSortBtn('新卒採用', 'hiring_desc', true)}
            </th>
            <th className="hidden whitespace-nowrap py-3 pl-2.5 pr-2 text-[11px] font-semibold tracking-wide text-[#4A5E7A] xl:table-cell">
              実配属傾向 / 住宅支援
            </th>
            <th className="w-6 pr-2.5" aria-hidden="true" />
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E9EFF6]">
          {companies.map((c) => {
            const salaryInfo = getPrimarySalary(c);
            const industry = getCompanyIndustry(c);
            const diffStyle = DIFFICULTY_STYLES[c.difficultyRank];
            const housing = HOUSING_STYLES[c.housingAllowanceLevel];
            const placement = getPlacementInfo(c);
            const placementStyle = PLACEMENT_TYPE_STYLES[placement.type];
            const subTags = getSierSubTags(c);
            const isLowOvertime = c.overtimeHours <= 20;
            const isHighSalary = salaryInfo.value >= 900;

            return (
              <tr
                key={c.id}
                onClick={() => onOpenDetail(c)}
                className="group cursor-pointer transition-all duration-150 hover:bg-[#F3F7FC] hover:shadow-[inset_3px_0_0_0_#1B365D]"
              >
                <td className="max-w-[230px] py-3 pl-4 pr-2 lg:max-w-[250px]">
                  <div className="flex items-center gap-2.5">
                    <CompanyLogo company={c} size="md" />
                    <div className="min-w-0">
                      <div className="truncate text-[13px] font-semibold text-slate-900 transition-colors group-hover:text-[#1B365D]">
                        {c.name}
                      </div>
                      <div className="mt-0.5 truncate text-[11px] text-slate-500">
                        {c.parentGroup}
                      </div>
                    </div>
                  </div>
                </td>

                <td className="whitespace-nowrap px-2.5 py-3">
                  <div className="text-xs font-medium text-slate-700">
                    {industry}
                  </div>
                  {industry === 'SIer' && (
                    <div className="mt-0.5 text-[10.5px] text-slate-500">
                      {c.category}
                      {subTags.length > 0 && `・${subTags[0].replace('系', '')}`}
                    </div>
                  )}
                </td>

                <td className="whitespace-nowrap px-2.5 py-3 text-right font-num">
                  <div className="flex items-center justify-end gap-1.5">
                    <span
                      className={`inline-block rounded-[3px] px-1.5 py-0.5 text-[9.5px] font-semibold leading-none tracking-wide ${
                        salaryInfo.isOfficial
                          ? 'bg-[#1B365D] text-white'
                          : 'border border-[#CEDAE8] bg-[#EFF4FA] text-[#264B7F]'
                      }`}
                    >
                      {salaryInfo.shortBadge}
                    </span>
                    <span
                      className={`text-[13.5px] font-bold ${
                        isHighSalary ? 'text-[#1B365D]' : 'text-slate-900'
                      }`}
                    >
                      {salaryInfo.compactRangeText}
                    </span>
                    <span className="text-[11px] text-slate-500">万円</span>
                  </div>
                  <div className="mt-0.5 text-[10.5px] text-slate-400">
                    {getCompanyAvgAgeDisplay(c)}
                    {!salaryInfo.isOfficial &&
                      ` ・ ${
                        salaryInfo.estimatedBreakdown.isAudited
                          ? '精査済'
                          : salaryInfo.estimatedBreakdown.curve.shortLabel
                      }`}
                  </div>
                </td>

                <td className="whitespace-nowrap px-2.5 py-3 text-right font-num">
                  <span
                    className={`text-[13px] font-semibold ${
                      isLowOvertime ? 'text-[#0F6E6E]' : 'text-slate-800'
                    }`}
                  >
                    {c.overtimeHours}
                  </span>
                  <span className="ml-0.5 text-[11px] text-slate-400">h</span>
                </td>

                <td className="whitespace-nowrap px-2 py-3 text-center font-num">
                  <span
                    className={`inline-block min-w-[30px] rounded-[3px] border px-1.5 py-0.5 text-[11px] leading-tight ${diffStyle.badge}`}
                  >
                    {c.difficultyRank}
                  </span>
                </td>

                <td className="whitespace-nowrap px-2.5 py-3 text-right font-num">
                  <span className="text-[13px] font-medium text-slate-800">
                    {c.annualHiring.toLocaleString()}
                  </span>
                  <span className="ml-0.5 text-[11px] text-slate-400">名</span>
                </td>

                <td className="hidden whitespace-nowrap py-3 pl-2.5 pr-2 xl:table-cell">
                  <div className="max-w-[185px] truncate text-[11.5px] text-slate-700">
                    {placement.shortLabel}
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 text-[10px]">
                    <span
                      className={`inline-block rounded-[2px] border px-1 py-0.5 leading-none font-medium ${placementStyle.badge}`}
                    >
                      {placementStyle.shortLabel}
                    </span>
                    <span className="text-slate-400">{housing.shortLabel}</span>
                  </div>
                </td>

                <td className="py-3 pr-2.5 text-right">
                  <ChevronRight className="inline-block h-3.5 w-3.5 text-slate-300 opacity-0 transition-all duration-150 group-hover:translate-x-0.5 group-hover:text-[#1B365D] group-hover:opacity-100" />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
