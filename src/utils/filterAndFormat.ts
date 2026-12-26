import {
  COMPANY_PLACEMENT_META,
  type CompanyPlacementMeta,
  getSierSubTagsById,
} from '../data/companyMeta';
import { SALARY_AUDITS } from '../data/salaryAudits';
import type {
  AuditedSalaryByAge,
  AuditedSalaryRecord,
  BusinessModel,
  DifficultyRank,
  FilterState,
  HiringScale,
  HousingAllowanceLevel,
  IndustryGroup,
  PlacementType,
  RemoteWorkLevel,
  SalaryMetricMode,
  SierCompany,
  SierSubTag,
  WorkLocationArea,
} from '../types/company';

export function getSalaryAudit(
  company: SierCompany
): AuditedSalaryRecord | undefined {
  return SALARY_AUDITS[company.id];
}

export function getCompanyAvgAgeNumeric(company: SierCompany): number | null {
  const audit = getSalaryAudit(company);
  if (audit) return audit.companyAvgAge;
  return company.avgAge;
}

export function getCompanyAvgAgeDisplay(company: SierCompany): string {
  const age = getCompanyAvgAgeNumeric(company);
  if (age === null) return '平均年齢 未確認';
  return `平均 ${age.toFixed(1)}歳`;
}

export function getSalaryByAgeFull(
  company: SierCompany
): AuditedSalaryByAge & { isAudited: boolean } {
  const audit = getSalaryAudit(company);
  if (audit) {
    return { ...audit.salaryByAge, isAudited: true };
  }
  return {
    age25: company.salaryByAge.age25 ?? null,
    age30: company.salaryByAge.age30,
    age35: company.salaryByAge.age35,
    age40: company.salaryByAge.age40,
    age45: company.salaryByAge.age45 ?? null,
    age50: company.salaryByAge.age50 ?? null,
    basisNote: '業界参考モデル（未精査・順次精査中）',
    isAudited: false,
  };
}

export const PLACEMENT_TYPES: PlacementType[] = [
  '首都圏中心',
  '都市部中心',
  '特定エリア中心',
  '全国・製作所あり',
];

export const PLACEMENT_TYPE_STYLES: Record<
  PlacementType,
  { badge: string; shortLabel: string }
> = {
  首都圏中心: {
    badge: 'bg-[#E7F2F2] text-[#0F6E6E] border-[#CBE1E1]',
    shortLabel: '首都圏中心',
  },
  都市部中心: {
    badge: 'bg-[#EEF3F9] text-[#264B7F] border-[#D4DFEC]',
    shortLabel: '都市部中心',
  },
  特定エリア中心: {
    badge: 'bg-slate-100 text-slate-600 border-slate-200',
    shortLabel: '地方・関西/東海',
  },
  '全国・製作所あり': {
    badge: 'bg-[#FDF4EA] text-[#8F5318] border-[#EAD5BC]',
    shortLabel: '全国・製作所あり',
  },
};

export function getPlacementInfo(company: SierCompany): CompanyPlacementMeta {
  const mapped = COMPANY_PLACEMENT_META[company.id];
  if (mapped) return mapped;

  const shortFallback = company.workLocations
    .slice(0, 2)
    .map((l) => l.replace(/（.*?）/, ''))
    .join('・');
  const hasNationwide = company.workLocations.includes('全国・地方拠点');
  const isTokyo = company.workLocations[0] === '東京・首都圏';

  return {
    type: hasNationwide ? '都市部中心' : isTokyo ? '首都圏中心' : '特定エリア中心',
    tokyoLikelihood: isTokyo ? 'high' : 'medium',
    shortLabel: `${shortFallback}${company.workLocations.length > 2 ? ' 他' : ''}`,
  };
}

export function getSierSubTags(company: SierCompany): SierSubTag[] {
  return getSierSubTagsById(company.id);
}

export function isTokyoHighLikelihood(company: SierCompany): boolean {
  return getPlacementInfo(company).tokyoLikelihood === 'high';
}

export const ALL_INDUSTRIES: IndustryGroup[] = [
  'SIer',
  'IT・Web・SaaS',
  '通信・インフラ',
  '鉄道・交通',
  'メーカー',
  'カード・決済',
  '金融（IT職）',
];

