import { ALL_CATEGORIES, ALL_DOMAINS } from '../data/companies';
import type {
  BusinessModel,
  DifficultyRank,
  FilterState,
  HousingAllowanceLevel,
  IndustryGroup,
  PlacementType,
  RemoteWorkLevel,
  SierCategory,
  SierCompany,
  SierSubTag,
  SortKey,
  WorkLocationArea,
} from '../types/company';
import { ALL_INDUSTRIES, DEFAULT_FILTER_STATE } from './filterAndFormat';

export type MainTab = 'explore' | 'compare' | 'map';
export type ViewMode = 'table' | 'list';

export interface ShareableAppState {
  activeTab: MainTab;
  viewMode: ViewMode;
  filter: FilterState;
  compareIds: string[];
  detailCompanyId: string | null;
}

const VALID_TABS = new Set<MainTab>(['explore', 'compare', 'map']);
const VALID_VIEWS = new Set<ViewMode>(['table', 'list']);
const VALID_INDUSTRIES = new Set<string>(ALL_INDUSTRIES);
const VALID_CATEGORIES = new Set<string>(ALL_CATEGORIES);
const VALID_DOMAINS = new Set<string>(ALL_DOMAINS);
const VALID_REMOTES = new Set<string>(['フルリモート可', 'ハイブリッド中心', '出社・客先多め']);
const VALID_BUSINESS_MODELS = new Set<string>([
  '元請け・大規模SI',
  'コンサル〜開発一貫',
  '自社製品・パッケージ強み',
  'マルチベンダー・インフラ強み',
  'グループ基盤・専門特化',
]);
const VALID_LOCATIONS = new Set<string>([
  '東京・首都圏',
  '関西（大阪等）',
  '東海（名古屋等）',
  '九州・福岡',
  '全国・地方拠点',
  '海外拠点あり',
]);
const VALID_HOUSING = new Set<string>([
  '手厚い（5万〜/寮完備）',
  '標準あり（2〜5万円目安）',
  '条件付き・少額/給与込み',
]);
const VALID_DIFFICULTY = new Set<string>(['SS', 'S', 'A+', 'A', 'B+']);
const VALID_SUBTAGS = new Set<string>(['金融系', '保険系']);
const VALID_PLACEMENTS = new Set<string>([
  '首都圏中心',
  '都市部中心',
  '特定エリア中心',
  '全国・製作所あり',
]);
const VALID_SORTS = new Set<string>([
  'balanced',
  'salary_desc',
  'revenue_desc',
  'overtime_asc',
  'paidLeave_desc',
  'upstream_desc',
  'hiring_desc',
  'difficulty_desc',
  'difficulty_asc',
  'name_asc',
]);

function parseList<T extends string>(raw: string | null, validSet: Set<string>): T[] {
  if (!raw) return [];
  const items = raw
    .split(',')
    .map((s) => s.trim())
    .filter((s) => s.length > 0 && validSet.has(s));
  return [...new Set(items)] as T[];
}

function parseIntParam(raw: string | null, fallback: number, min: number, max: number): number {
  if (!raw) return fallback;
  const n = Number(raw);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.round(n)));
}

