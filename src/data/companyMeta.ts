import type { PlacementType, SierSubTag, TokyoLikelihood } from '../types/company';

export interface CompanyPlacementMeta {
  type: PlacementType;
  tokyoLikelihood: TokyoLikelihood;
  shortLabel: string;
  note?: string;
}

/**
 * 金融系SIer（銀行・証券・信託・決済・系統金融・リース等）
 */
export const FINANCE_SIER_IDS = new Set<string>([
  'nri',
  'dir',
  'jri',
  'mizuho-rt',
  'muit',
  'musk',
  'mus-is',
  'mri-dcs',
  'sakura-is',
  'nochu-info',
  'orix-sys',
  'jsol',
  'nttdata-ft',
  'nttdata-force',
  'nttdata-frontier',
  'tis',
  'cardnet',
  'nttdata-luweave',
  'resona-digital-i',
  'ags',
  'simplex',
  'iwi',
]);

/**
 * 保険系SIer（生命保険・損害保険）
 */
export const INSURANCE_SIER_IDS = new Set<string>([
  'tokiomarine-sys',
  'msad-systems',
  'sompo-systems',
  'nissay-it',
  'dl-techx',
  'mytecno',
  'slc',
  'kampo-ss',
]);

export function getSierSubTagsById(id: string): SierSubTag[] {
  const tags: SierSubTag[] = [];
  if (FINANCE_SIER_IDS.has(id)) tags.push('金融系');
  if (INSURANCE_SIER_IDS.has(id)) tags.push('保険系');
  return tags;
}

/**
 * 理系・技術職ベースでの実配属傾向マップ
 * （本社所在地ではなく、実際に配属・異動しやすい拠点と地方製作所/全国転勤リスクを反映）
 */
