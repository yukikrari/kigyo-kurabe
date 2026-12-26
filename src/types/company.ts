export type IndustryGroup =
  | 'SIer'
  | 'IT・Web・SaaS'
  | '通信・インフラ'
  | '鉄道・交通'
  | 'メーカー'
  | 'カード・決済'
  | '金融（IT職）';

export type SierCategory =
  | 'メーカー系'
  | 'ユーザー系'
  | '独立系'
  | '外資・コンサル系'
  | '通信・インフラ系'
  | 'その他IT・自社系'
  | '鉄道・鉄道IT'
  | 'メーカー（本体）'
  | 'カード・決済'
  | '金融（IT職）';

export type RemoteWorkLevel =
  | 'フルリモート可'
  | 'ハイブリッド中心'
  | '出社・客先多め';

export type BusinessModel =
  | '元請け・大規模SI'
  | 'コンサル〜開発一貫'
  | '自社製品・パッケージ強み'
  | 'マルチベンダー・インフラ強み'
  | 'グループ基盤・専門特化';

export type SalarySource =
  | '有報公表ベース'
  | '公式公表（採用・人的資本等）'
  | '公開・口コミ推定';

export type SalaryMetricMode =
  | 'primary'
  | 'estimatedByCompanyAge'
  | 'official'
  | 'reviewEst'
  | 'age30'
  | 'age35'
  | 'age40';

export type WorkLocationArea =
  | '東京・首都圏'
  | '関西（大阪等）'
  | '東海（名古屋等）'
  | '九州・福岡'
  | '全国・地方拠点'
  | '海外拠点あり';

export type HousingAllowanceLevel =
  | '手厚い（5万〜/寮完備）'
  | '標準あり（2〜5万円目安）'
  | '条件付き・少額/給与込み';

export type DifficultyRank = 'SS' | 'S' | 'A+' | 'A' | 'B+';

export type PlacementType =
  | '首都圏中心'
  | '都市部中心'
  | '特定エリア中心'
  | '全国・製作所あり';

export type TokyoLikelihood = 'high' | 'medium' | 'low';

export type SierSubTag = '金融系' | '保険系';

export type HiringScale =
  | '大量採用（300名〜）'
  | '中規模（100〜299名）'
  | '少数精鋭（〜99名）';

export interface SalaryByAge {
  age25?: number | null; // 25歳時点の推定年収 (万円)
  age30: number; // 30歳時点の推定年収 (万円)
  age35: number; // 35歳時点の推定年収 (万円)
  age40: number; // 40歳時点の推定年収 (万円)
  age45?: number | null; // 45歳時点の推定年収 (万円)
  age50?: number | null; // 50歳時点の推定年収 (万円)
}

export interface AuditedSalaryByAge {
  age25: number | null;
  age30: number | null;
  age35: number | null;
  age40: number | null;
  age45: number | null;
  age50: number | null;
  basisNote: string;
}

export interface AuditedSourceLink {
  label: string;
  url?: string;
}

export interface AuditedSalaryRecord {
  status: 'official' | 'estimated';
  officialSourceLabel?: string;
  primarySalary: number;
  minSalary: number;
  maxSalary: number;
  companyAvgAge: number | null;
  companyAvgAgeNote: string;
  reviewEstSalary: number | null;
  reviewAvgAge: number | null;
  reviewSampleCount: number | null;
  reviewSummary: string;
  estimationMethodShort: string;
  estimationMethodDetail: string;
  credibilityRank: '最高（公式公表）' | '高' | '中' | '低（参考幅）';
  credibilitySummary: string;
  credibilityDetail: string;
  salaryByAge: AuditedSalaryByAge;
  corporateNote?: string;
  dataYear: string;
  auditedAt: string;
  sources: AuditedSourceLink[];
  unconfirmedItems: string[];
}

export interface CompanyScores {
  salary: number;     // 給与水準 (1-5)
  wlb: number;        // 働きやすさ・WLB (1-5)
  upstream: number;   // 上流・企画力 (1-5)
  tech: number;       // 技術・DX推進 (1-5)
  stability: number;  // 安定性・顧客基盤 (1-5)
  growth: number;     // 成長・裁量環境 (1-5)
}

export interface SierCompany {
  id: string;
  name: string;
  shortName: string;
  englishName: string;
  ticker: string;
  industry?: IndustryGroup;
  category: SierCategory;
  subCategory: string;
  parentGroup: string;
  founded: number;
  hq: string;
  avgSalary: number;        // 公表/総合目安 平均年収 (万円)
  avgAge: number;           // 企業の平均年齢 (歳)
  salarySource: SalarySource;
  officialSalarySourceNote?: string; // 非上場等の公式公表元メモ（マイナビ公式・人的資本レポート等）
  reviewEstSalary: number;  // OpenWork / OpenMoney等の口コミサイト公表平均年収 (万円・補正前)
  reviewAvgAge: number;     // 口コミ回答者の平均年齢目安 (歳)
  reviewSampleCount?: number; // 口コミ年収サンプル件数の目安 (件)
  salaryByAge: SalaryByAge; // 年齢別 推定年収 (30/35/40歳)
  workLocations: WorkLocationArea[];
  workLocationDetail: string;
  housingAllowanceLevel: HousingAllowanceLevel;
  housingAllowanceDetail: string;
  annualHiring: number;     // 新卒年間採用人数目安 (名)
  difficultyRank: DifficultyRank;
  difficultyScore: number;  // 1.0 - 5.0
  difficultyNote: string;
  revenue: number;          // 億円 (連結/関連事業規模目安)
  employees: number;        // 人 (目安)
  overtimeHours: number;    // 月平均残業時間 (h)
  paidLeaveRate: number;    // 有給取得率 (%)
  remoteWorkLevel: RemoteWorkLevel;
  newGradSalary: number;    // 大卒初任給目安 (万円/月)
  englishNeed: number;      // 1-5
  strengthDomains: string[];
  businessModel: BusinessModel;
  scores: CompanyScores;
  summary: string;
  strengths: string[];
  cautions: string[];
  recommendedFor: string[];
  careerPaths: string[];
  officialUrl: string;
  defaultSelectionStatus?: string;
}

export interface LineageGuide {
  category: SierCategory;
  tagline: string;
  description: string;
  characteristics: string[];
  pros: string[];
  cons: string[];
  fitFor: string;
  accentHex: string;
}

export interface ComparisonPreset {
  id: string;
  title: string;
  subtitle: string;
  companyIds: string[];
}

export type SortKey =
  | 'balanced'
  | 'salary_desc'
  | 'revenue_desc'
  | 'overtime_asc'
  | 'paidLeave_desc'
  | 'upstream_desc'
  | 'hiring_desc'
  | 'difficulty_desc'
  | 'difficulty_asc'
  | 'name_asc';

export interface FilterState {
  query: string;
  industries: IndustryGroup[];
  categories: SierCategory[];
  domains: string[];
  remoteLevels: RemoteWorkLevel[];
  businessModels: BusinessModel[];
  workLocations: WorkLocationArea[];
  housingLevels: HousingAllowanceLevel[];
  difficultyRanks: DifficultyRank[];
  minHiring: number;
  nttGroupOnly: boolean;
  sierSubTags: SierSubTag[];
  tokyoHighOnly: boolean;
  placementTypes: PlacementType[];
  minSalary: number;
  maxOvertime: number;
  minPaidLeave: number;
  sortBy: SortKey;
}
