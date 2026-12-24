import React from 'react';
import { ArrowRight, CheckCircle2, Info, Sparkles } from 'lucide-react';
import {
  CATEGORY_STYLES,
  LINEAGE_GUIDES,
  SIER_COMPANIES,
} from '../data/companies';
import type { SierCategory } from '../types/company';
import { calcEstimatedAvgSalary } from '../utils/filterAndFormat';

interface LineageGuideViewProps {
  onSelectCategory: (category: SierCategory) => void;
}

export const LineageGuideView: React.FC<LineageGuideViewProps> = ({
  onSelectCategory,
}) => {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2 text-xs font-bold text-blue-700">
          <Sparkles className="h-4 w-4" />
          企業研究の第一歩：SIerの4大系統を理解する
        </div>
        <h2 className="mt-1.5 text-lg font-bold text-slate-900">
          SIerは「資本系統」でビジネスモデルと働き方が大きく変わります
        </h2>
        <p className="mt-2 max-w-3xl text-xs leading-relaxed text-slate-600">
          同じSIerでも、メーカー系・ユーザー系・独立系・外資コンサル系では「元請け比率」「案件の安定性」「技術の自由度」「年収カーブ・残業時間」に明確な傾向があります。まずは自分のキャリア軸に合う系統を把握し、系統を横断して比較するのがおすすめです。
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {LINEAGE_GUIDES.map((guide) => {
          const style = CATEGORY_STYLES[guide.category];
          const members = SIER_COMPANIES.filter(
            (c) => c.category === guide.category
          );
          const avgSal = Math.round(
            members.reduce((a, b) => a + b.avgSalary, 0) / members.length
          );
          const avgEstSal = Math.round(
            members.reduce(
              (a, b) => a + calcEstimatedAvgSalary(b).estimatedSalary,
              0
            ) / members.length
          );
          const avgOt = Math.round(
            members.reduce((a, b) => a + b.overtimeHours, 0) / members.length
          );

          return (
            <div
              key={guide.category}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${style.badge}`}
                  >
                    <span className={`h-2 w-2 rounded-full ${style.dot}`} />
                    {guide.category}
                  </span>
                  <span className="text-[11px] text-slate-500 font-num">
                    {members.length}社 ／ 推定平均 {avgEstSal}万（公表 {avgSal}万） ／ 残業 {avgOt}h
                  </span>
                </div>

                <h3 className="mt-3 text-base font-bold text-slate-900">
                  {guide.tagline}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {guide.description}
                </p>

                <div className="mt-4 space-y-3">
                  <div>
                    <div className="mb-1.5 text-[11px] font-bold text-slate-700">
                      主な特徴
                    </div>
                    <ul className="space-y-1 text-xs text-slate-600">
                      {guide.characteristics.map((c) => (
                        <li key={c} className="flex items-start gap-1.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <div className="rounded-xl bg-emerald-50/60 p-3 border border-emerald-100">
                      <div className="mb-1 flex items-center gap-1 text-[11px] font-bold text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        メリット
                      </div>
                      <ul className="space-y-1 text-[11px] leading-relaxed text-slate-700">
                        {guide.pros.map((p) => (
                          <li key={p}>・{p}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl bg-amber-50/60 p-3 border border-amber-100">
                      <div className="mb-1 flex items-center gap-1 text-[11px] font-bold text-amber-800">
                        <Info className="h-3.5 w-3.5" />
                        注意点
                      </div>
                      <ul className="space-y-1 text-[11px] leading-relaxed text-slate-700">
                        {guide.cons.map((c) => (
                          <li key={c}>・{c}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700 border border-slate-100">
                    <span className="font-bold text-slate-900">向いている人：</span>
                    {guide.fitFor}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <div className="flex flex-wrap gap-1">
                  {members.slice(0, 4).map((m) => (
                    <span
                      key={m.id}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600"
                    >
                      {m.shortName}
                    </span>
                  ))}
                  {members.length > 4 && (
                    <span className="text-[10px] text-slate-400">
                      ほか{members.length - 4}社
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectCategory(guide.category)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                >
                  一覧で見る
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