export function getCompanyIndustry(company: SierCompany): IndustryGroup {
  if (company.industry) return company.industry;
  if (
    company.category === '鉄道・鉄道IT' ||
    company.id === 'jeis' ||
    company.id === 'itec-hankyu-hanshin'
  ) {
    return '鉄道・交通';
  }
  if (company.category === 'メーカー（本体）') {
    return 'メーカー';
  }
  if (company.category === '通信・インフラ系' || company.id === 'iij') {
    return '通信・インフラ';
  }
  if (company.category === 'その他IT・自社系') {
    return 'IT・Web・SaaS';
  }
  if (company.category === 'カード・決済') {
    return 'カード・決済';
  }
  if (company.category === '金融（IT職）') {
    return '金融（IT職）';
  }
  return 'SIer';
}

export const DEFAULT_FILTER_STATE: FilterState = {
  query: '',
  industries: [],
  categories: [],
  domains: [],
  remoteLevels: [],
  businessModels: [],
  workLocations: [],
  housingLevels: [],
  difficultyRanks: [],
  minHiring: 0,
  nttGroupOnly: false,
  sierSubTags: [],
  tokyoHighOnly: false,
  placementTypes: [],
  minSalary: 400,
  maxOvertime: 35,
  minPaidLeave: 65,
  sortBy: 'salary_desc',
};

export function isNttGroupCompany(company: SierCompany): boolean {
  return (
    company.parentGroup.includes('NTT') ||
    company.name.includes('NTT') ||
    company.id === 'nic-group'
  );
}

export const WORK_LOCATION_AREAS: WorkLocationArea[] = [
  '東京・首都圏',
  '関西（大阪等）',
  '東海（名古屋等）',
  '九州・福岡',
  '全国・地方拠点',
  '海外拠点あり',
];

export const HOUSING_ALLOWANCE_LEVELS: HousingAllowanceLevel[] = [
  '手厚い（5万〜/寮完備）',
  '標準あり（2〜5万円目安）',
  '条件付き・少額/給与込み',
];

export const DIFFICULTY_RANKS: DifficultyRank[] = ['SS', 'S', 'A+', 'A', 'B+'];

export const HIRING_SCALES: HiringScale[] = [
  '大量採用（300名〜）',
  '中規模（100〜299名）',
  '少数精鋭（〜99名）',
];

export const DIFFICULTY_STYLES: Record<
  DifficultyRank,
  { badge: string; shortDesc: string }
> = {
  SS: {
    badge: 'border-[#162B4D] bg-[#162B4D] text-white font-bold',
    shortDesc: '最難関',
  },
  S: {
    badge: 'border-[#1E3A5F]/35 bg-[#EEF2F7] text-[#162B4D] font-bold',
    shortDesc: '難関',
  },
  'A+': {
    badge: 'border-slate-300 bg-slate-50 text-[#1E3A5F] font-semibold',
    shortDesc: '上位人気',
  },
  A: {
    badge: 'border-slate-200 bg-white text-slate-700 font-medium',
    shortDesc: '堅実人気',
  },
  'B+': {
    badge: 'border-slate-200/80 bg-white text-slate-500 font-medium',
    shortDesc: '標準',
  },
};

export const HOUSING_STYLES: Record<
  HousingAllowanceLevel,
  { badge: string; shortLabel: string }
> = {
  '手厚い（5万〜/寮完備）': {
    badge: 'text-[#162B4D] font-medium',
    shortLabel: '補助手厚い・寮',
  },
  '標準あり（2〜5万円目安）': {
    badge: 'text-slate-700',
    shortLabel: '家賃補助あり',
  },
  '条件付き・少額/給与込み': {
    badge: 'text-slate-500',
    shortLabel: '給与込み・条件付',
  },
};

export function getHiringScale(annualHiring: number): HiringScale {
  if (annualHiring >= 300) return '大量採用（300名〜）';
  if (annualHiring >= 100) return '中規模（100〜299名）';
  return '少数精鋭（〜99名）';
}

export type WageCurveType = 'consulting' | 'standard' | 'subsidiary';

export interface WageCurveMeta {
  type: WageCurveType;
  label: string;
  shortLabel: string;
  description: string;
  points: Array<[number, number]>;
}

