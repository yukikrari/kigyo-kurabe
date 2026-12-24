import React from 'react';
import { ChevronRight } from 'lucide-react';
import type { SierCompany } from '../types/company';
import {
  DIFFICULTY_STYLES,
  getCompanyIndustry,
  getPlacementInfo,
  getPrimarySalary,
  getSierSubTags,
  HOUSING_STYLES,
  PLACEMENT_TYPE_STYLES,
} from '../utils/filterAndFormat';
import { CompanyLogo } from './CompanyLogo';

interface CompanyCardProps {
  company: SierCompany;
  onOpenDetail: (company: SierCompany) => void;
}

/**
 * 概要付きコンパクトリスト行（洗練された横並びレイアウト）
 */
export const CompanyCard: React.FC<CompanyCardProps> = ({
  company,
  onOpenDetail,
}) => {
  const salaryInfo = getPrimarySalary(company);
  const industry = getCompanyIndustry(company);
  const diffStyle = DIFFICULTY_STYLES[company.difficultyRank];
  const housing = HOUSING_STYLES[company.housingAllowanceLevel];
  const placement = getPlacementInfo(company);
  const placementStyle = PLACEMENT_TYPE_STYLES[placement.type];
  const subTags = getSierSubTags(company);
  const isLowOvertime = company.overtimeHours <= 20;

  return (
    <div
      onClick={() => onOpenDetail(company)}
      className="group flex cursor-pointer flex-col gap-3 bg-white px-4 py-4 transition-all duration-150 hover:bg-[#F3F7FC] hover:shadow-[inset_3px_0_0_0_#1B365D] md:flex-row md:items-center md:justify-between"
    >
      {/* Left: Logo + Identity + Summary */}
      <div className="flex min-w-0 flex-1 items-start gap-3 pr-4">
        <div className="mt-0.5">
          <CompanyLogo company={company} size="md" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
            <h3 className="text-[14px] font-bold text-slate-900 transition-colors group-hover:text-[#1B365D]">
              {company.name}
            </h3>
            <span className="whitespace-nowrap text-[11px] font-medium text-[#264B7F]">
              {industry === 'SIer'
                ? `SIer・${company.category}${subTags.length > 0 ? `（${subTags.join('・')}）` : ''}`
                : industry}
            </span>
            <span className="text-[11px] text-slate-400">
              {company.parentGroup}
            </span>
          </div>
          <p className="mt-1 line-clamp-1 text-xs leading-relaxed text-slate-600">
            {company.summary}
          </p>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1.5 text-slate-600">
              <span
                className={`rounded-[2px] border px-1 py-0.5 text-[9.5px] font-medium leading-none ${placementStyle.badge}`}
              >
                {placementStyle.shortLabel}
              </span>
              <span>{placement.shortLabel}</span>
            </span>
            <span>住宅支援：{housing.shortLabel}</span>
            <span className="font-num">有給：{company.paidLeaveRate}%</span>
          </div>
        </div>
      </div>

      {/* Right: Unified Aligned Numeric Strip */}
      <div className="flex shrink-0 items-center justify-between gap-3 border-t border-slate-100 pt-2.5 md:border-t-0 md:pt-0">
        <div className="grid w-full grid-cols-2 gap-x-4 gap-y-2 text-left font-num sm:w-auto sm:grid-cols-4 sm:text-right">
          <div className="sm:w-36">
            <div className="flex items-center gap-1 text-[10px] text-slate-400 sm:justify-end">
              <span
                className={`rounded-[3px] px-1 py-0.5 text-[9px] font-semibold leading-none ${
                  salaryInfo.isOfficial
                    ? 'bg-[#1B365D] text-white'
                    : 'border border-[#CEDAE8] bg-[#EFF4FA] text-[#264B7F]'
                }`}
              >
                {salaryInfo.shortBadge}
              </span>
              <span>平均年収</span>
            </div>
            <div className="mt-0.5 whitespace-nowrap text-[14px] font-bold text-[#1B365D]">
              {salaryInfo.compactRangeText}
              <span className="ml-0.5 text-[10.5px] font-normal text-slate-500">
                万円
              </span>
            </div>
          </div>

          <div className="sm:w-12">
            <div className="text-[10px] text-slate-400">月残業</div>
            <div
              className={`mt-0.5 text-[13.5px] font-semibold ${
                isLowOvertime ? 'text-[#0F6E6E]' : 'text-slate-800'
              }`}
            >
              {company.overtimeHours}
              <span className="ml-0.5 text-[10px] font-normal text-slate-400">
                h
              </span>
            </div>
          </div>

          <div className="sm:w-12 sm:text-center">
            <div className="text-[10px] text-slate-400">難易度</div>
            <div className="mt-0.5">
              <span
                className={`inline-block min-w-[30px] rounded-[3px] border px-1.5 py-0.5 text-[11px] leading-tight ${diffStyle.badge}`}
              >
                {company.difficultyRank}
              </span>
            </div>
          </div>

          <div className="sm:w-16">
            <div className="text-[10px] text-slate-400">新卒採用</div>
            <div className="mt-0.5 text-[13.5px] font-semibold text-slate-800">
              {company.annualHiring}
              <span className="ml-0.5 text-[10px] font-normal text-slate-400">
                名
              </span>
            </div>
          </div>
        </div>

        <ChevronRight className="hidden h-4 w-4 text-slate-300 transition-all duration-150 group-hover:translate-x-0.5 group-hover:text-[#162B4D] md:block" />
      </div>
    </div>
  );
};