export function parseShareStateFromSearch(
  search: string,
  companies: SierCompany[]
): ShareableAppState {
  const params = new URLSearchParams(search);
  const validCompanyIds = new Set(companies.map((c) => c.id));

  const tabRaw = params.get('tab') as MainTab | null;
  const activeTab: MainTab = tabRaw && VALID_TABS.has(tabRaw) ? tabRaw : 'explore';

  const viewRaw = params.get('view') as ViewMode | null;
  const viewMode: ViewMode = viewRaw && VALID_VIEWS.has(viewRaw) ? viewRaw : 'table';

  const sortRaw = params.get('sort');
  const sortBy: SortKey =
    sortRaw && VALID_SORTS.has(sortRaw)
      ? (sortRaw as SortKey)
      : DEFAULT_FILTER_STATE.sortBy;

  const filter: FilterState = {
    query: (params.get('q') ?? '').slice(0, 100),
    industries: parseList<IndustryGroup>(params.get('ind'), VALID_INDUSTRIES),
    categories: parseList<SierCategory>(params.get('cat'), VALID_CATEGORIES),
    domains: parseList<string>(params.get('dom'), VALID_DOMAINS),
    remoteLevels: parseList<RemoteWorkLevel>(params.get('rem'), VALID_REMOTES),
    businessModels: parseList<BusinessModel>(params.get('bm'), VALID_BUSINESS_MODELS),
    workLocations: parseList<WorkLocationArea>(params.get('loc'), VALID_LOCATIONS),
    housingLevels: parseList<HousingAllowanceLevel>(params.get('house'), VALID_HOUSING),
    difficultyRanks: parseList<DifficultyRank>(params.get('diff'), VALID_DIFFICULTY),
    minHiring: parseIntParam(params.get('hire'), DEFAULT_FILTER_STATE.minHiring, 0, 5000),
    nttGroupOnly: params.get('ntt') === '1',
    sierSubTags: parseList<SierSubTag>(params.get('sub'), VALID_SUBTAGS),
    tokyoHighOnly: params.get('tokyo') === '1',
    placementTypes: parseList<PlacementType>(params.get('plc'), VALID_PLACEMENTS),
    minSalary: parseIntParam(params.get('sal'), DEFAULT_FILTER_STATE.minSalary, 400, 1400),
    maxOvertime: parseIntParam(params.get('ot'), DEFAULT_FILTER_STATE.maxOvertime, 0, 60),
    minPaidLeave: parseIntParam(params.get('pl'), DEFAULT_FILTER_STATE.minPaidLeave, 0, 100),
    sortBy,
  };

  const compareIds = parseList<string>(params.get('cmp'), validCompanyIds).slice(0, 4);
  const coRaw = params.get('co');
  const detailCompanyId = coRaw && validCompanyIds.has(coRaw) ? coRaw : null;

  return {
    activeTab,
    viewMode,
    filter,
    compareIds,
    detailCompanyId,
  };
}

export function buildShareSearch(state: ShareableAppState): string {
  const params = new URLSearchParams();
  const { activeTab, viewMode, filter, compareIds, detailCompanyId } = state;

  if (activeTab !== 'explore') params.set('tab', activeTab);
  if (viewMode !== 'table') params.set('view', viewMode);
  if (filter.query.trim()) params.set('q', filter.query.trim());
  if (filter.industries.length > 0) params.set('ind', filter.industries.join(','));
  if (filter.categories.length > 0) params.set('cat', filter.categories.join(','));
  if (filter.domains.length > 0) params.set('dom', filter.domains.join(','));
  if (filter.remoteLevels.length > 0) params.set('rem', filter.remoteLevels.join(','));
  if (filter.businessModels.length > 0) params.set('bm', filter.businessModels.join(','));
  if (filter.workLocations.length > 0) params.set('loc', filter.workLocations.join(','));
  if (filter.housingLevels.length > 0) params.set('house', filter.housingLevels.join(','));
  if (filter.difficultyRanks.length > 0) params.set('diff', filter.difficultyRanks.join(','));
  if (filter.minHiring > DEFAULT_FILTER_STATE.minHiring) {
    params.set('hire', String(filter.minHiring));
  }
  if (filter.nttGroupOnly) params.set('ntt', '1');
  if (filter.sierSubTags.length > 0) params.set('sub', filter.sierSubTags.join(','));
  if (filter.tokyoHighOnly) params.set('tokyo', '1');
  if (filter.placementTypes.length > 0) params.set('plc', filter.placementTypes.join(','));
  if (filter.minSalary > DEFAULT_FILTER_STATE.minSalary) {
    params.set('sal', String(filter.minSalary));
  }
  if (filter.maxOvertime < DEFAULT_FILTER_STATE.maxOvertime) {
    params.set('ot', String(filter.maxOvertime));
  }
  if (filter.minPaidLeave > DEFAULT_FILTER_STATE.minPaidLeave) {
    params.set('pl', String(filter.minPaidLeave));
  }
  if (filter.sortBy !== DEFAULT_FILTER_STATE.sortBy) params.set('sort', filter.sortBy);
  if (compareIds.length > 0) params.set('cmp', compareIds.slice(0, 4).join(','));
  if (detailCompanyId) params.set('co', detailCompanyId);

  const str = params.toString();
  return str ? `?${str}` : '';
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback below
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