const WAGE_CURVES: Record<WageCurveType, WageCurveMeta> = {
  consulting: {
    type: 'consulting',
    label: 'コンサル・実力主義型（傾き大）',
    shortLabel: '実力主義型',
    description: '昇進・マネジャー登用による30→40代の伸びが大きいカーブ（30→40歳で約1.50倍）',
    points: [
      [22, 0.52],
      [25, 0.62],
      [30, 0.8],
      [35, 1.0],
      [40, 1.2],
      [45, 1.34],
      [50, 1.4],
    ],
  },
  standard: {
    type: 'standard',
    label: '大手元請け・標準型',
    shortLabel: '標準型',
    description: '情報通信業の大手標準に近い年功＋成果カーブ（30→40歳で約1.36倍）',
    points: [
      [22, 0.58],
      [25, 0.68],
      [30, 0.84],
      [35, 1.0],
      [40, 1.14],
      [45, 1.24],
      [50, 1.28],
    ],
  },
  subsidiary: {
    type: 'subsidiary',
    label: '運用保守・昇給緩やか型（傾き小）',
    shortLabel: '緩やか型',
    description: '機能子会社や運用・アウトソーシング主体など、35歳以降の昇給カーブが比較的緩やかなモデル（30→40歳で約1.24倍）',
    points: [
      [22, 0.66],
      [25, 0.75],
      [30, 0.88],
      [35, 1.0],
      [40, 1.09],
      [45, 1.15],
      [50, 1.18],
    ],
  },
};

const SUBSIDIARY_CURVE_IDS = new Set([
  'nttdata-mse',
  'nttdata-force',
  'nttdata-sms',
  'nttdata-wave',
  'nttdata-cs',
  'nttdata-ccs',
  'hitachi-solutions-create',
  'hitachi-systems-es',
  'hitachi-social',
  'nec-nexsolutions',
  'toshiba-ds',
  'toshiba-tsys',
  'scsk-minori',
  'nisseicom',
  'itec-hankyu-hanshin',
  'intage-technosphere',
  'kampo-ss',
  'sakura-is',
  'nx-infosys',
  'yamato-sd',
  'ctc-tech',
  'uniadex',
  'citycom',
  'cij',
  'nid',
  'baudroie',
  'docomo-cs',
  'ntt-me',
  'ntt-east-group',
  'kddi-eng',
  'veriserve',
  'ricoh-japan',
  'jr-west-its',
  'jr-kyushu-ss',
  'dxc-japan',
  'tcs-japan',
]);

const CONSULTING_CURVE_IDS = new Set([
  'nri',
  'dentsusoken',
  'future',
  'accenture',
  'ibm-japan',
  'avanade',
  'abeam',
  'jsol',
  'whi',
  'dentsu-digital',
  'nri-netcom',
  'rakuten',
]);

export function getCompanyWageCurve(company: SierCompany): WageCurveMeta {
  if (SUBSIDIARY_CURVE_IDS.has(company.id)) {
    return WAGE_CURVES.subsidiary;
  }
  if (
    CONSULTING_CURVE_IDS.has(company.id) ||
    company.businessModel === 'コンサル〜開発一貫'
  ) {
    return WAGE_CURVES.consulting;
  }
  return WAGE_CURVES.standard;
}

export function getWageCurveFactor(
  age: number,
  curveType: WageCurveType = 'standard'
): number {
  const pts = WAGE_CURVES[curveType].points;
  if (age <= pts[0][0]) return pts[0][1];
  const last = pts[pts.length - 1];
  if (age >= last[0]) return last[1];

  for (let i = 0; i < pts.length - 1; i++) {
    const [a1, f1] = pts[i];
    const [a2, f2] = pts[i + 1];
    if (age >= a1 && age <= a2) {
      const ratio = (age - a1) / (a2 - a1);
      return f1 + ratio * (f2 - f1);
    }
  }
  return 1.0;
}

export interface EstimatedSalaryBreakdown {
  estimatedSalary: number;
  minSalary: number;
  maxSalary: number;
  uncertaintyPct: number;
  halfWidth: number;
  curve: WageCurveMeta;
  multiplier: number;
  ageGap: number;
  salaryDiff: number;
  reviewSalary: number;
  reviewAvgAge: number;
  companyAvgAge: number;
  isAudited?: boolean;
  methodShort?: string;
}

/**
 * 精査済み企業は企業別の根拠に基づく推定値・レンジをそのまま返す。
 * 未精査企業はフォールバックとして口コミ平均から企業平均年齢への参考レンジを算出する。
 */