export const COMPANY_PLACEMENT_META: Record<string, CompanyPlacementMeta> = {
  // ===== メーカー（本体） =====
  'mitsubishi-electric': {
    type: '全国・製作所あり',
    tokyoLikelihood: 'low',
    shortLabel: '全国製作所（鎌倉・兵庫等）',
    note: '本社は丸の内ですが、理系技術職は鎌倉・尼崎・神戸・名古屋・姫路・福岡など各地の製作所・研究所配属が中心です。',
  },
  'fuji-electric': {
    type: '全国・製作所あり',
    tokyoLikelihood: 'low',
    shortLabel: '製作所中心（三重・長野・川崎）',
    note: '本社は大崎ですが、理系技術職は日野・川崎のほか三重・長野（松本）・山梨・千葉などの製作所配属が多くなります。',
  },
  subaru: {
    type: '全国・製作所あり',
    tokyoLikelihood: 'medium',
    shortLabel: '群馬（太田）・三鷹・渋谷',
    note: '渋谷のAI拠点（SUBARU Lab）や三鷹もありますが、車両開発の主拠点は群馬県太田市で地方勤務の可能性が高いです。',
  },
  canon: {
    type: '全国・製作所あり',
    tokyoLikelihood: 'medium',
    shortLabel: '首都圏・宇都宮・大分等',
    note: '下丸子・川崎・平塚の首都圏拠点が厚い一方、半導体露光装置（宇都宮）やカメラ（大分等）の事業所配属もあります。',
  },
  ricoh: {
    type: '全国・製作所あり',
    tokyoLikelihood: 'medium',
    shortLabel: '首都圏・静岡等',
    note: '大森・品川・海老名・新横浜の首都圏R&Dが中心ですが、一部静岡等の事業拠点への配属可能性があります。',
  },
  oki: {
    type: '全国・製作所あり',
    tokyoLikelihood: 'medium',
    shortLabel: '首都圏・高崎・静岡等',
    note: '虎ノ門・芝浦・蕨の首都圏拠点に加え、群馬（高崎）・静岡・福島などの開発/生産拠点への配属があります。',
  },
  'panasonic-connect': {
    type: '都市部中心',
    tokyoLikelihood: 'medium',
    shortLabel: '東京・横浜・大阪・福岡',
    note: '汐留本社・横浜に加え、事業部門により大阪（門真等）や福岡の開発拠点への配属可能性があります。',
  },
  denso: {
    type: '特定エリア中心',
    tokyoLikelihood: 'low',
    shortLabel: '愛知（刈谷）中心・東京',
    note: '品川・羽田のソフト拠点もありますが、理系職の大多数は愛知県（刈谷本社・名古屋周辺）配属になります。',
  },
  'seiko-epson': {
    type: '特定エリア中心',
    tokyoLikelihood: 'low',
    shortLabel: '長野（諏訪）中心・東京',
    note: '研究開発・設計の主力拠点は長野県（諏訪・塩尻・松本）であり、東京配属は限定的です。',
  },
  omron: {
    type: '特定エリア中心',
    tokyoLikelihood: 'low',
    shortLabel: '京都・滋賀中心・東京',
    note: '京都本社・京阪奈・草津（滋賀）など関西圏の開発拠点が主軸です。',
  },
  murata: {
    type: '特定エリア中心',
    tokyoLikelihood: 'low',
    shortLabel: '京都・滋賀・横浜等',
    note: '横浜みなとみらい拠点もありますが、理系職は京都・滋賀・北陸など関西/工場拠点の比率が高めです。',
  },

  // ===== 鉄道・鉄道IT =====
  'jr-east': {
    type: '全国・製作所あり',
    tokyoLikelihood: 'medium',
    shortLabel: '首都圏・東日本エリア全域',
    note: '総合職・IT系は東京圏中心になりやすい一方、東日本エリア（仙台・新潟等）への異動・地方勤務があります。',
  },
  'jr-west': {
    type: '特定エリア中心',
    tokyoLikelihood: 'low',
    shortLabel: '大阪中心・西日本エリア',
    note: '本社は大阪。近畿・北陸・中国・博多など西日本エリアでの勤務になります。',
  },
  'tokyo-metro': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京限定（転勤なし）',
    note: '都内沿線エリア限定のため、全国転勤の心配はありません。',
  },
  'jr-system': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（代々木・国立）中心',
  },
  jeis: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京・大宮中心（一部東日本）',
  },
  'jr-west-its': {
    type: '特定エリア中心',
    tokyoLikelihood: 'low',
    shortLabel: '大阪（新大阪）限定中心',
  },
  'jr-central-jtis': {
    type: '特定エリア中心',
    tokyoLikelihood: 'low',
    shortLabel: '名古屋中心・東京',
  },
  'jr-kyushu-ss': {
    type: '特定エリア中心',
    tokyoLikelihood: 'low',
    shortLabel: '福岡（博多）限定中心',
  },
  'itec-hankyu-hanshin': {
    type: '特定エリア中心',
    tokyoLikelihood: 'low',
    shortLabel: '大阪（梅田）中心・東京',
  },

  // ===== 通信・インフラ =====
  'ntt-east': {
    type: '全国・製作所あり',
    tokyoLikelihood: 'low',
    shortLabel: '東日本17都道県（異動あり）',
    note: '東京本社だけでなく、北海道・東北・甲信越・北関東など東日本各地への支店配属・転勤があります。',
  },
  'ntt-east-group': {
    type: '全国・製作所あり',
    tokyoLikelihood: 'low',
    shortLabel: '東日本17都道県（地域配属）',
  },
  'ntt-me': {
    type: '全国・製作所あり',
    tokyoLikelihood: 'low',
    shortLabel: '東日本17都道県（現場拠点）',
  },
  'ntt-west': {
    type: '特定エリア中心',
    tokyoLikelihood: 'low',
    shortLabel: '大阪中心・西日本30府県',
  },
  optage: {
    type: '特定エリア中心',
    tokyoLikelihood: 'low',
    shortLabel: '大阪（京橋）中心・東京',
  },
  'docomo-cs': {
    type: '全国・製作所あり',
    tokyoLikelihood: 'medium',
    shortLabel: '関東甲信越（1都9県）',
    note: '東京・首都圏だけでなく、茨城・栃木・群馬・山梨・長野・新潟の支店配属もあります。',
  },
  'kddi-eng': {
    type: '全国・製作所あり',
    tokyoLikelihood: 'low',
    shortLabel: '全国通信拠点（異動あり）',
  },
  'ntt-docomo': {
    type: '都市部中心',
    tokyoLikelihood: 'medium',
    shortLabel: '東京中心（全国支社あり）',
  },
  kddi: {
    type: '都市部中心',
    tokyoLikelihood: 'medium',
    shortLabel: '東京（高輪）中心・全国支社',
  },
  softbank: {
    type: '都市部中心',
    tokyoLikelihood: 'medium',
    shortLabel: '東京（竹芝）中心・全国拠点',
  },
  jcom: {
    type: '都市部中心',
    tokyoLikelihood: 'medium',
    shortLabel: '東京中心・全国エリア局',
  },

  // ===== メーカー系SIer =====
  fujitsu: {
    type: '都市部中心',
    tokyoLikelihood: 'medium',
    shortLabel: '東京・川崎中心（全国拠点）',
  },
  nec: {
    type: '都市部中心',
    tokyoLikelihood: 'medium',
    shortLabel: '東京・府中・玉川中心',
  },
  hitachi: {
    type: '都市部中心',
    tokyoLikelihood: 'medium',
    shortLabel: '東京・横浜中心（全国拠点）',
  },
  'toshiba-ds': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '川崎・府中中心（一部支社）',
  },
  'toshiba-tsys': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '川崎・府中中心（関西/東海）',
  },
  'hitachi-solutions': {
    type: '都市部中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京・横浜中心（フルリモート可）',
  },
  'hitachi-solutions-create': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（品川）・神奈川中心',
  },
  'hitachi-systems': {
    type: '全国・製作所あり',
    tokyoLikelihood: 'medium',
    shortLabel: '東京中心・全国約300拠点',
    note: '大崎本社が多い一方、保守・インフラ系職種は全国約300拠点への配属可能性があります。',
  },
  'hitachi-systems-es': {
    type: '全国・製作所あり',
    tokyoLikelihood: 'medium',
    shortLabel: '横浜・東京中心・全国拠点',
  },
  'hitachi-social': {
    type: '全国・製作所あり',
    tokyoLikelihood: 'medium',
    shortLabel: '東京中心・全国支社展開',
  },
  'nec-solution-innovators': {
    type: '全国・製作所あり',
    tokyoLikelihood: 'medium',
    shortLabel: '東京中心・全国47都道府県網',
    note: 'フルリモート浸透していますが、地域事業部採用など全国拠点での勤務枠も大きいです。',
  },
  'nec-nexsolutions': {
    type: '全国・製作所あり',
    tokyoLikelihood: 'medium',
    shortLabel: '東京中心・全国支社あり',
  },
  nesic: {
    type: '全国・製作所あり',
    tokyoLikelihood: 'medium',
    shortLabel: '東京中心・全国400拠点網',
  },
  mdis: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京・鎌倉中心（一部支社）',
  },
  'melco-di': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（丸の内・三田）・鎌倉',
  },
  'canon-its': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（品川・天王洲）中心',
  },

  // ===== ユーザー系（非首都圏・全国拠点など特記事項ある企業） =====
  'nttdata-kansai': {
    type: '特定エリア中心',
    tokyoLikelihood: 'low',
    shortLabel: '大阪中心（転勤ほぼなし）',
  },
  'nttdata-cs': {
    type: '全国・製作所あり',
    tokyoLikelihood: 'low',
    shortLabel: '全国約189拠点（CE/保守）',
    note: '全国のオンサイト保守・データセンタ運用を担うため、地方拠点配属の可能性が高いです。',
  },
  'ntt-docomo-solutions': {
    type: '都市部中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（品川・幕張）中心',
  },
  'ntt-at': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '新宿・武蔵野・川崎・厚木中心',
  },
  'ntt-technocross': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '横浜・品川中心（リモート可）',
  },
  'nttdata-mse': {
    type: '都市部中心',
    tokyoLikelihood: 'high',
    shortLabel: '横浜（みなとみらい）中心',
  },
  'nttdata-force': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '新横浜・首都圏限定中心',
  },
  'nttdata-sms': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（豊洲）中心',
  },
  'nttdata-frontier': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（品川・豊洲）中心',
  },
  'nttdata-bizsys': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（品川・大崎）中心',
  },
  'nttdata-wave': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（千駄ヶ谷）中心',
  },
  'nttdata-intellilink': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（月島・豊洲）中心',
  },
  'nttdata-ft': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（豊洲・品川）中心',
  },
  'nttdata-ccs': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（品川シーサイド）中心',
  },
  'nttdata-i': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（新宿・豊洲）中心',
  },
  toyotasystems: {
    type: '特定エリア中心',
    tokyoLikelihood: 'low',
    shortLabel: '愛知（名古屋・豊田）中心',
    note: '東京拠点も拡大中ですが、トヨタグループ向けの中核は愛知県（名古屋・豊田等）です。',
  },
  'tt-systems': {
    type: '特定エリア中心',
    tokyoLikelihood: 'low',
    shortLabel: '名古屋中心・東京（品川）',
  },
  'ogis-ri': {
    type: '特定エリア中心',
    tokyoLikelihood: 'low',
    shortLabel: '大阪中心・東京（品川）',
  },
  'sei-info': {
    type: '特定エリア中心',
    tokyoLikelihood: 'low',
    shortLabel: '大阪（新大阪）中心・東京',
  },
  slc: {
    type: '特定エリア中心',
    tokyoLikelihood: 'medium',
    shortLabel: '大阪・東京（2大拠点）',
  },
  'jfe-systems': {
    type: '全国・製作所あり',
    tokyoLikelihood: 'medium',
    shortLabel: '首都圏・倉敷・福山等',
    note: '芝浦・川崎・千葉のほか、製鉄所のある岡山（倉敷）・広島（福山）などへの配属があります。',
  },
  nssol: {
    type: '都市部中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京中心（一部製鉄所拠点）',
  },
  'nssol-group': {
    type: '全国・製作所あり',
    tokyoLikelihood: 'medium',
    shortLabel: '東京＋全国地域子会社網',
  },
  'yamato-sd': {
    type: '都市部中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（豊洲・羽田）中心',
  },
  'nochu-info': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（品川・大手町・府中）',
  },
  'orix-sys': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（浜松町）中心・大阪',
  },
  'intage-technosphere': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（西東京・秋葉原）中心',
  },
  'sompo-systems': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（立川・新宿・府中）',
  },
  'kampo-ss': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（品川・大手町）中心',
  },
  'mus-is': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（木場・大手町・豊洲）',
  },
  mytecno: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（東陽町・丸の内）',
  },
  'tokiomarine-sys': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（多摩・大手町）中心',
  },
  'msad-systems': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（新川・府中・多摩）中心',
  },
  'dl-techx': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（西新宿・豊洲）中心',
  },
  musk: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（芝浦・府中・丸の内）',
  },
  muit: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（芝浦・多摩・大手町）',
  },
  dir: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（木場・丸の内）中心',
  },
  'mizuho-rt': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（竹橋・品川・豊洲）',
  },
  'sakura-is': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（白金高輪）中心・大阪',
  },
  jri: {
    type: '都市部中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（大崎・品川）・大阪',
  },
  'nissay-it': {
    type: '都市部中心',
    tokyoLikelihood: 'medium',
    shortLabel: '東京（蒲田）・大阪（2拠点）',
  },
  'nri-netcom': {
    type: '都市部中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京・横浜・大阪（リモート可）',
  },
  'dentsusoken-tech': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（品川）中心',
  },

  // ===== 独立系 / 外資 / SaaS / その他IT =====
  otsuka: {
    type: '全国・製作所あり',
    tokyoLikelihood: 'medium',
    shortLabel: '東京中心・全国主要都市',
    note: '首都圏比率は高いですが、全国の営業拠点・支社への配属・転勤があります。',
  },
  uniadex: {
    type: '全国・製作所あり',
    tokyoLikelihood: 'medium',
    shortLabel: '東京（豊洲）・全国180拠点',
  },
  'ctc-tech': {
    type: '全国・製作所あり',
    tokyoLikelihood: 'medium',
    shortLabel: '東京中心・全国100拠点',
  },
  'ricoh-japan': {
    type: '全国・製作所あり',
    tokyoLikelihood: 'low',
    shortLabel: '全国47都道府県（地域配属）',
    note: '全国47都道府県に支社・営業所を展開しており、勤務エリア確認が必須です。',
  },
  jast: {
    type: '都市部中心',
    tokyoLikelihood: 'medium',
    shortLabel: '大阪・東京（2本社制）',
  },
  citycom: {
    type: '都市部中心',
    tokyoLikelihood: 'medium',
    shortLabel: '大阪（北浜）・東京（新宿）',
  },
  sky: {
    type: '都市部中心',
    tokyoLikelihood: 'medium',
    shortLabel: '大阪・東京（2本社制）・全国',
  },
  future: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（大崎）中心',
  },
  'dentsu-digital': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（汐留）中心（リモート可）',
  },
  avanade: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（六本木）中心（リモート可）',
  },
  'tcs-japan': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（六本木）中心',
  },
  'dxc-japan': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京中心（フルリモート可）',
  },
  'hpe-japan': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京中心（フルリモート可）',
  },
  moneyforward: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（田町）中心',
  },
  freee: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（大崎）中心',
  },
  sansan: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（渋谷）中心',
  },
  'gmo-internet': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（渋谷）中心',
  },
  rakuten: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（二子玉川）中心',
  },
  'softcreate-hd': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（渋谷）中心',
  },
  baudroie: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（六本木・首都圏）中心',
  },
  cij: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '横浜・東京中心',
  },
  nid: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（晴海）・横浜中心',
  },
  // ===== 新規拡充 SIer 20社 =====
  nsd: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（神田）・首都圏中心',
    note: '大阪・名古屋・福岡等にも拠点がありますが、東京・首都圏案件の比率が高く客先常駐が多い構成です。',
  },
  comture: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（大崎）・首都圏中心',
  },
  systena: {
    type: '都市部中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（汐留）・横浜中心・他主要都市',
    note: '首都圏中心ですが大阪・名古屋・福岡等にも拠点があり、客先常駐比率が高めです。',
  },
  nsw: {
    type: '都市部中心',
    tokyoLikelihood: 'medium',
    shortLabel: '東京（渋谷）・横浜・山梨・大阪等',
    note: '渋谷本社・横浜が主軸ですが、組込み・デバイス系では山梨ITセンター・塩尻・名古屋・大阪等への配属可能性があります。',
  },
  techmatrix: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（品川）中心・原則転勤なし',
  },
  cac: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（日本橋箱崎町）中心・大阪等',
  },
  ines: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（日本橋）・横浜中心（自社内開発）',
  },
  ryoyu: {
    type: '全国・製作所あり',
    tokyoLikelihood: 'medium',
    shortLabel: '東京・名古屋・神戸・高砂等（製作所密着）',
    note: '東京本社のほか、三菱重工の主力製作所（名古屋・神戸・高砂・長崎等）に隣接する拠点配属・全国転勤の可能性があります（特にCAE解析・設計系）。',
  },
  'tepco-sys': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（門前仲町）中心・原則転勤なし',
  },
  'tg-inet': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（浜松町/新宿）・幕張限定',
    note: '首都圏3拠点（浜松町・新宿・幕張）に完全集約されており、全国転勤リスクはほぼありません。',
  },
  'ana-systems': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（羽田）・川崎中心',
  },
  'jal-digital': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（田町駅直結）中心・羽田/成田',
  },
  'sojitz-ti': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（麹町）中心・転勤選択制あり',
  },
  'panasonic-digital': {
    type: '都市部中心',
    tokyoLikelihood: 'medium',
    shortLabel: '大阪本社・東京（汐留）の2本社制',
    note: '大阪本社と東京本社の2本社制で関西（大阪）配属比率も高いため、希望勤務地のすり合わせが重要です。',
  },
  'fujitsu-japan': {
    type: '全国・製作所あり',
    tokyoLikelihood: 'medium',
    shortLabel: '川崎本社・全国支社（自治体/病院密着）',
    note: '2026年4月より自治体・医療・文教等の公共分野に特化しており、全国各支社・事業所への配属・転勤可能性があります。',
  },
  'fsas-tech': {
    type: '全国・製作所あり',
    tokyoLikelihood: 'medium',
    shortLabel: '川崎・武蔵小杉・全国拠点（CE/インフラ）',
    note: 'インフラ設計・ハード開発は首都圏が厚い一方、CE（保守・フィールド）職は札幌〜福岡の全国拠点配属があります。',
  },
  'melco-sw': {
    type: '全国・製作所あり',
    tokyoLikelihood: 'low',
    shortLabel: '全国製作所隣接（鎌倉・名古屋・伊丹・神戸等）',
    note: '本社は港区ですが、技術職は鎌倉・名古屋・稲沢・伊丹・神戸・姫路・長崎など三菱電機の各製作所隣接拠点への配属が中心です。',
  },
  'nec-comsys': {
    type: '都市部中心',
    tokyoLikelihood: 'medium',
    shortLabel: '東京・川崎（玉川）・我孫子・刈谷・全国8拠点',
    note: '首都圏（三田・玉川・我孫子）が厚いほか、刈谷（車載）・大阪・福岡など全国8拠点あり（初任配属確約コースあり）。',
  },
  'kyndryl-japan': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（六本木）中心・大阪/名古屋',
    note: '本体は東京（六本木ヒルズ）・大阪・名古屋中心ですが、子会社KJTS枠は全国拠点デリバリー配属となります。',
  },
  'capgemini-japan': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（虎ノ門）・つくば中心（一部札幌）',
  },

  // ===== カード・決済（12社） =====
  jcb: {
    type: '都市部中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（南青山・高田馬場）・大宮中心',
    note: 'IT・デジタルアサイン採用は主に東京のシステム本部各部署配属。基幹職は転勤あり／なし選択制。',
  },
  smcc: {
    type: '都市部中心',
    tokyoLikelihood: 'medium',
    shortLabel: '東京（豊洲）・大阪（今橋）の2本社制',
    note: 'システム・AI・データコースの初期配属は主に東京または大阪。就業地域限定制度あり。',
  },
  'mufg-nicos': {
    type: '都市部中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（秋葉原・本郷）中心・愛知/大阪/福岡',
    note: '新卒「システム・デジタルコース」の初期配属は原則東京限定。',
  },
  'rakuten-card': {
    type: '都市部中心',
    tokyoLikelihood: 'medium',
    shortLabel: '東京（南青山）・福岡・仙台・神戸・大阪',
  },
  saison: {
    type: '都市部中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（東池袋）中心・N/B/A選択制',
  },
  'epos-card': {
    type: '都市部中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（中野）中心・全国マルイ拠点',
  },
  'aeon-fs': {
    type: '都市部中心',
    tokyoLikelihood: 'medium',
    shortLabel: '東京（神田錦町）中心・全国/海外勤務あり',
  },
  orico: {
    type: '全国・製作所あり',
    tokyoLikelihood: 'medium',
    shortLabel: '東京（麹町）中心・全国各支店/センター',
    note: 'システム系ジョブコースは東京中心だが、総合職は全国異動可能性あり。',
  },
  jaccs: {
    type: '全国・製作所あり',
    tokyoLikelihood: 'medium',
    shortLabel: '東京（恵比寿）中心・全国各事業所',
    note: '全国転勤型と地域限定型（ホームタウン制度）の選択制。',
  },
  viewcard: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（大崎）限定中心・原則転勤なし',
  },
  'gmo-pg': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（渋谷フクラス）限定中心',
  },
  'sb-payment': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（竹芝）限定中心・テレワーク可',
  },

  // ===== 新規拡充 SIer 第2弾（20社） =====
  jbcc: {
    type: '都市部中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（八重洲）中心・大阪/名古屋/福岡',
  },
  'argo-graphics': {
    type: '都市部中心',
    tokyoLikelihood: 'medium',
    shortLabel: '東京（日本橋）・名古屋・大阪・広島等',
  },
  inet: {
    type: '都市部中心',
    tokyoLikelihood: 'high',
    shortLabel: '横浜（みなとみらい）中心・全国支店',
  },
  'focus-systems': {
    type: '都市部中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（五反田）・愛知・大阪（勤務地別採用）',
  },
  core: {
    type: '都市部中心',
    tokyoLikelihood: 'medium',
    shortLabel: '東京（三軒茶屋）・神奈川・全国12拠点',
  },
  ags: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '埼玉（浦和）・東京限定中心',
  },
  'saison-tech': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（赤坂）・大阪・名古屋',
  },
  totec: {
    type: '全国・製作所あり',
    tokyoLikelihood: 'medium',
    shortLabel: '名古屋・東京2本社＋中部/関東/近畿/九州',
  },
  'hitachi-isc': {
    type: '全国・製作所あり',
    tokyoLikelihood: 'medium',
    shortLabel: '東京（秋葉原）・茨城（日立/ひたちなか）・横浜',
    note: '秋葉原拠点が厚い一方、制御システム開発は茨城県（日立市大みか・ひたちなか）配属の可能性もあります。',
  },
  'nec-fielding': {
    type: '全国・製作所あり',
    tokyoLikelihood: 'medium',
    shortLabel: '東京（芝浦）中心・全国326拠点',
    note: '保守・インフラ系は全国326カ所のサービス拠点への配属・転勤可能性があります。',
  },
  fnet: {
    type: '都市部中心',
    tokyoLikelihood: 'high',
    shortLabel: '川崎（JR川崎タワー）中心・全国約30拠点',
  },
  'sony-gs': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（品川・ソニーシティ）・福岡',
  },
  'resona-digital-i': {
    type: '都市部中心',
    tokyoLikelihood: 'medium',
    shortLabel: '大阪（豊中）本社・東京（深川）',
  },
  'nyk-bs': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（茅場町）※2027/4横浜移転予定',
  },
  'chuden-cti': {
    type: '特定エリア中心',
    tokyoLikelihood: 'low',
    shortLabel: '名古屋中心・御前崎・東京',
    note: '中部電力向け中核のため勤務地の大多数は愛知県名古屋市周辺です。',
  },
  'fujifilm-ss': {
    type: '都市部中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（西新宿・板橋）中心・全国支社',
  },
  'nttdata-luweave': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（大手町）・川崎中心',
  },
  'nttdata-newson': {
    type: '都市部中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（田町/三田）中心・主要都市拠点',
  },
  'cognizant-japan': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（半蔵門）中心（フルリモート可）',
  },
  cardnet: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（新宿・大久保）中心',
  },
  deloitte: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（丸の内）中心・大阪/名古屋/福岡等（出張あり）',
    note: '新卒導入・配属の中心は東京（丸の内二重橋ビル）。プロジェクトにより全国・海外出張あり。',
  },
  eysc: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（日比谷）中心・大阪/京都/福岡',
    note: '新卒配属の中心は東京本社。福岡拠点は2026年11月に天神ビジネスセンターⅡへ拡張移転。',
  },
  'kpmg-consulting': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（大手町）中心・大阪/名古屋/京都/福岡',
    note: '初期配属の大半は東京本社（希望受理時は地方拠点）。案件により出張・常駐あり。',
  },
  'pwc-consulting': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（大手町）中心・大阪/名古屋/福岡',
    note: '新卒初期配属・導入研修は原則東京ベース。地方案件は出張・現地勤務になるケースあり。',
  },
  // ===== 4軸拡充（国内SIer 6・外資IT 6・通信系G 6・金融本体IT 6） =====
  simplex: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（虎ノ門・麻布台）※転勤基本なし',
  },
  terrasky: {
    type: '都市部中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（日本橋）・大阪・福岡・地方サテライト（希望選択制）',
  },
  classmethod: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: 'フルリモート中心（全国可）・東京（日比谷）等',
  },
  'ryobi-systems': {
    type: '特定エリア中心',
    tokyoLikelihood: 'medium',
    shortLabel: '岡山本社・東京（田町）・大阪・名古屋等',
    note: '岡山と東京の2本社体制。配属部門によっては岡山・中国エリア配属の可能性があります。',
  },
  'kobelco-sys': {
    type: '都市部中心',
    tokyoLikelihood: 'medium',
    shortLabel: '神戸本社・東京（高輪）・兵庫各所・広島等',
    note: '神戸製鋼向け事業が厚く、関西（神戸・加古川・高砂等）配属の可能性も高いです。',
  },
  iwi: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（茅場町）中心・函館（希望者のみ）',
  },
  'oracle-japan': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（北青山）中心・各支社',
  },
  'sap-japan': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（大手町）中心・大阪・名古屋（リモート可）',
  },
  'infosys-japan': {
    type: '都市部中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（大手町）・名古屋・大阪・客先',
  },
  'wipro-japan': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '横浜（みなとみらい）・大阪・都内客先',
  },
  'hcl-japan': {
    type: '都市部中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（赤坂）中心・国内客先（千歳等あり）',
  },
  'dell-japan': {
    type: '都市部中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（大手町）・川崎・大阪・名古屋・福岡・宮崎',
    note: '2025年3月より原則「週5日出社義務化（RTO）」へ移行済。',
  },
  'ntt-docomo-business': {
    type: '都市部中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（大手町）中心・全国/海外拠点',
  },
  'ntt-docomo-business-x': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（大崎）中心・島根Lab（転勤基本なし）',
  },
  lac: {
    type: '都市部中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（平河町/東陽町/秋葉原）・名古屋・大阪・福岡',
  },
  'kddi-iret': {
    type: '都市部中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（虎ノ門）・名古屋・大阪・博多（リモート83%）',
  },
  kag: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京（高輪ゲートウェイ）・全国サテライト（フルリモート可）',
  },
  qtnet: {
    type: '特定エリア中心',
    tokyoLikelihood: 'low',
    shortLabel: '福岡市中心・九州各県・東京支店',
    note: '九州電力系のため勤務地の大半は福岡・九州エリアです。',
  },
  'mufg-bank': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: 'IT枠は大半が東京（大手町/品川/中野等）・大阪少数',
  },
  smbc: {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: 'IT枠は初期原則東京（システム統括部等）・大阪あり',
  },
  'mizuho-bank': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: 'IT・AT枠は東京本部（大手町/丸の内等）中心',
  },
  'tokiomarine-nichido': {
    type: '首都圏中心',
    tokyoLikelihood: 'high',
    shortLabel: 'SPEC-IT戦略は首都圏中心（同意なき転勤なし）',
  },
  nissay: {
    type: '都市部中心',
    tokyoLikelihood: 'high',
    shortLabel: '東京本部（丸の内）・大阪本店（エリア型は転勤なし）',
  },
  'jp-bank': {
    type: '全国・製作所あり',
    tokyoLikelihood: 'medium',
    shortLabel: '初期全国配属の可能性あり→東京本社（大手町）',
    note: '総合職（デジタル）は初期配属が全国各地の事業所となる場合があり、その後東京本社へ異動します（DS枠は東京直配属例あり）。',
  },
};
