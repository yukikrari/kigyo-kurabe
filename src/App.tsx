import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Link2, Search, SlidersHorizontal, X } from 'lucide-react';
import { SIER_COMPANIES } from './data/companies';
import type { FilterState, SierCompany, SortKey } from './types/company';
import {
  countActiveFilters,
  DEFAULT_FILTER_STATE,
  filterAndSortCompanies,
} from './utils/filterAndFormat';
import {
  buildShareSearch,
  copyTextToClipboard,
  type MainTab,
  parseShareStateFromSearch,
  type ViewMode,
} from './utils/urlState';
import { CompanyCard } from './components/CompanyCard';
import { CompanyDetailModal } from './components/CompanyDetailModal';
import { CompanyTable } from './components/CompanyTable';
import { ComparisonView } from './components/ComparisonView';
import { FilterSidebar } from './components/FilterSidebar';
import { PositioningMap } from './components/PositioningMap';

export function App() {
  const initialState = useMemo(
    () =>
      typeof window !== 'undefined'
        ? parseShareStateFromSearch(window.location.search, SIER_COMPANIES)
        : null,
    []
  );

  const [activeTab, setActiveTab] = useState<MainTab>(
    initialState?.activeTab ?? 'explore'
  );
  const [viewMode, setViewMode] = useState<ViewMode>(
    initialState?.viewMode ?? 'table'
  );
  const [filter, setFilter] = useState<FilterState>(
    initialState?.filter ?? DEFAULT_FILTER_STATE
  );
  const [compareIds, setCompareIds] = useState<string[]>(
    initialState?.compareIds ?? []
  );
  const [detailCompany, setDetailCompany] = useState<SierCompany | null>(() => {
    if (!initialState?.detailCompanyId) return null;
    return (
      SIER_COMPANIES.find((c) => c.id === initialState.detailCompanyId) ?? null
    );
  });
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [shareStatus, setShareStatus] = useState<'idle' | 'copied' | 'error'>(
    'idle'
  );
  const shareTimerRef = useRef<number | null>(null);

  const shareSearch = useMemo(
    () =>
      buildShareSearch({
        activeTab,
        viewMode,
        filter,
        compareIds,
        detailCompanyId: detailCompany?.id ?? null,
      }),
    [activeTab, viewMode, filter, compareIds, detailCompany]
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const nextUrl = `${window.location.pathname}${shareSearch}${window.location.hash}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (nextUrl !== currentUrl) {
      window.history.replaceState(null, '', nextUrl);
    }
  }, [shareSearch]);

  useEffect(() => {
    return () => {
      if (shareTimerRef.current !== null) {
        window.clearTimeout(shareTimerRef.current);
      }
    };
  }, []);

  const handleCopyShareLink = async () => {
    if (typeof window === 'undefined') return;
    const fullUrl = `${window.location.origin}${window.location.pathname}${shareSearch}`;
    const ok = await copyTextToClipboard(fullUrl);
    setShareStatus(ok ? 'copied' : 'error');
    if (shareTimerRef.current !== null) {
      window.clearTimeout(shareTimerRef.current);
    }
    shareTimerRef.current = window.setTimeout(() => {
      setShareStatus('idle');
    }, 2200);
  };

  const filteredCompanies = useMemo(
    () => filterAndSortCompanies(SIER_COMPANIES, filter, 'primary'),
    [filter]
  );

  const activeFilterCount = useMemo(
    () => countActiveFilters(filter),
    [filter]
  );

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 4) return prev;
      return [...prev, id];
    });
  };

  const handleCompareWithPeers = (ids: string[]) => {
    setCompareIds(ids.slice(0, 4));
    setDetailCompany(null);
    setActiveTab('compare');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const avgOvertimeFiltered = filteredCompanies.length
    ? (
        filteredCompanies.reduce((s, c) => s + c.overtimeHours, 0) /
        filteredCompanies.length
      ).toFixed(1)
    : '0.0';

  return (
    <div className="min-h-screen bg-[#EDF1F7] text-slate-900">
      {/* Light Editorial Brand Header */}
      <header className="sticky top-0 z-30 border-t-[2.5px] border-t-[#1B365D] border-b border-b-[#D8E1EC] bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-7 sm:gap-10">
            {/* Brand Identity */}
            <button
              type="button"
              onClick={() => setActiveTab('explore')}
              className="group flex items-center gap-2.5 text-left focus:outline-none"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded bg-[#1B365D] transition-colors group-hover:bg-[#244778]">
                <svg
                  viewBox="0 0 20 20"
                  className="h-4 w-4"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect x="2.5" y="9" width="4" height="8.5" rx="0.8" fill="#A6C0E0" />
                  <rect x="8" y="5" width="4" height="12.5" rx="0.8" fill="#FFFFFF" />
                  <rect x="13.5" y="2.5" width="4" height="15" rx="0.8" fill="#FFFFFF" fillOpacity="0.78" />
                </svg>
              </span>
              <span className="flex flex-col">
                <span className="text-[15px] font-bold leading-none tracking-tight text-[#1B365D]">
                  企業くらべ
                </span>
                <span className="mt-1 hidden text-[10px] font-medium leading-none tracking-wide text-slate-500 sm:block">
                  SIer・IT・理系企業データ
                </span>
              </span>
            </button>

            {/* Primary Navigation */}
            <nav className="flex h-14 items-center gap-1 sm:gap-2">
              {[
                { id: 'explore' as const, label: '企業一覧' },
                {
                  id: 'compare' as const,
                  label: '横並び比較',
                  count: compareIds.length,
                },
                { id: 'map' as const, label: '分布マップ' },
              ].map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex h-full items-center gap-1.5 whitespace-nowrap px-3 text-[12.5px] font-semibold tracking-wide transition-colors ${
                      active
                        ? 'text-[#1B365D]'
                        : 'text-slate-500 hover:text-[#1B365D]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    {typeof tab.count === 'number' && tab.count > 0 && (
                      <span
                        className={`rounded-[3px] px-1.5 py-0.5 text-[10px] leading-none font-num ${
                          active
                            ? 'bg-[#1B365D] text-white'
                            : 'bg-[#E6EEF8] text-[#1B365D]'
                        }`}
                      >
                        {tab.count}
                      </span>
                    )}
                    {active && (
                      <span className="absolute inset-x-2 bottom-0 h-[2.5px] bg-[#1B365D]" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2.5 text-[11px] text-slate-500">
            <span className="hidden rounded-[3px] border border-[#D8E1EC] bg-[#F4F7FB] px-2 py-0.5 font-num font-semibold text-[#1B365D] md:inline">
              {SIER_COMPANIES.length}社収録
            </span>
            <span className="hidden xl:inline">
              公式公表値優先・非上場はOpenMoney年齢換算
            </span>
            <button
              type="button"
              onClick={handleCopyShareLink}
              title="現在の絞り込み・比較・表示状態の共有リンクをコピー"
              className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded border px-2.5 text-[11.5px] font-semibold transition-colors ${
                shareStatus === 'copied'
                  ? 'border-[#0F6E6E]/40 bg-[#EFF7F7] text-[#0F6E6E]'
                  : shareStatus === 'error'
                    ? 'border-rose-300 bg-rose-50 text-rose-700'
                    : 'border-[#D4DFEC] bg-white text-[#1B365D] hover:border-[#1B365D] hover:bg-[#F4F7FB]'
              }`}
            >
              {shareStatus === 'copied' ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>コピー済</span>
                </>
              ) : shareStatus === 'error' ? (
                <>
                  <X className="h-3.5 w-3.5" />
                  <span>失敗</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">共有リンク</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="mx-auto max-w-[1440px]">
        {activeTab === 'explore' && (
          <div className="flex min-h-[calc(100vh-3.5rem)]">
            {/* Desktop Left Filter Rail (Soft Blue-Gray Panel) */}
            <div className="hidden w-[264px] shrink-0 border-r border-[#D8E1EC] bg-[#F5F8FC] lg:block">
              <div className="sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto overscroll-contain px-5 pt-5 pb-20">
                <FilterSidebar
                  filter={filter}
                  allCompanies={SIER_COMPANIES}
                  onChange={setFilter}
                  onReset={() => setFilter(DEFAULT_FILTER_STATE)}
                />
              </div>
            </div>

            {/* Mobile Filter Drawer */}
            {mobileFilterOpen && (
              <div
                className="fixed inset-0 z-50 flex bg-slate-950/30 backdrop-blur-[1px] lg:hidden"
                onClick={() => setMobileFilterOpen(false)}
              >
                <div
                  className="h-full w-72 overflow-y-auto border-r border-[#D8E1EC] bg-[#F5F8FC] p-5"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="mb-4 flex items-center justify-between border-b border-[#D8E1EC] pb-3">
                    <span className="text-xs font-bold tracking-wide text-[#1B365D]">
                      絞り込み条件
                    </span>
                    <button
                      type="button"
                      onClick={() => setMobileFilterOpen(false)}
                      className="rounded p-1 text-slate-400 transition hover:bg-white hover:text-slate-900"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <FilterSidebar
                    filter={filter}
                    allCompanies={SIER_COMPANIES}
                    onChange={setFilter}
                    onReset={() => setFilter(DEFAULT_FILTER_STATE)}
                  />
                </div>
              </div>
            )}

            {/* Main List / Table Column */}
            <div className="min-w-0 flex-1 px-4 py-5 sm:px-6">
              {/* Compact Editorial Control Bar */}
              <div className="mb-4 flex flex-col gap-3 rounded-md border border-[#D8E1EC] bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-1 items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setMobileFilterOpen(true)}
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 transition hover:border-[#162B4D] hover:text-[#162B4D] lg:hidden"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    絞り込み
                    {activeFilterCount > 0 && (
                      <span className="font-num font-bold text-[#162B4D]">
                        ({activeFilterCount})
                      </span>
                    )}
                  </button>

                  <div className="relative w-full max-w-md">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={filter.query}
                      onChange={(e) =>
                        setFilter({ ...filter, query: e.target.value })
                      }
                      placeholder="企業名・親会社・勤務地で検索"
                      className="h-9 w-full rounded border border-[#D8E1EC] bg-[#F5F8FC] pl-9 pr-8 text-xs text-slate-900 placeholder:text-slate-400 transition focus:border-[#1B365D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B365D]/10"
                    />
                    {filter.query && (
                      <button
                        type="button"
                        onClick={() => setFilter({ ...filter, query: '' })}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                  {/* Live Summary Strip */}
                  <div className="flex items-center gap-3 whitespace-nowrap text-[11.5px] text-slate-500 font-num">
                    <span>
                      該当{' '}
                      <strong className="text-[13px] font-bold text-[#1B365D]">
                        {filteredCompanies.length}
                      </strong>
                      <span className="text-slate-400">
                        /{SIER_COMPANIES.length}社
                      </span>
                    </span>
                    {filteredCompanies.length > 0 && (
                      <>
                        <span className="text-slate-200">|</span>
                        <span>
                          業界平均{' '}
                          <strong className="font-semibold text-slate-800">
                            505万
                          </strong>
                        </span>
                        <span className="hidden text-slate-200 sm:inline">|</span>
                        <span className="hidden sm:inline">
                          平均残業{' '}
                          <strong className="font-semibold text-slate-800">
                            {avgOvertimeFiltered}h
                          </strong>
                        </span>
                      </>
                    )}
                  </div>

                  {/* Sort & View Switch */}
                  <div className="flex items-center gap-2">
                    <select
                      value={filter.sortBy}
                      onChange={(e) =>
                        setFilter({ ...filter, sortBy: e.target.value as SortKey })
                      }
                      aria-label="並び替え"
                      className="h-8 cursor-pointer rounded border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 transition hover:border-slate-300 focus:border-[#162B4D] focus:outline-none focus:ring-2 focus:ring-[#162B4D]/10"
                    >
                      <option value="salary_desc">平均年収が高い順</option>
                      <option value="overtime_asc">残業が少ない順</option>
                      <option value="difficulty_desc">難易度が高い順</option>
                      <option value="difficulty_asc">難易度が低い順</option>
                      <option value="hiring_desc">採用人数が多い順</option>
                      <option value="name_asc">企業名順</option>
                    </select>

                    <div className="inline-flex h-8 overflow-hidden rounded border border-[#D8E1EC] bg-[#F2F6FB] p-0.5">
                      <button
                        type="button"
                        onClick={() => setViewMode('table')}
                        className={`rounded-[3px] px-2.5 text-[11px] font-semibold transition ${
                          viewMode === 'table'
                            ? 'bg-[#1B365D] text-white'
                            : 'text-slate-600 hover:text-[#1B365D]'
                        }`}
                      >
                        テーブル
                      </button>
                      <button
                        type="button"
                        onClick={() => setViewMode('list')}
                        className={`rounded-[3px] px-2.5 text-[11px] font-semibold transition ${
                          viewMode === 'list'
                            ? 'bg-[#1B365D] text-white'
                            : 'text-slate-600 hover:text-[#1B365D]'
                        }`}
                      >
                        リスト
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Data Results */}
              {filteredCompanies.length === 0 ? (
                <div className="rounded-md border border-slate-200/90 bg-white py-16 text-center">
                  <p className="text-sm font-semibold text-slate-800">
                    条件に一致する企業がありません
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    左側の絞り込み条件や検索キーワードを緩めてお試しください。
                  </p>
                  <button
                    type="button"
                    onClick={() => setFilter(DEFAULT_FILTER_STATE)}
                    className="mt-4 rounded bg-[#162B4D] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1E3A5F]"
                  >
                    絞り込みをリセット
                  </button>
                </div>
              ) : viewMode === 'table' ? (
                <CompanyTable
                  companies={filteredCompanies}
                  sortBy={filter.sortBy}
                  onSortChange={(sortBy) => setFilter({ ...filter, sortBy })}
                  onOpenDetail={setDetailCompany}
                />
              ) : (
                <div className="overflow-hidden rounded-md border border-[#D8E1EC] bg-white divide-y divide-[#E9EFF6]">
                  {filteredCompanies.map((company) => (
                    <CompanyCard
                      key={company.id}
                      company={company}
                      onOpenDetail={setDetailCompany}
                    />
                  ))}
                </div>
              )}

              <footer className="mt-5 px-1 text-[11px] leading-relaxed text-slate-500">
                ※有価証券報告書や公式採用・人的資本データ等で平均年収が公表されている企業は公式値をメイン表示（公式）、未公表企業はOpenMoneyの回答平均を各社の平均年齢へ賃金カーブ換算したレンジを表示（推定）。行をクリックすると出典・算出内訳・信憑性を確認できます。
              </footer>
            </div>
          </div>
        )}

        {activeTab === 'compare' && (
          <div className="px-4 py-6 sm:px-7">
            <ComparisonView
              allCompanies={SIER_COMPANIES}
              compareIds={compareIds}
              onSetCompareIds={setCompareIds}
              onRemoveCompare={(id) =>
                setCompareIds((prev) => prev.filter((item) => item !== id))
              }
              onAddCompare={(id) =>
                setCompareIds((prev) =>
                  prev.length < 4 && !prev.includes(id) ? [...prev, id] : prev
                )
              }
              onOpenDetail={setDetailCompany}
            />
          </div>
        )}

        {activeTab === 'map' && (
          <div className="px-4 py-6 sm:px-7">
            <PositioningMap
              companies={SIER_COMPANIES}
              compareIds={compareIds}
              onOpenDetail={setDetailCompany}
            />
          </div>
        )}
      </main>

      {/* Refined Inspection Drawer */}
      <CompanyDetailModal
        company={detailCompany}
        allCompanies={SIER_COMPANIES}
        isSelectedForCompare={
          detailCompany ? compareIds.includes(detailCompany.id) : false
        }
        compareFull={compareIds.length >= 4}
        onClose={() => setDetailCompany(null)}
        onToggleCompare={toggleCompare}
        onCompareWithPeers={handleCompareWithPeers}
      />
    </div>
  );
}

export default App;