export function calcEstimatedAvgSalary(
  company: SierCompany
): EstimatedSalaryBreakdown {
  const audit = getSalaryAudit(company);
  const curve = getCompanyWageCurve(company);
  if (audit) {
    const estimatedSalary = audit.primarySalary;
    const minSalary = audit.minSalary;
    const maxSalary = audit.maxSalary;
    const halfWidth = Math.round((maxSalary - minSalary) / 2);
    const uncertaintyPct =
      estimatedSalary > 0
        ? Math.round((halfWidth / estimatedSalary) * 1000) / 10
        : 0;
    const reviewSalary = audit.reviewEstSalary ?? company.reviewEstSalary;
    const reviewAvgAge = audit.reviewAvgAge ?? company.reviewAvgAge;
    const companyAvgAge = audit.companyAvgAge ?? company.avgAge;
    const ageGap =
      audit.companyAvgAge !== null && audit.reviewAvgAge !== null
        ? Math.round((audit.companyAvgAge - audit.reviewAvgAge) * 10) / 10
        : 0;
    return {
      estimatedSalary,
      minSalary,
      maxSalary,
      uncertaintyPct,
      halfWidth,
      curve,
      multiplier:
        reviewSalary > 0
          ? Math.round((estimatedSalary / reviewSalary) * 100) / 100
          : 1,
      ageGap,
      salaryDiff: estimatedSalary - reviewSalary,
      reviewSalary,
      reviewAvgAge,
      companyAvgAge,
      isAudited: true,
      methodShort: audit.estimationMethodShort,
    };
  }

  const reviewFactor = getWageCurveFactor(company.reviewAvgAge, curve.type);
  const companyFactor = getWageCurveFactor(company.avgAge, curve.type);
  const multiplier = companyFactor / reviewFactor;
  const estimatedSalary = Math.round(company.reviewEstSalary * multiplier);
  const ageGap = Math.round((company.avgAge - company.reviewAvgAge) * 10) / 10;

  // 参考レンジ幅（%）の算出：回答規模目安 ＋ 年齢差 ＋ 再編/新設ブレ
  const sampleCount = getEstimatedSampleCount(company);
  let sampleErrorPct = 9.0;
  if (sampleCount >= 500) sampleErrorPct = 2.5;
  else if (sampleCount >= 250) sampleErrorPct = 3.5;
  else if (sampleCount >= 150) sampleErrorPct = 5.0;
  else if (sampleCount >= 90) sampleErrorPct = 6.5;

  const extrapolationErrorPct = Math.abs(ageGap) * 0.45;
  const recentPenaltyPct = company.founded >= 2022 ? 2.5 : 0;
  const rawPct = sampleErrorPct + extrapolationErrorPct + recentPenaltyPct;
  const uncertaintyPct = Math.round(Math.min(16, Math.max(3.5, rawPct)) * 10) / 10;

  const minSalary =
    Math.round((estimatedSalary * (1 - uncertaintyPct / 100)) / 10) * 10;
  const maxSalary =
    Math.round((estimatedSalary * (1 + uncertaintyPct / 100)) / 10) * 10;
  const halfWidth = Math.round((maxSalary - minSalary) / 2);

  return {
    estimatedSalary,
    minSalary,
    maxSalary,
    uncertaintyPct,
    halfWidth,
    curve,
    multiplier: Math.round(multiplier * 100) / 100,
    ageGap,
    salaryDiff: estimatedSalary - company.reviewEstSalary,
    reviewSalary: company.reviewEstSalary,
    reviewAvgAge: company.reviewAvgAge,
    companyAvgAge: company.avgAge,
    isAudited: false,
  };
}

export const SALARY_MODE_OPTIONS: Array<{
  id: SalaryMetricMode;
  label: string;
  shortLabel: string;
  description: string;
}> = [
  {
    id: 'estimatedByCompanyAge',
    label: '推定平均年収（OpenMoney×企業平均年齢）',
    shortLabel: '推定平均年収',
    description:
      'OpenMoneyの平均年収（若手偏り）を、各社の「実際の平均年齢」へ賃金カーブ補正して算出した推定平均年収',
  },
  {
    id: 'official',
    label: '公表平均年収',
    shortLabel: '公表平均',
    description: '有価証券報告書等の公表値・総合目安（非上場は公開参考値）',
  },
  {
    id: 'reviewEst',
    label: 'OpenMoney平均（補正前）',
    shortLabel: 'OpenMoney(生値)',
    description: 'OpenMoneyの回答者平均（回答者が20〜30代前半中心のため低めに出やすい）',
  },
  {
    id: 'age30',
    label: '30歳 推定年収',
    shortLabel: '30歳推定',
    description: '全社を30歳時点に揃えた参考年収',
  },
  {
    id: 'age35',
    label: '35歳 推定年収',
    shortLabel: '35歳推定',
    description: '全社を35歳時点に揃えた参考年収',
  },
  {
    id: 'age40',
    label: '40歳 推定年収',
    shortLabel: '40歳推定',
    description: '全社を40歳時点に揃えた参考年収',
  },
];

export function getSalaryModeMeta(mode: SalaryMetricMode) {
  return (
    SALARY_MODE_OPTIONS.find((m) => m.id === mode) ?? SALARY_MODE_OPTIONS[0]
  );
}

export interface PrimarySalaryInfo {
  value: number;
  minValue: number;
  maxValue: number;
  displayText: string;
  compactRangeText: string;
  isOfficial: boolean;
  label: string;
  shortBadge: '公式' | '推定';
  estimatedBreakdown: EstimatedSalaryBreakdown;
}

export function isOfficialSalary(company: SierCompany): boolean {
  const audit = getSalaryAudit(company);
  if (audit) return audit.status === 'official';
  return company.salarySource !== '公開・口コミ推定';
}

export function getOfficialSourceLabel(company: SierCompany): string {
  const audit = getSalaryAudit(company);
  if (audit) {
    if (audit.status === 'official') {
      return audit.officialSourceLabel
        ? `公式公表（${audit.officialSourceLabel}）`
        : '公式公表値';
    }
    return `個別精査推定（${audit.estimationMethodShort}）`;
  }
  if (company.officialSalarySourceNote) {
    return `公式公表（${company.officialSalarySourceNote}）`;
  }
  if (company.salarySource === '有報公表ベース') {
    return '有報公表値（公式）';
  }
  if (company.salarySource === '公式公表（採用・人的資本等）') {
    return '公式公表（採用・人的資本データ等）';
  }
  return 'OpenMoney基準・年齢補正（未精査）';
}

/**
 * 公式平均年収（有報または採用・人的資本等の公式公表）がある企業は公式値を1点でメイン表示し、
 * 未公表企業は精査済み個別推定レンジ（または参考レンジ）をメイン表示する。
 */
export function getPrimarySalary(company: SierCompany): PrimarySalaryInfo {
  const audit = getSalaryAudit(company);
  const estimatedBreakdown = calcEstimatedAvgSalary(company);
  const isOfficial = isOfficialSalary(company);
  const value = audit
    ? audit.primarySalary
    : isOfficial
    ? company.avgSalary
    : estimatedBreakdown.estimatedSalary;
  const minValue = audit
    ? audit.minSalary
    : isOfficial
    ? company.avgSalary
    : estimatedBreakdown.minSalary;
  const maxValue = audit
    ? audit.maxSalary
    : isOfficial
    ? company.avgSalary
    : estimatedBreakdown.maxSalary;

  return {
    value,
    minValue,
    maxValue,
    displayText: isOfficial
      ? `${value.toLocaleString()}万円`
      : `${minValue.toLocaleString()}〜${maxValue.toLocaleString()}万円`,
    compactRangeText: isOfficial
      ? `${value.toLocaleString()}`
      : `${minValue}〜${maxValue}`,
    isOfficial,
    label: isOfficial ? '公式平均年収' : '推定平均年収（参考レンジ）',
    shortBadge: isOfficial ? '公式' : '推定',
    estimatedBreakdown,
  };
}

export interface SalaryCredibilityInfo {
  rank: '最高（公式公表）' | '高' | '中' | '低（参考幅）';
  stars: number; // 1-5
  badgeClass: string;
  sampleCount: number | null;
  ageGap: number;
  uncertaintyPct: number;
  summary: string;
  detail: string;
  isAudited?: boolean;
}

export function getEstimatedSampleCount(company: SierCompany): number {
  const audit = getSalaryAudit(company);
  if (audit && typeof audit.reviewSampleCount === 'number') {
    return audit.reviewSampleCount;
  }
  if (typeof company.reviewSampleCount === 'number') {
    return company.reviewSampleCount;
  }
  // 従業員規模と社歴から口コミ年収サンプル件数の目安を推定（未精査企業用フォールバック）
  const emp = company.employees;
  const recentFactor = company.founded >= 2021 ? 0.45 : 1.0;
  let base = 80;
  if (emp >= 50000) base = 1800;
  else if (emp >= 15000) base = 950;
  else if (emp >= 8000) base = 520;
  else if (emp >= 4000) base = 320;
  else if (emp >= 2000) base = 210;
  else if (emp >= 1200) base = 140;
  else if (emp >= 700) base = 95;
  else base = 60;
  return Math.max(25, Math.round((base * recentFactor) / 5) * 5);
}

export function getSalaryCredibility(
  company: SierCompany
): SalaryCredibilityInfo {
  const audit = getSalaryAudit(company);
  const est = calcEstimatedAvgSalary(company);

  if (audit) {
    const rankMeta: Record<
      AuditedSalaryRecord['credibilityRank'],
      { stars: number; badgeClass: string }
    > = {
      '最高（公式公表）': {
        stars: 5,
        badgeClass: 'border-[#162B4D] bg-[#162B4D] text-white',
      },
      高: {
        stars: 4,
        badgeClass: 'border-[#1E3A5F]/25 bg-[#EEF2F7] text-[#162B4D]',
      },
      中: {
        stars: 3,
        badgeClass: 'border-slate-300 bg-slate-100 text-slate-700',
      },
      '低（参考幅）': {
        stars: 2,
        badgeClass: 'border-slate-300 bg-white text-slate-500',
      },
    };
    const meta = rankMeta[audit.credibilityRank];
    return {
      rank: audit.credibilityRank,
      stars: meta.stars,
      badgeClass: meta.badgeClass,
      sampleCount: audit.reviewSampleCount,
      ageGap: est.ageGap,
      uncertaintyPct: est.uncertaintyPct,
      summary: audit.credibilitySummary,
      detail: audit.credibilityDetail,
      isAudited: true,
    };
  }

  const sampleCount = getEstimatedSampleCount(company);

  if (isOfficialSalary(company)) {
    const sourceText = company.officialSalarySourceNote
      ? `公式公表データ（${company.officialSalarySourceNote}）`
      : '有価証券報告書等の公式公表値';
    return {
      rank: '最高（公式公表）',
      stars: 5,
      badgeClass: 'border-[#162B4D] bg-[#162B4D] text-white',
      sampleCount,
      ageGap: est.ageGap,
      uncertaintyPct: 0,
      summary: `${sourceText}をメイン表示しています`,
      detail: `${sourceText}として平均年収（${company.avgSalary}万円／平均${company.avgAge.toFixed(
        1
      )}歳）が公式に開示されているため、信憑性は最高水準です。参考としてOpenMoney基準（${
        est.curve.shortLabel
      }カーブ）の参考レンジ（${est.minSalary}〜${est.maxSalary}万円）も併記しています。`,
    };
  }

  if (est.uncertaintyPct <= 6.8) {
    return {
      rank: '高',
      stars: 4,
      badgeClass: 'border-[#1E3A5F]/25 bg-[#EEF2F7] text-[#162B4D]',
      sampleCount,
      ageGap: est.ageGap,
      uncertaintyPct: est.uncertaintyPct,
      summary: `年齢差が小さく推定レンジ幅が比較的狭い（参考幅 ±${est.halfWidth}万円）`,
      detail: `非上場のため公式平均年収は未公表ですが、回答者平均（${company.reviewAvgAge.toFixed(
        1
      )}歳）と企業平均（${company.avgAge.toFixed(
        1
      )}歳）の差が比較的小さいため、参考幅（±${est.halfWidth}万円程度）を抑えた推定レンジとしています。`,
    };
  }

  if (est.uncertaintyPct <= 10.5) {
    return {
      rank: '中',
      stars: 3,
      badgeClass: 'border-slate-300 bg-slate-100 text-slate-700',
      sampleCount,
      ageGap: est.ageGap,
      uncertaintyPct: est.uncertaintyPct,
      summary: `標準的な推定目安（年齢差+${est.ageGap.toFixed(1)}歳／参考幅 ±${est.halfWidth}万円）`,
      detail: `口コミデータをもとに${est.curve.label}で換算していますが、回答者平均と企業平均に${est.ageGap.toFixed(
        1
      )}歳差があるため、±${est.halfWidth}万円程度のブレ幅を見込んだ参考レンジ（${
        est.minSalary
      }〜${est.maxSalary}万円）で参照してください。`,
    };
  }

  return {
    rank: '低（参考幅）',
    stars: 2,
    badgeClass: 'border-slate-300 bg-white text-slate-500',
    sampleCount,
    ageGap: est.ageGap,
    uncertaintyPct: est.uncertaintyPct,
    summary: `データ制約または年齢外挿幅が大きいため広めの参考レンジ（±${est.halfWidth}万円）`,
    detail: `非上場かつ年齢差（+${est.ageGap.toFixed(
      1
    )}歳）・統合再編直後などの要因からブレが大きくなりやすいため、広めの参考レンジ（${
      est.minSalary
    }〜${est.maxSalary}万円）で表示しています。説明会や採用要項での確認をおすすめします。`,
  };
}

export function getDisplaySalary(
  company: SierCompany,
  mode: SalaryMetricMode = 'primary'
): number {
  const fullAges = getSalaryByAgeFull(company);
  switch (mode) {
    case 'primary':
      return getPrimarySalary(company).value;
    case 'estimatedByCompanyAge':
      return calcEstimatedAvgSalary(company).estimatedSalary;
    case 'reviewEst':
      return getSalaryAudit(company)?.reviewEstSalary ?? company.reviewEstSalary;
    case 'age30':
      return fullAges.age30 ?? company.salaryByAge.age30;
    case 'age35':
      return fullAges.age35 ?? company.salaryByAge.age35;
    case 'age40':
      return fullAges.age40 ?? company.salaryByAge.age40;
    case 'official':
    default:
      return getSalaryAudit(company)?.primarySalary ?? company.avgSalary;
  }
}

export function getAgeBiasInsight(company: SierCompany): {
  tag: string;
  tone: 'young' | 'balanced' | 'senior';
  detail: string;
} {
  const avgAge = getCompanyAvgAgeNumeric(company);
  if (avgAge === null) {
    return {
      tag: '平均年齢 未確認',
      tone: 'balanced',
      detail:
        '全社員の平均年齢が公式に非公開（未確認）のため、年齢構成による偏りを正確に測ることができません。推定レンジにはその不確実性を織り込んでいます。',
    };
  }
  if (avgAge <= 36.5) {
    return {
      tag: `平均年齢が若め（${avgAge.toFixed(1)}歳）`,
      tone: 'young',
      detail: `社員の平均年齢が${avgAge.toFixed(
        1
      )}歳と業界平均より若いため、公表・推定平均年収の額面以上に同年齢ベースでの給与水準や若年構成の影響を意識して比較する必要があります。`,
    };
  }
  if (avgAge >= 42.0) {
    return {
      tag: `平均年齢が高め（${avgAge.toFixed(1)}歳）`,
      tone: 'senior',
      detail: `社員の平均年齢が${avgAge.toFixed(
        1
      )}歳と高めのため、全社平均年収と20〜30代中心の口コミ回答平均には差が出やすくなります。`,
    };
  }
  return {
    tag: `平均年齢は標準的（${avgAge.toFixed(1)}歳）`,
    tone: 'balanced',
    detail: `社員の平均年齢が${avgAge.toFixed(
      1
    )}歳とSIer業界の標準圏にあり、全社平均と35〜40歳水準の乖離は比較的小さめです。`,
  };
}

export const REMOTE_LEVELS: RemoteWorkLevel[] = [
  'フルリモート可',
  'ハイブリッド中心',
  '出社・客先多め',
];

export const BUSINESS_MODELS: BusinessModel[] = [
  '元請け・大規模SI',
  'コンサル〜開発一貫',
  '自社製品・パッケージ強み',
  'マルチベンダー・インフラ強み',
  'グループ基盤・専門特化',
];

export function getOverallScore(company: SierCompany): number {
  const vals = Object.values(company.scores);
  const sum = vals.reduce((acc, v) => acc + v, 0);
  return Math.round((sum / vals.length) * 10) / 10;
}

export function formatRevenue(okuYen: number): string {
  if (okuYen >= 10000) {
    return `${(okuYen / 10000).toFixed(2)}兆円`;
  }
  return `${okuYen.toLocaleString()}億円`;
}

export function formatEmployees(count: number): string {
  if (count >= 10000) {
    return `${(count / 10000).toFixed(1)}万人`;
  }
  return `${count.toLocaleString()}名`;
}

export function countActiveFilters(filter: FilterState): number {
  let count = 0;
  if (filter.query.trim()) count++;
  count += filter.industries.length;
  count += filter.categories.length;
  count += filter.domains.length;
  count += filter.remoteLevels.length;
  count += filter.businessModels.length;
  count += filter.workLocations.length;
  count += filter.housingLevels.length;
  count += filter.difficultyRanks.length;
  if (filter.minHiring > 0) count++;
  if (filter.nttGroupOnly) count++;
  count += filter.sierSubTags.length;
  if (filter.tokyoHighOnly) count++;
  count += filter.placementTypes.length;
  if (filter.minSalary > DEFAULT_FILTER_STATE.minSalary) count++;
  if (filter.maxOvertime < DEFAULT_FILTER_STATE.maxOvertime) count++;
  if (filter.minPaidLeave > DEFAULT_FILTER_STATE.minPaidLeave) count++;
  return count;
}

export function filterAndSortCompanies(
  companies: SierCompany[],
  filter: FilterState,
  salaryMode: SalaryMetricMode = 'primary'
): SierCompany[] {
  const q = filter.query.trim().toLowerCase();

  const filtered = companies.filter((c) => {
    if (filter.nttGroupOnly && !isNttGroupCompany(c)) {
      return false;
    }

    if (filter.sierSubTags.length > 0) {
      const tags = getSierSubTags(c);
      if (!filter.sierSubTags.some((t) => tags.includes(t))) return false;
    }

    if (filter.tokyoHighOnly && !isTokyoHighLikelihood(c)) {
      return false;
    }

    if (
      filter.placementTypes.length > 0 &&
      !filter.placementTypes.includes(getPlacementInfo(c).type)
    ) {
      return false;
    }

    if (q) {
      const searchable = [
        c.name,
        c.shortName,
        c.englishName,
        c.category,
        c.subCategory,
        c.parentGroup,
        c.summary,
        c.businessModel,
        c.workLocationDetail,
        c.housingAllowanceDetail,
        c.difficultyNote,
        ...c.workLocations,
        ...c.strengthDomains,
        ...c.careerPaths,
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(q)) return false;
    }

    if (
      filter.industries.length > 0 &&
      !filter.industries.includes(getCompanyIndustry(c))
    ) {
      return false;
    }

    if (
      filter.categories.length > 0 &&
      !filter.categories.includes(c.category)
    ) {
      return false;
    }

    if (
      filter.domains.length > 0 &&
      !filter.domains.every((d) => c.strengthDomains.includes(d))
    ) {
      return false;
    }

    if (
      filter.remoteLevels.length > 0 &&
      !filter.remoteLevels.includes(c.remoteWorkLevel)
    ) {
      return false;
    }

    if (
      filter.businessModels.length > 0 &&
      !filter.businessModels.includes(c.businessModel)
    ) {
      return false;
    }

    if (
      filter.workLocations.length > 0 &&
      !filter.workLocations.some((loc) => c.workLocations.includes(loc))
    ) {
      return false;
    }

    if (
      filter.housingLevels.length > 0 &&
      !filter.housingLevels.includes(c.housingAllowanceLevel)
    ) {
      return false;
    }

    if (
      filter.difficultyRanks.length > 0 &&
      !filter.difficultyRanks.includes(c.difficultyRank)
    ) {
      return false;
    }

    if (filter.minHiring > 0 && c.annualHiring < filter.minHiring) {
      return false;
    }

    if (getDisplaySalary(c, salaryMode) < filter.minSalary) return false;
    if (
      filter.maxOvertime < DEFAULT_FILTER_STATE.maxOvertime &&
      c.overtimeHours > filter.maxOvertime
    ) {
      return false;
    }
    if (
      filter.minPaidLeave > DEFAULT_FILTER_STATE.minPaidLeave &&
      c.paidLeaveRate < filter.minPaidLeave
    ) {
      return false;
    }

    return true;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    switch (filter.sortBy) {
      case 'salary_desc':
        return (
          getDisplaySalary(b, salaryMode) - getDisplaySalary(a, salaryMode) ||
          b.avgSalary - a.avgSalary
        );
      case 'revenue_desc':
        return b.revenue - a.revenue;
      case 'overtime_asc':
        return (
          a.overtimeHours - b.overtimeHours || b.paidLeaveRate - a.paidLeaveRate
        );
      case 'paidLeave_desc':
        return (
          b.paidLeaveRate - a.paidLeaveRate || a.overtimeHours - b.overtimeHours
        );
      case 'upstream_desc':
        return (
          b.scores.upstream - a.scores.upstream ||
          getDisplaySalary(b, salaryMode) - getDisplaySalary(a, salaryMode)
        );
      case 'hiring_desc':
        return b.annualHiring - a.annualHiring || b.employees - a.employees;
      case 'difficulty_desc':
        return (
          b.difficultyScore - a.difficultyScore ||
          getDisplaySalary(b, salaryMode) - getDisplaySalary(a, salaryMode)
        );
      case 'difficulty_asc':
        return (
          a.difficultyScore - b.difficultyScore ||
          getDisplaySalary(b, salaryMode) - getDisplaySalary(a, salaryMode)
        );
      case 'name_asc':
        return a.name.localeCompare(b.name, 'ja');
      case 'balanced':
      default:
        return (
          getOverallScore(b) - getOverallScore(a) ||
          getDisplaySalary(b, salaryMode) - getDisplaySalary(a, salaryMode)
        );
    }
  });

  return sorted;
}
