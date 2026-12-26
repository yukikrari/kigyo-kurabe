import type { AuditedSalaryRecord } from '../types/company';

/**
 * 企業別精査済み年収データ（独立再検証済み）
 * - 公式公表値・口コミ集計値・企業別独自推定値を明確に区別
 * - 確認できない平均年齢・回答者数・年齢別年収は null（未確認）として捏造しない
 * - 実在が確認できた正規URLのみを出典として掲載
 */
export const SALARY_AUDITS: Record<string, AuditedSalaryRecord> = {
  // ===== Batch 1（1〜20社：2026-12-24 調査・独立再検証完了） =====
  'nttdata-ft': {
    status: 'estimated',
    primarySalary: 780,
    minSalary: 730,
    maxSalary: 830,
    companyAvgAge: 37.3,
    companyAvgAgeNote: '約37.2〜37.4歳（採用媒体データ／公式HP非公開）',
    reviewEstSalary: 637,
    reviewAvgAge: 28.4,
    reviewSampleCount: 264,
    reviewSummary:
      'OpenWork 637万（約264人）／OpenMoney 647万（28.4歳・116人）／ライトハウス 615万（31.8歳・66人）',
    estimationMethodShort: '年齢別実測補間＋3媒体整合',
    estimationMethodDetail:
      'OpenWork（約264人）の年齢別カーブを37.3歳へ線形補間した約810万円をベースに、ライトハウス（31.8歳615万円）や主任600〜700万・課長代理800〜1,000万の等級構成・残業代比重を考慮し、やや保守的に730〜830万円（代表値780万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '3媒体計400件超の口コミと年齢別カーブを確認済（公式年収は非公開）',
    credibilityDetail:
      '非上場のため公式平均年収は未公開ですが、OpenWork（約264人）・OpenMoney（116人）・ライトハウス（66人）の3媒体で水準が揃っています。2022年統合企業のため45歳以上の高年齢投稿が薄く、推定幅は±50万円（730〜830万円）としています。',
    salaryByAge: {
      age25: 500,
      age30: 645,
      age35: 780,
      age40: 850,
      age45: 840,
      age50: 800,
      basisNote:
        'OpenWork年齢別実測準拠。45→50歳の低下は2022年統合・若手投稿中心による高年齢サンプル薄の偏り（管理職は1,000万超事例あり）。',
    },
    corporateNote:
      '2022年4月にNTTデータシステム技術とNTTデータ・フィナンシャルコアが統合して発足。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: 'NTTデータフィナンシャルテクノロジー公式', url: 'https://www.nttdft.com/' },
      { label: 'マイナビ公式企業データ・doda中途求人（490〜958万）' },
      { label: 'OpenWork（約264人）／OpenMoney（116人）／ライトハウス（66人）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '公式HP上の全社員平均年齢（採用媒体37.2〜37.4歳を使用）',
      '公式な賞与支給月数実績・年齢別公式モデル年収',
    ],
  },

  'mizuho-rt': {
    status: 'estimated',
    primarySalary: 800,
    minSalary: 730,
    maxSalary: 870,
    companyAvgAge: 44.6,
    companyAvgAgeNote: '旧単体44.6歳（2025年3月時点・四季報/ブンナビ）／統合先みずほ銀行40.7歳',
    reviewEstSalary: 685,
    reviewAvgAge: 37.6,
    reviewSampleCount: 96,
    reviewSummary:
      'ライトハウス旧単体 685万（37.6歳・96人：IT系669万／専門職系801万）。OpenWork・OpenMoneyは合併に伴い旧単体ページ掲載停止。',
    estimationMethodShort: '合併消滅・旧単体＋銀行制度参照',
    estimationMethodDetail:
      '2026年4月1日にみずほ銀行へ吸収合併され旧単体口コミが停止済み。残存するライトハウス旧単体（37.6歳685万、40〜44歳859万）と旧平均年齢44.6歳、SE層とコンサル層の二極化、およびみずほFG共通人事制度〈かなで〉・統合先みずほ銀行2026年3月期有報（870.1万※合併前日時点）を踏まえ、730〜870万円（代表値800万円）と広めに推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '2026年4月にみずほ銀行へ吸収合併済・旧単体データ不足のため広い参考幅',
    credibilityDetail:
      '2026年4月1日付でみずほ銀行に吸収合併・解散しており、旧単体のOpenWork・OpenMoneyは掲載停止しています。参考として統合先みずほ銀行単体の2026年3月期有報は870.1万円（平均40.7歳）ですが合併前日時点の値であり旧みずほRT人員は未反映のため、公式値と混同せず参考幅（730〜870万円）で表示しています。',
    salaryByAge: {
      age25: 530,
      age30: 725,
      age35: 780,
      age40: 860,
      age45: null,
      age50: 895,
      basisNote:
        'ライトハウス旧単体（96人）の年代別実測ベース。45〜49歳区分は未確認。SE層とコンサル・リサーチ層の給与差が大きい点に留意。',
    },
    corporateNote:
      '2026年4月1日付で株式会社みずほ銀行に吸収合併され解散・消滅。現在は銀行内のIT組織・『みずほ総合研究所』『情報数理工学研究所』として存続。',
    dataYear: '2025年3月〜2026年4月',
    auditedAt: '2026-12-24',
    sources: [
      { label: 'みずほFG・みずほ銀行 吸収合併プレスリリース（2026年4月1日統合）', url: 'https://www.mizuho-fg.co.jp/' },
      { label: 'みずほ銀行 2026年3月期有価証券報告書（参考：合併前日時点単体870.1万・40.7歳）', url: 'https://www.mizuhobank.co.jp/' },
      { label: 'エン カイシャの評判（ライトハウス旧単体96人）／四季報・ブンナビ（旧単体44.6歳）' },
    ],
    unconfirmedItems: [
      '旧みずほRT単体の公式平均年収（合併消滅・非公開）',
      '統合後のみずほ銀行（旧RT人員合算後）の有報平均年収',
      'OpenWork・OpenMoneyの旧単体最新集計（合併に伴い掲載停止）',
      '45歳時点の定量年収データ',
    ],
  },

  'melco-di': {
    status: 'estimated',
    primarySalary: 765,
    minSalary: 710,
    maxSalary: 820,
    companyAvgAge: 45.5,
    companyAvgAgeNote: '約45.5歳（マイナビ公開・2025年統合移行期データ）',
    reviewEstSalary: 622,
    reviewAvgAge: 34.0,
    reviewSampleCount: 270,
    reviewSummary:
      'OpenWork 622万（34歳・270人）／OpenMoney 642万（31.5歳・約90〜130件）／ライトハウス旧3社：MIND 634万・MDIS 593万・MDSOL 503万',
    estimationMethodShort: 'OW年齢別カーブ＋統合調整',
    estimationMethodDetail:
      'OpenWork（270人）の年齢別カーブを45.5歳へ当てると約805万円となるが、2025年4月統合（MIND存続＋MDIS・MDSOL吸収＋三菱電機IT部門）に伴う旧3社間の給与水準差（MDSOL等）と移行期の不確実性を織り込み、約40万円抑制した710〜820万円（代表値765万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      'OW 270人の年齢別データあり（ただし2025年4月統合の過渡期データ）',
    credibilityDetail:
      '非上場かつ2025年4月発足の統合新会社のため公式平均年収は非公開です。存続会社（旧MIND）引き継ぎを含むOpenWork 270人の年齢別カーブは安定していますが、旧3社の給与体系平準化が進行中のため±55万円の推定幅（710〜820万円）としています。',
    salaryByAge: {
      age25: 465,
      age30: 545,
      age35: 625,
      age40: 710,
      age45: 795,
      age50: 870,
      basisNote:
        'OpenWork（270人）の年齢別実測準拠。旧MIND・MDIS・MDSOL統合後の体系平準化が進行中。',
    },
    corporateNote:
      '2025年4月1日に三菱電機IT部門とMIND（存続会社）・MDIS・MDSOLの3社が統合して発足。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: '三菱電機デジタルイノベーション公式・新卒募集要項（大卒28.7万/院卒31.4万）', url: 'https://www.mitsubishielectric.co.jp/' },
      { label: 'マイナビ企業データ（移行期平均年齢45.5歳・勤続18.6年）' },
      { label: 'OpenWork（270人）／OpenMoney（約90〜130件）／ライトハウス（旧3社別）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '統合完了後の確定全社員平均年齢（現行45.5歳は移行期データ）',
      '統合後単体のライトハウス集計値',
    ],
  },

  'dentsusoken-tech': {
    status: 'estimated',
    primarySalary: 590,
    minSalary: 530,
    maxSalary: 650,
    companyAvgAge: null,
    companyAvgAgeNote: '未確認（公式非公開／口コミ回答者平均33歳前後）',
    reviewEstSalary: 560,
    reviewAvgAge: 33.0,
    reviewSampleCount: 65,
    reviewSummary:
      'OpenWork 約560万（33歳・65〜91件）／OpenMoney 609万（33.4歳・17件）／ライトハウス 477万（33.2歳・21人）',
    estimationMethodShort: '3媒体水準＋合併直後参考幅',
    estimationMethodDetail:
      '全社員平均年齢が未確認かつ2026年1月合併直後。親会社・電通総研（公式1,125万円）とは明確に別法人・別給与体系であり、存続会社（旧電通総研セキュアソリューション）のOW 560万（35歳577万・40歳608万）・OM 609万・LH 477万の3媒体差から530〜650万円（代表値590万円）と慎重に推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '全社員平均年齢が未確認・2026年1月合併直後のため広めの参考幅',
    credibilityDetail:
      '2026年1月1日に旧電通総研セキュアソリューションが旧電通総研ITを吸収合併して発足したばかりで、公式平均年収・全社員平均年齢ともに非公開です。3媒体の実測に幅（477〜609万円）があるため広めの参考幅（530〜650万円）で表示しています。',
    salaryByAge: {
      age25: 455,
      age30: 480,
      age35: 575,
      age40: 610,
      age45: null,
      age50: null,
      basisNote:
        'OpenWork（旧電通総研セキュアソリューション承継）の年齢別実測準拠。45歳・50歳は統計データ未確認。',
    },
    corporateNote:
      '2026年1月1日に旧電通総研セキュアソリューション（旧ISID-AO）が旧電通総研IT（旧ISIDインターテクノロジー）を吸収合併し商号変更。親会社・電通総研（旧ISID）とは別給与水準。',
    dataYear: '2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: '電通総研 合併発表・新卒採用情報（大卒25.7万/院卒26.0万）', url: 'https://www.dentsusoken.com/' },
      { label: 'OpenWork（65〜91件）／OpenMoney（17件）／ライトハウス（21人）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場子会社のため非公開）',
      '全社員の平均年齢・平均勤続年数',
      '45歳・50歳時点の定量年収データ',
      '旧電通総研IT側の統合後反映データ',
    ],
  },

  'marubeni-idigio': {
    status: 'official',
    officialSourceLabel: '丸紅I-DIGIO公式採用サイト「数字で見るI-DIGIO」（グループ連結）',
    primarySalary: 730,
    minSalary: 730,
    maxSalary: 730,
    companyAvgAge: 42.6,
    companyAvgAgeNote: '42.6歳（公式採用サイト・グループ連結・勤続14.0年）',
    reviewEstSalary: 699,
    reviewAvgAge: 35.0,
    reviewSampleCount: 76,
    reviewSummary:
      '【参考・傘下事業会社別】OpenWork：丸紅情報システムズ 699万（35歳・76人）／丸紅ITソリューションズ 705万（34歳・40人）／丸紅ネットワークソリューションズ 615万',
    estimationMethodShort: '公式公表（グループ連結）',
    estimationMethodDetail:
      '丸紅I-DIGIOホールディングス公式新卒採用サイト「数字で見るI-DIGIO」で公表されているグループ連結平均年収730万円（従業員約1,400名・平均年齢42.6歳・勤続14.0年）を公式値として採用。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary:
      '公式採用サイト開示のグループ連結平均年収（730万円・42.6歳）を採用',
    credibilityDetail:
      '非上場の中間持株会社グループですが、公式採用サイト「数字で見るI-DIGIO」にてグループ連結平均年収730万円（平均年齢42.6歳・勤続14.0年）が公式に開示されています。傘下の丸紅情報システムズ等は単体でやや高めですが、グループ全体ではネットワーク系・運用系子会社も含む730万円となります。',
    salaryByAge: {
      age25: null,
      age30: null,
      age35: null,
      age40: null,
      age45: null,
      age50: null,
      basisNote:
        'グループ全体の年齢別統計は未確認（傘下MSYS単体のOpenWork参考値は25歳530/30歳619/35歳679/40歳750/45歳840/50歳898万だが、グループ連結平均730万より高めのため流用せず未確認扱い）。',
    },
    corporateNote:
      '2023年4月設立の中間持株会社（丸紅I-DIGIOホールディングス）が一括採用し、丸紅情報システムズ・丸紅ITソリューションズ・丸紅ネットワークソリューションズ・イーツ等へ在籍出向する体制。',
    dataYear: '2026年公式採用サイト公開値（詳細対象年度はサイト上未記載）',
    auditedAt: '2026-12-24',
    sources: [
      { label: '丸紅I-DIGIO公式採用サイト「数字で見るI-DIGIO」（平均年収730万・42.6歳・勤続14年）', url: 'https://www.marubeni-idigio.com/' },
      { label: '丸紅株式会社 HD設立プレスリリース', url: 'https://www.marubeni.com/' },
      { label: 'OpenWork・OpenMoney・ライトハウス（傘下3事業会社別参考データ）' },
    ],
    unconfirmedItems: [
      '公式平均年収730万円の厳密な対象会計年度・職種限定有無の細目',
      'グループ連結ベースの年齢別年収テーブル',
    ],
  },

  'nttdata-force': {
    status: 'estimated',
    primarySalary: 680,
    minSalary: 620,
    maxSalary: 740,
    companyAvgAge: 42.4,
    companyAvgAgeNote: '42.4歳（マイナビ最新掲載値・勤続9.5年）',
    reviewEstSalary: 546,
    reviewAvgAge: 30.0,
    reviewSampleCount: 73,
    reviewSummary:
      'OpenWork 546万（30歳・73人）／OpenMoney 632万（30.6歳・19〜20人）／ライトハウス 497万（32.0歳・25人）',
    estimationMethodShort: '3媒体加重＋40代頭打ち抑制',
    estimationMethodDetail:
      '30〜32歳時点の3媒体加重平均は約550万円とNTTデータ主要子会社の中ではやや控えめ。OpenWork 35歳701万円は少数サンプルによる上振れを含み、40歳以上の統計が未確認のため、42.4歳への過剰外挿を避け620〜740万円（代表値680万円）と慎重に推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '40歳以上の口コミ統計が未確認・3媒体間に乖離があるため広めの参考幅',
    credibilityDetail:
      '公式平均年収は非公開です。OpenWork（546万）・ライトハウス（497万）とOpenMoney（632万・19〜20人）に差があり、40歳以上の年齢別統計データも欠けているため、過剰補正を避け620〜740万円の参考幅としています。',
    salaryByAge: {
      age25: 425,
      age30: 555,
      age35: 700,
      age40: null,
      age45: null,
      age50: null,
      basisNote:
        'OpenWork（73人）の25〜35歳実測準拠（35歳700万は少数サンプルによる上振れ傾向あり）。40〜50歳は定量統計未確認（参考：中途求人モデル40代前後約900万）。',
    },
    corporateNote:
      '2026年6月10日付で「エヌ・ティ・ティ・データ・フォース」から「NTTデータフォース」へ商号変更。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: 'NTTデータフォース公式・新卒採用（大卒26.58万/院卒27.50万）', url: 'https://www.nttdata-force.co.jp/' },
      { label: 'OpenMoney（19〜20人・632万）', url: 'https://openmoney.jp/companies/ja/1000624896' },
      { label: 'エン カイシャの評判（ライトハウス 25人・497万）', url: 'https://en-hyouban.com/company/10105952865/' },
      { label: 'OpenWork（73人・546万）／マイナビ（42.4歳）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '40歳・45歳・50歳の定量統計年収',
      '公式な賞与支給月数実績',
    ],
  },

  'nttdata-bizsys': {
    status: 'estimated',
    primarySalary: 675,
    minSalary: 630,
    maxSalary: 720,
    companyAvgAge: 40.6,
    companyAvgAgeNote: '40.6歳（マイナビ2026年4月／公式2024年4月は40.8歳・勤続13.4年）',
    reviewEstSalary: 574,
    reviewAvgAge: 32.0,
    reviewSampleCount: 108,
    reviewSummary:
      'OpenWork 574万（32歳・108人）／OpenMoney 591万（29.2歳・28〜29人）／ライトハウス 539万（31.7歳・65人）',
    estimationMethodShort: 'OW年齢別カーブ＋EX等級整合',
    estimationMethodDetail:
      'OpenWork（108人）の年齢別カーブが40歳662万円と緩やか（EX1主任600〜750万・課長代理700〜900万）。40.6歳時点のOW基準（約665万円）に、OpenMoneyの若手水準（591万）と近年のベースアップ・管理職層を加味して630〜720万円（代表値675万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '3媒体計200人超の口コミとOW 40歳までの年齢別カーブが安定一致',
    credibilityDetail:
      '非上場のため公式平均年収は未公開ですが、OpenWork（108人）・ライトハウス（65人）・OpenMoney（28〜29人）で30歳前後の水準が540〜590万円に収束しており、40歳662万円の実測カーブから40.6歳時点の推定精度は比較的安定しています。',
    salaryByAge: {
      age25: 440,
      age30: 560,
      age35: 635,
      age40: 665,
      age45: null,
      age50: null,
      basisNote:
        'OpenWork（108人）年齢別実測準拠。45歳・50歳は定量統計未確認（口コミ目安：課長代理700〜900万、課長〜部長850〜1,000万超）。',
    },
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: 'NTTデータビジネスシステムズ公式・新卒採用（2026年4月大卒27.88万/院卒29.02万）', url: 'https://www.nttdata-bizsys.co.jp/recruit/newgraduate/' },
      { label: 'OpenMoney（28〜29人・591万）', url: 'https://openmoney.jp/companies/ja/1000623259' },
      { label: 'エン カイシャの評判（ライトハウス 65人・539万）', url: 'https://en-hyouban.com/company/10101150495/' },
      { label: 'OpenWork（108人・574万）／マイナビ（40.6歳）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '45歳・50歳の定量統計年収',
      '公式な賞与支給月数実績・年齢別公式モデル年収',
    ],
  },

  'nttdata-wave': {
    status: 'estimated',
    primarySalary: 665,
    minSalary: 600,
    maxSalary: 730,
    companyAvgAge: 40.5,
    companyAvgAgeNote: '40.5歳（マイナビ2026年度・勤続13.4年）',
    reviewEstSalary: 574,
    reviewAvgAge: 32.0,
    reviewSampleCount: 46,
    reviewSummary:
      'OpenWork 574万（32歳・46人）／OpenMoney 555万（29.7歳・9人）／ライトハウス 571万（32.3歳・21人）',
    estimationMethodShort: '3媒体一致水準＋役職帯抑制推定',
    estimationMethodDetail:
      '30〜32歳時点は3媒体とも555〜574万円で一致するが、回答数が少なく40歳以上の年齢別統計が未確認。OW 35歳588万円の横ばい傾向とOM G3層（42歳平均820万）・課長帯（800〜1,000万）のバランスから過剰飛躍を避け、600〜730万円（代表値665万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '口コミ回答数が計76人と少なめ・40歳以上統計未確認のため広めの参考幅',
    credibilityDetail:
      '従業員約500名規模の非上場会社で公式平均年収は非公開です。3媒体の若手〜中堅平均は555〜574万円と安定していますが、40歳以上のサンプルが不足しているため600〜730万円の参考幅で表示しています。',
    salaryByAge: {
      age25: 465,
      age30: 590,
      age35: 590,
      age40: null,
      age45: null,
      age50: null,
      basisNote:
        'OpenWork（46人）実測準拠。30→35歳の横ばいは少数サンプルおよび裁量労働移行による残業代減少の影響。40〜50歳は定量統計未確認（参考：OpenMoney G3層42.0歳平均820万）。',
    },
    corporateNote:
      '2024年4月に子会社NTTデータオーロラを吸収合併、2026年6月に「株式会社NTTデータ・ウェーブ」へ商号変更。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: 'NTTデータ・ウェーブ公式・新卒採用（2026年6月大卒基本給27.9万/モデル月収30.4万）', url: 'https://www.nttd-wave.com/adoptions/' },
      { label: 'OpenMoney（9人・555万）', url: 'https://openmoney.jp/companies/ja/1000632349' },
      { label: 'エン カイシャの評判（ライトハウス 21人・571万）', url: 'https://en-hyouban.com/company/10100062402/' },
      { label: 'OpenWork（46人・574万）／マイナビ（40.5歳）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '40歳・45歳・50歳の定量統計年収',
      '公式な賞与支給月数実績・公式モデル年収',
    ],
  },

  'nttdata-mse': {
    status: 'estimated',
    primarySalary: 650,
    minSalary: 600,
    maxSalary: 700,
    companyAvgAge: 38.1,
    companyAvgAgeNote: '38.1歳（マイナビ最新・勤続14.0年）',
    reviewEstSalary: 534,
    reviewAvgAge: 31.0,
    reviewSampleCount: 100,
    reviewSummary:
      'OpenWork 534万（31歳・100人）／OpenMoney 627万（29.4歳・38件）／ライトハウス 571万（33.4歳・52人）',
    estimationMethodShort: 'OW年齢別補間＋一般層頭打ち整合',
    estimationMethodDetail:
      'OpenWork（100人）の年齢別カーブ（35歳617万・40歳662万）を38.1歳へ補間すると約645〜648万円。3媒体加重平均（31.3歳約563万）およびパナソニック系E1〜E4等級の一般層頭打ち構造（600〜700万前半）との整合から600〜700万円（代表値650万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      'OW 100人の45歳までの年齢別カーブと38.1歳補間値が綺麗に整合',
    credibilityDetail:
      '非上場のため公式平均年収は未公開ですが、OpenWork（100人）が45歳まで年齢別カーブをカバーしており、38.1歳補間値（約648万円）と3媒体加重・等級制度（E1〜E4→S→M）が整合しています。OpenMoney（627万）がやや高めに出る差を踏まえ±50万円幅としています。',
    salaryByAge: {
      age25: 435,
      age30: 560,
      age35: 620,
      age40: 665,
      age45: 730,
      age50: null,
      basisNote:
        'OpenWork（100人）年齢別実測準拠（50歳未確認）。参考：リクルートエージェント求人モデルでは30歳610万・35歳720万・45歳課長1,000万。',
    },
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: 'NTTデータMSE公式・採用情報（2026年4月大卒26.5万/院卒28.9万）', url: 'https://www.nttd-mse.com/' },
      { label: 'OpenMoney（38件・627万）', url: 'https://openmoney.jp/companies/ja/1000623545' },
      { label: 'エン カイシャの評判（ライトハウス 52人・571万）', url: 'https://en-hyouban.com/company/10100057065/' },
      { label: 'OpenWork（100人・534万）／マイナビ（38.1歳）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '50歳時点の定量統計年収',
      '公式な賞与支給月数実績',
    ],
  },

  'nttdata-frontier': {
    status: 'estimated',
    primarySalary: 710,
    minSalary: 660,
    maxSalary: 760,
    companyAvgAge: 37.5,
    companyAvgAgeNote: '37.5歳（マイナビ最新・勤続13.3年）',
    reviewEstSalary: 594,
    reviewAvgAge: 32.0,
    reviewSampleCount: 98,
    reviewSummary:
      'OpenWork 594万（32歳・98人）／OpenMoney 639万（31.0歳・24人）／ライトハウス（集計値未確認）',
    estimationMethodShort: 'OW年齢別補間＋OM・TS等級整合',
    estimationMethodDetail:
      'OpenWork（98人）の年齢別カーブ（35歳663万・40歳742万）を平均年齢37.5歳へ補間すると約703万円。OpenMoney（31.0歳639万円）の上振れ・TSグレード（主任600〜800万、課長代理800〜1,000万）・2026年新卒初任給引上げを加味し、660〜760万円（代表値710万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      'OW 98人の45歳までの年齢別カーブと37.5歳補間値（703万）が整合',
    credibilityDetail:
      '非上場のため公式平均年収は未公開です。OpenWork 98人の年齢別カーブは25〜45歳まで滑らかで、37.5歳補間値（約703万円）とOpenMoney（639万）の整合性が高い一方、ライトハウスの集計値が未確認のため±50万円幅（660〜760万円）としています。',
    salaryByAge: {
      age25: 470,
      age30: 580,
      age35: 665,
      age40: 740,
      age45: 795,
      age50: null,
      basisNote:
        'OpenWork（98人）年齢別実測準拠。50歳時点の定量統計は未確認。',
    },
    corporateNote:
      '2026年7月1日付で「株式会社エヌ・ティ・ティ・データ・フロンティア」から「NTTデータフロンティア株式会社」へ商号変更。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: 'NTTデータフロンティア公式・採用サイト（2026年4月以降大卒26.53万/院卒27.02万）', url: 'https://www.nttd-fr.com/recruit/' },
      { label: 'OpenMoney（24人・639万）', url: 'https://openmoney.jp/companies/ja/1000624395' },
      { label: 'OpenWork（98人・594万）／マイナビ（37.5歳）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      'ライトハウスの単体集計年収',
      '50歳時点の定量統計年収・公式な賞与支給月数',
    ],
  },

  'nttdata-intellilink': {
    status: 'estimated',
    primarySalary: 715,
    minSalary: 660,
    maxSalary: 770,
    companyAvgAge: 39.8,
    companyAvgAgeNote: '39.8歳（公式採用サイト・マイナビ）',
    reviewEstSalary: 640,
    reviewAvgAge: 35.0,
    reviewSampleCount: 100,
    reviewSummary:
      'OpenWork 640万（35歳・100人）／OpenMoney 634万（30.9歳・75人）／ライトハウス 698万（37.4歳・42人）',
    estimationMethodShort: 'OW・LH2媒体年齢別＋年俸制整合',
    estimationMethodDetail:
      'OpenWork（100人）の39.8歳補間値（約683万円）とライトハウス（37.4歳698万円、うちITエンジニア35.9歳670万円→39.8歳延伸約715万円）の中庸を軸に、年俸制（30h固定残業込）および2026年度採用給引上げ（大卒年俸414〜440万）を踏まえ660〜770万円（代表値715万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '3媒体計217人・50歳までの年齢別実測あり（OWとLHにやや差）',
    credibilityDetail:
      '非上場のため公式平均年収は未公開ですが、公式平均年齢（39.8歳）が明確で、OpenWork（100人）・OpenMoney（75人）・ライトハウス（42人）の3媒体が揃っています。OW（40歳685万）とLH（40〜44歳830万）の差を考慮し660〜770万円の推定幅としています。',
    salaryByAge: {
      age25: 480,
      age30: 565,
      age35: 630,
      age40: 685,
      age45: 755,
      age50: 875,
      basisNote:
        'OpenWork（100人）年齢別実測準拠。ライトハウスでは30〜40代がこれより高めに集計される傾向あり。',
    },
    corporateNote:
      '2025年1月6日に商号変更（「株式会社NTTデータ先端技術」）。2026年4月1日に株主がNTTデータG→株式会社NTTデータ（100%）へ変更。年俸制（30時間相当固定残業代込）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: 'NTTデータ先端技術公式（平均年齢39.8歳・2026年度採用給引上げ発表）', url: 'https://www.intellilink.co.jp/' },
      { label: 'OpenWork（100人・640万）／OpenMoney（75人・634万）／ライトハウス（42人・698万）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '公式の平均勤続年数',
    ],
  },

  'nochu-info': {
    status: 'estimated',
    primarySalary: 800,
    minSalary: 740,
    maxSalary: 860,
    companyAvgAge: 37.4,
    companyAvgAgeNote: '37.4歳（マイナビ2026年6月時点・SE職は33.6歳・勤続10.9年）',
    reviewEstSalary: 713,
    reviewAvgAge: 31.0,
    reviewSampleCount: 84,
    reviewSummary:
      'OpenWork 713万（31歳・84人）／OpenMoney 633万（28.6歳・約63〜80件）／ライトハウス 607万（32.8歳・30人）',
    estimationMethodShort: '3媒体折衷＋全社職種構成調整',
    estimationMethodDetail:
      'OpenWork（84人）の37.4歳補間値は約885万円だが、ライトハウス（32.8歳607万・35〜39歳790万）やOpenMoney（28.6歳633万）より高めに出ている。全社37.4歳にはSE以外の事務・管理層も含まれる点を踏まえ、3媒体折衷で740〜860万円（代表値800万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '公式平均年齢37.4歳（2026/6）とOW/OM/LH 3媒体を確認（媒体間に差あり）',
    credibilityDetail:
      '非上場のため公式平均年収は未公開です。35歳まで年齢給が着実に上がる金融系水準（賞与目安約5ヶ月・残業1分単位全額支給）ですが、OpenWork（713万）とライトハウス（607万）の開きがあるため740〜860万円の幅で参照してください。',
    salaryByAge: {
      age25: 515,
      age30: 700,
      age35: 835,
      age40: 925,
      age45: null,
      age50: null,
      basisNote:
        'OpenWork（84人）年齢別実測をベースにライトハウス（35〜39歳790万）で微調整。45歳・50歳は定量統計未確認（口コミ目安：管理職・シニアスペシャリスト1,000〜1,200万前後）。',
    },
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: '農中情報システム公式・新卒採用（大卒26.0万/院卒27.7万）', url: 'https://www.nochu-info.co.jp/' },
      { label: 'マイナビ公式データ（2026年6月時点37.4歳・勤続10.9年）' },
      { label: 'OpenWork（84人・713万）／OpenMoney（63〜80件・633万）／ライトハウス（30人・607万）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '45歳・50歳の定量統計年収',
      '公式な賞与支給月数・公式モデル年収',
    ],
  },

  mytecno: {
    status: 'estimated',
    primarySalary: 650,
    minSalary: 590,
    maxSalary: 710,
    companyAvgAge: 38.9,
    companyAvgAgeNote: '38.9歳（doda掲載・公式HP非公開・勤続14.5年）',
    reviewEstSalary: 523,
    reviewAvgAge: 31.0,
    reviewSampleCount: 119,
    reviewSummary:
      'OpenWork 523万（31歳・119人）／OpenMoney 539〜553万（29.0〜29.3歳・28〜30人）／ライトハウス 488万（30.8歳・73人）',
    estimationMethodShort: 'OW実測基準＋賃上げ過渡期幅',
    estimationMethodDetail:
      '3媒体実測（30〜31歳488〜553万）とOpenWork年齢別（35歳557万・40歳714万→38.9歳補間約679万）を基準としつつ、40歳管理職寄りサンプル偏り・地域限定職（弘前等）の存在を控除。一方で2022〜2025年の段階的ベースアップ（大卒初任給29.41万※一律勤務加算給込）による底上げも幅に織り込み、590〜710万円（代表値650万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '過去口コミと2025年大幅賃上げ後水準が混在し乖離が大きいため参考幅',
    credibilityDetail:
      '非上場・相互会社グループのため公式平均年収および公式平均年齢は非公開です。蓄積された口コミ（OW 523万・LH 488万）には近年の賃上げ前データが混在しており、最新の改定後水準との間に過渡期のギャップがあるため590〜710万円の参考幅としています。',
    salaryByAge: {
      age25: 440,
      age30: 475,
      age35: 560,
      age40: 715,
      age45: null,
      age50: null,
      basisNote:
        'OpenWork（119人）実測準拠。2025年10月等の給与改定後レンジはこれより上振れ余地あり（改定後AR層700〜800万、課長966〜1,100万の口コミあり）。45歳・50歳は定量統計未確認。',
    },
    corporateNote:
      '親会社・明治安田生命に連動し2022〜2025年に段階的ベースアップを実施。初任給（大卒29.41万）には20時間相当の一律勤務加算給を含む。',
    dataYear: '2024〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: '明治安田システム・テクノロジー公式（2025年4月新卒初任給29.41万※勤務加算給込）', url: 'https://www.mytecno.com/' },
      { label: 'マイナビ（勤続14.5年）・doda（平均年齢38.9歳）' },
      { label: 'OpenWork（119人・523万）／OpenMoney（28〜30人・539〜553万）／ライトハウス（73人・488万）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '公式HP上の全社員平均年齢（doda掲載38.9歳を参照）',
      '2025年給与改定を完全に反映した全社平均実測・45歳/50歳統計',
    ],
  },

  citycom: {
    status: 'estimated',
    primarySalary: 445,
    minSalary: 410,
    maxSalary: 480,
    companyAvgAge: 28.8,
    companyAvgAgeNote: '28.8歳（マイナビ2026年4月時点・勤続6.8年）',
    reviewEstSalary: 438,
    reviewAvgAge: 28.0,
    reviewSampleCount: 83,
    reviewSummary:
      'OpenWork 438万（28歳・83人）／OpenMoney 441万（28.2歳・9人）／ライトハウス 380万（27.1歳・62人）',
    estimationMethodShort: '実測年齢一致・過剰補正なし',
    estimationMethodDetail:
      '公式平均年齢（28.8歳）とOpenWork（28歳・438万）・OpenMoney（28.2歳・441万）の回答者年齢が1歳未満差でほぼ一致するため大きな年齢外挿は不要。OW 28.8歳補間（448万）を軸に、ライトハウス（27.1歳380万）との差・初任給26.09万（固定残業20h込）＋決算賞与から410〜480万円（代表値445万円）と推定。',
    credibilityRank: '高',
    credibilitySummary:
      '公式平均年齢（28.8歳）と口コミ平均年齢（28歳）がほぼ一致し外挿誤差が極小',
    credibilityDetail:
      '非上場のため公式平均年収は未公開ですが、全社員の平均年齢が28.8歳と若く、OpenWork（83人・28歳）やOpenMoney（28.2歳）の回答者層とほぼ一致するため、年齢補正に伴う誤差が非常に小さい高精度な推定レンジ（410〜480万円）です。※ライトハウスは380万円（27.1歳）とやや低めに出ています。',
    salaryByAge: {
      age25: 370,
      age30: 470,
      age35: null,
      age40: null,
      age45: null,
      age50: null,
      basisNote:
        'OpenWork（83人）の25歳・30歳実測準拠。社員構成が若いため35歳以上は全口コミ媒体でデータ不足（未確認）。',
    },
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: '株式会社シティ・コム公式', url: 'https://www.citycom.co.jp/' },
      { label: 'マイナビ（2026年4月平均年齢28.8歳・大卒初任給26.09万※固定残業20h込）・リクナビ（勤続6.8年）' },
      { label: 'OpenWork（83人・438万）／OpenMoney（9人・441万）／ライトハウス（62人・380万）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '35歳・40歳・45歳・50歳の定量年収データ（若年層中心のため全媒体未公開）',
      '公式な賞与支給月数実績',
    ],
  },

  'nttdata-sms': {
    status: 'estimated',
    primarySalary: 640,
    minSalary: 580,
    maxSalary: 700,
    companyAvgAge: 38.3,
    companyAvgAgeNote: '38.3歳（マイナビ・勤続11.9年［2025年度］）',
    reviewEstSalary: 532,
    reviewAvgAge: 31.0,
    reviewSampleCount: 134,
    reviewSummary:
      'OpenWork 532万（31歳・134人）／OpenMoney 584万（29.3歳・46人）／ライトハウス 669万（33.7歳・122人※上振れ大）',
    estimationMethodShort: 'OW＋公式賞与7.53ヶ月・求人モデル整合',
    estimationMethodDetail:
      'OpenWork（134人・40歳627万）とライトハウス（122人・669万・40〜44歳815万）で137万円の大差あり（同一法人確認済・LH側上振れバイアス）。doda公式中途モデル（主任480〜530万・課長代理600〜670万・課長923万〜）と公式2025年度賞与実績7.53ヶ月・2024年度以降のベアを統合し、580〜700万円（代表値640万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      'OpenWork（532万）とライトハウス（669万）の媒体差が大きく参考幅が広い',
    credibilityDetail:
      '非上場のため公式平均年収は未公開ですが、公式2025年度賞与実績7.53ヶ月・平均年齢38.3歳を確認済みです。運用・シフト・夜勤手当の有無による個人差が大きく、OpenWorkとライトハウスの集計差が137万円に達するため580〜700万円の幅で参照してください。',
    salaryByAge: {
      age25: 455,
      age30: 525,
      age35: 595,
      age40: 660,
      age45: null,
      age50: null,
      basisNote:
        'OpenWork（134人）実測をベースに近年のベア・高賞与7.53ヶ月・doda階層モデルと整合。45歳はライトハウス7人平均1,086万のみで偏りが大きいため未確認扱い。',
    },
    corporateNote:
      '公式採用サイトにて2025年度賞与実績7.53ヶ月を公表。シフト勤務・夜勤手当の有無により同等級でも年収差が出やすい。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: 'NTTデータSMS公式・新卒採用（2025年度賞与7.53ヶ月・大卒基本給27.66万/モデル月給35.33万）', url: 'https://www.nttdata-sms.co.jp/' },
      { label: 'マイナビ（平均年齢38.3歳・勤続11.9年）・doda（階層別モデル年収）' },
      { label: 'OpenWork（134人・532万）／OpenMoney（46人・584万）／ライトハウス（122人・669万）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '45歳・50歳の安定した定量年収データ',
    ],
  },

  dir: {
    status: 'estimated',
    primarySalary: 890,
    minSalary: 820,
    maxSalary: 960,
    companyAvgAge: 41.1,
    companyAvgAgeNote: '41.1歳（2026年3月最新公式／2025年3月時点40.2歳・勤続15.6年）',
    reviewEstSalary: 719,
    reviewAvgAge: 33.0,
    reviewSampleCount: 315,
    reviewSummary:
      'OpenWork 719万（33歳・315人）／OpenMoney 707万（29.6歳・156人）／ライトハウス 669万（34.7歳・71人）',
    estimationMethodShort: 'OW315人年齢別＋職種間格差調整',
    estimationMethodDetail:
      'OpenWork（315人）の40〜45歳実測は939〜956万円、OpenMoney（156人）40歳は1,056万円と高い一方、ライトハウス（71人・34.7歳669万、40〜44歳824万）や職種差（コンサル930万 vs SE 716万 vs リサーチ575万・CS職）を踏まえ、全社平均として820〜960万円（代表値890万円）と保守的に推定。',
    credibilityRank: '中',
    credibilitySummary:
      '3媒体計540人超の豊富データあり（コンサル・SE・リサーチ等の職種差に留意）',
    credibilityDetail:
      '非上場のため公式平均年収は未公開です（親会社・大和証券グループ本社有報とは別）。3媒体で540人超のサンプルがありますが、コンサル・IT・リサーチ・一般事務CS職で給与水準が異なるため820〜960万円のレンジで表示しています。',
    salaryByAge: {
      age25: 495,
      age30: 675,
      age35: 840,
      age40: 940,
      age45: 955,
      age50: 925,
      basisNote:
        'OpenWork（315人）年齢別実測準拠。職種別（コンサル高め・SE標準・リサーチ/CS職控えめ）で差が大きい点に留意。',
    },
    corporateNote:
      '2021年4月に大和総研HD・旧大和総研・大和総研ビジネス・イノベーションの3社が合併し一体型事業会社へ移行。2027卒総合職初任給は大卒31.0万円。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: '大和総研公式・新卒採用要項（2027年度大卒31.0万/院卒32.2万）', url: 'https://www.dir.co.jp/recruit/information/newgraduate/' },
      { label: '大和総研 3社合併プレスリリース', url: 'https://www.dir.co.jp/news/press-releases/20201222_01.html' },
      { label: 'OpenWork（315人・719万）／OpenMoney（156人・707万）／ライトハウス（71人・669万）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '公式な賞与支給月数実績',
    ],
  },

  'ntt-technocross': {
    status: 'estimated',
    primarySalary: 770,
    minSalary: 700,
    maxSalary: 840,
    companyAvgAge: 45.1,
    companyAvgAgeNote: '45.1歳（マイナビ公式・勤続17.9年）',
    reviewEstSalary: 605,
    reviewAvgAge: 34.0,
    reviewSampleCount: 84,
    reviewSummary:
      'OpenWork 605万（34歳・84人）／OpenMoney 578万（29.6歳・35件）／ライトハウス 630万（38.7歳・38人）',
    estimationMethodShort: '高年齢構成反映＋45歳外挿抑制',
    estimationMethodDetail:
      '公式平均年齢45.1歳（勤続17.9年）と高年齢構成。OpenWork 45歳実測は885万円だが、ライトハウス（38.7歳630万円）やdoda中途求人（530〜750万円中心）、NTT研究所系で45〜50代の非管理職・役職定年層が厚い構造を踏まえ、OW 45歳への過大外挿を抑えて700〜840万円（代表値770万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '公式平均年齢45.1歳を確認済（45歳以上の管理職寄りバイアスを抑制）',
    credibilityDetail:
      '非上場のため公式平均年収は未公開です。全社平均年齢45.1歳と口コミ回答者（30〜38歳）の年齢差が大きく、OpenWork 45歳（885万）とライトハウス（38.7歳630万）に差があるため、管理職バイアスを抑えた700〜840万円としています。',
    salaryByAge: {
      age25: 450,
      age30: 530,
      age35: 630,
      age40: 750,
      age45: 885,
      age50: 975,
      basisNote:
        'OpenWork（84人）年齢別実測準拠。45〜50歳は管理職層の投稿比率による上振れ傾向に留意。',
    },
    corporateNote:
      '2017年4月にNTTソフトウェアとNTTアイティが統合して発足。2026年4月新卒初任給は大卒30.0万円・修士31.2万円へ引上げ済。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: 'NTTテクノクロス会社概要（2026年3月期売上572.6億・1,966名）', url: 'https://www.ntt-tx.co.jp/corporate/profile.html' },
      { label: 'NTTテクノクロス新卒採用要項（2026年4月初任給大卒30.0万/修士31.2万）', url: 'https://www.ntt-tx.co.jp/ri/recruit/requirements/' },
      { label: 'マイナビ（平均年齢45.1歳・勤続17.9年）／OpenWork（84人）／OpenMoney（35件）／ライトハウス（38人）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '公式な賞与支給月数実績・年齢別公式モデル年収',
    ],
  },

  'ntt-integration': {
    status: 'estimated',
    primarySalary: 660,
    minSalary: 610,
    maxSalary: 710,
    companyAvgAge: 41.2,
    companyAvgAgeNote: '41.2歳（2026年4月・マイナビ公式・勤続15.2年）',
    reviewEstSalary: 567,
    reviewAvgAge: 33.0,
    reviewSampleCount: 71,
    reviewSummary:
      'OpenWork 567万（33歳・71人）／OpenMoney 565万（28.6歳・11件）／ライトハウス 503万（32.5歳・32人）',
    estimationMethodShort: 'OW年齢別補間＋役職帯整合',
    estimationMethodDetail:
      'OpenWork（71人）の年齢別カーブ（40歳641万・45歳725万）を公式平均年齢41.2歳へ線形補間した約661万円を中心に、OpenMoney（565万）・ライトハウス（503万）および役職別目安（一般40代600〜700万・主査700〜800万・課長800〜1,000万）から610〜710万円（代表値660万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      'OW 71人の50歳までの年齢別カーブと41.2歳補間値（661万）が一致',
    credibilityDetail:
      '非上場のため公式平均年収は未公開です。2025年12月に旧日本情報通信から商号変更しています。OpenWork（71人）の41.2歳補間値（661万円）と等級・役職別水準が一致する一方、ライトハウス（503万）がやや低めのため610〜710万円としています。',
    salaryByAge: {
      age25: 455,
      age30: 520,
      age35: 575,
      age40: 640,
      age45: 725,
      age50: 795,
      basisNote: 'OpenWork（71人）年齢別実測準拠。',
    },
    corporateNote:
      '2025年12月18日付で「日本情報通信株式会社」から「NTTインテグレーション株式会社」へ商号変更（愛称NI+Cは継続）。NTT 65%・日本IBM 35%出資。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: 'NTTインテグレーション公式（2025年12月商号変更・大卒初任給28.78万）', url: 'https://www.niandc.co.jp/' },
      { label: 'マイナビ（2026年4月平均年齢41.2歳・勤続15.2年）' },
      { label: 'OpenWork（71人・567万）／OpenMoney（11件・565万）／ライトハウス（32人・503万）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '公式な賞与支給月数実績・年齢別公式モデル年収',
    ],
  },

  'nic-group': {
    status: 'estimated',
    primarySalary: 620,
    minSalary: 560,
    maxSalary: 680,
    companyAvgAge: null,
    companyAvgAgeNote: 'グループ合算未確認（親会社NTTインテグレーション41.2歳・子会社ネットシステム約41歳）',
    reviewEstSalary: 518,
    reviewAvgAge: null,
    reviewSampleCount: 12,
    reviewSummary:
      '親会社NTTインテグレーション OW 567万（71人）＋子会社エヌアイシー・ソフト OW 518万（12件）／LH 497万（10人）。他子会社2社はサンプル不足で非公開。',
    estimationMethodShort: '親会社＋子会社3社加重推定（データ不足）',
    estimationMethodDetail:
      '独立した持株会社は存在せず、親会社NTTインテグレーション（従業員比率約7割・推定660万）＋子会社3社（エヌアイシー・ソフト／ネットシステム／パートナーズ、計約3割・初任給や口コミ・モデル年収から約530万水準）の人員加重平均（約621万）から560〜680万円（代表値620万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '独立法人なし・子会社2社がサンプル不足のためデータ不足（広い参考幅）',
    credibilityDetail:
      '「NI+Cグループ」は独立した持株会社ではなく、NTTインテグレーションと100%子会社3社の総称です。子会社3社は親会社より初任給・年収が1段低い水準にあり、うち2社は口コミ統計が非公開のため広い参考幅（560〜680万円）としています。',
    salaryByAge: {
      age25: null,
      age30: null,
      age35: null,
      age40: null,
      age45: null,
      age50: null,
      basisNote:
        'グループ合算および子会社単体の年齢別統計はデータ不足のため未確認（参考：子会社ネットシステム公式モデル入社5年後約450万・10年後約520万／親会社単体はNTTインテグレーション参照）。',
    },
    corporateNote:
      '独立した持株会社は存在せず、中核親会社「NTTインテグレーション（旧日本情報通信）」＋子会社3社（エヌアイシー・ソフト／エヌアイシー・ネットシステム／エヌアイシー・パートナーズ）のグループ総称。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: 'NTTインテグレーション（NI+Cグループ公式・連結1,394〜1,502名）', url: 'https://www.niandc.co.jp/' },
      { label: 'マイナビ（子会社ネットシステム平均約41歳・入社5年450万/10年520万モデル）' },
      { label: 'OpenWork・ライトハウス（エヌアイシー・ソフト12件/10人）' },
    ],
    unconfirmedItems: [
      'グループ連結・子会社3社の公式平均年収',
      'グループ連結の全社員平均年齢',
      'エヌアイシー・ネットシステム／パートナーズの口コミ平均年収',
      '25〜50歳の年齢別定量データ',
    ],
  },

  jri: {
    status: 'estimated',
    primarySalary: 945,
    minSalary: 870,
    maxSalary: 1020,
    companyAvgAge: 40.0,
    companyAvgAgeNote: '40.0歳（2024年3月末・公式「人材データ詳細」・勤続12.7年）',
    reviewEstSalary: 699,
    reviewAvgAge: 31.0,
    reviewSampleCount: 418,
    reviewSummary:
      'OpenWork 699万（31歳・418人）／OpenMoney 757万（29.4歳・543件）／ライトハウス 821万（31.9歳・91人）',
    estimationMethodShort: 'OW418人年齢別＋コンサル/IT二層調整',
    estimationMethodDetail:
      '3媒体計1,000件超の豊富データがあるが、コンサル職（約1,100万前後）とIT・SE職（約630〜750万前後）で明確な二層構造。OpenWork 40歳実測（953万円）を主軸に、OpenMoney 40歳（1,127万・ハイパフォーマー寄り）とライトハウス40〜44歳（833万）のバランスから870〜1,020万円（代表値945万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '3媒体計1,000件超＋公式平均年齢40.0歳を確認（コンサル/ITの職種差大）',
    credibilityDetail:
      '非上場のため公式平均年収は未公開です。公式平均年齢（40.0歳）と1,000件超の口コミデータがありますが、コンサルティング部門とITソリューション部門で給与カーブが大きく異なる二層構造のため、振れ幅を見込んだ870〜1,020万円（信頼度：中）としています。',
    salaryByAge: {
      age25: 530,
      age30: 665,
      age35: 820,
      age40: 955,
      age45: 1030,
      age50: 1035,
      basisNote:
        'OpenWork（418人）年齢別実測準拠。コンサルタント職はこれより高く、IT・SE職はやや低めに出る二層構造に留意。',
    },
    corporateNote:
      'SMFG 100%子会社。最新新卒初任給は大卒30.2万円・修士32.8万円へ改定済。一般企業向けITはJSOLへ分社化済。',
    dataYear: '2024〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: '日本総合研究所公式（人材データ詳細40.0歳・最新初任給大卒30.2万/修士32.8万）', url: 'https://www.jri.co.jp/' },
      { label: 'OpenWork（418人・699万）／OpenMoney（543件・757万）／ライトハウス（91人・821万）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '公式な賞与支給月数実績・部門別（コンサル/IT）公式平均年収',
    ],
  },

  // ===== Batch 2（21〜40社：2026-12-24 調査・独立再検証完了） =====
  'nttdata-cs': {
    status: 'estimated',
    primarySalary: 595,
    minSalary: 540,
    maxSalary: 650,
    companyAvgAge: null,
    companyAvgAgeNote: '未確認（公式・マイナビ非公開／口コミ回答者平均30〜35歳）',
    reviewEstSalary: 546,
    reviewAvgAge: 33.0,
    reviewSampleCount: 56,
    reviewSummary:
      'OpenWork 546万（33歳・56人）／OpenMoney 557万（30.1歳・16件）／ライトハウス 588万（35.4歳・25人）',
    estimationMethodShort: '3媒体実測＋40歳OW水準整合',
    estimationMethodDetail:
      '全社員平均年齢が公式非公開。OpenWork（56人）の40歳実測が601万円、ライトハウス（35.4歳588万）、Yahoo!しごとカタログ576万、doda中途想定年収430〜820万円を踏まえ、過剰補正を避け540〜650万円（代表値595万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '全社員平均年齢が未確認・45歳以上統計なしのため広めの参考幅',
    credibilityDetail:
      '非上場のため公式平均年収・公式全社員平均年齢ともに非公開です。3媒体（計97件）の集計は546〜588万円と比較的揃っていますが、平均年齢不明かつ45歳以上の定量データがないため540〜650万円の参考幅としています。',
    salaryByAge: {
      age25: 430,
      age30: 550,
      age35: 585,
      age40: 600,
      age45: null,
      age50: null,
      basisNote:
        'OpenWork（56人）の年齢別実測準拠（25:432/30:551/35:587/40:601万）。45歳・50歳は定量統計未確認（参考：doda求人40代想定500〜820万）。',
    },
    corporateNote:
      '2026年6月15日付で「エヌ・ティ・ティ・データ・カスタマサービス株式会社」から「NTTデータ・カスタマサービス株式会社」へ商号変更。別法人「NTTデータカスタマサービステクノロジ」とは異なる。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: 'NTTデータ・カスタマサービス公式（2026年4月初任給大卒26.22万/院卒26.88万・1,084名）', url: 'https://www.nttdatacs.co.jp/' },
      { label: 'OpenWork（56人・546万）／OpenMoney（16件・557万）／ライトハウス（25人・588万）' },
      { label: 'doda中途求人（想定年収430〜820万）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '公式の全社員平均年齢・平均勤続年数',
      '45歳・50歳の定量統計年収・賞与支給月数実績',
    ],
  },

  'nttdata-ccs': {
    status: 'official',
    officialSourceLabel: 'マイナビ・ワンキャリア公表（平均給与・管理職含む／対象年度未記載）',
    primarySalary: 632,
    minSalary: 632,
    maxSalary: 632,
    companyAvgAge: 39.9,
    companyAvgAgeNote: '39.9歳（マイナビ2026年4月1日時点・2025年4月は39.2歳・勤続13.8年）',
    reviewEstSalary: 530,
    reviewAvgAge: 33.0,
    reviewSampleCount: 56,
    reviewSummary:
      'OpenWork 530万（33歳・56人）／OpenMoney 527万（30.6歳・17件）／ライトハウス 514万（34.1歳・36人）',
    estimationMethodShort: '公式公表（マイナビ・管理職含む）',
    estimationMethodDetail:
      'マイナビおよびワンキャリアに公表されている平均給与632万円（管理職含む）を採用。平均年齢39.9歳に対するOpenWork 40歳実測（639万円）とも極めて整合的。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary:
      'マイナビ・ワンキャリア公表の平均給与632万円（管理職含む）を採用',
    credibilityDetail:
      '非上場（NTTデータ60%・ENEOSシステムズ40%合弁）ですが、マイナビ・ワンキャリアで管理職含む平均給与632万円（平均年齢39.9歳・勤続13.8年）が公表されています。OpenWork 40歳実測（639万円）とも整合しています。※公表値の対象単一年度は未記載。',
    salaryByAge: {
      age25: 400,
      age30: 500,
      age35: 575,
      age40: 640,
      age45: 710,
      age50: null,
      basisNote:
        'OpenWork（56人）の年齢別実測準拠（25:399/30:501/35:574/40:639/45:711万）。50歳は定量統計未確認。',
    },
    corporateNote:
      'NTTデータ60%・ENEOSシステムズ40%出資の合弁SIer。平均給与632万円は直近採用媒体公開値（対象年度明記なし）。',
    dataYear: '2025〜2026年採用媒体公開値（単一年度未記載）',
    auditedAt: '2026-12-24',
    sources: [
      { label: 'NTTデータCCS公式（785名・2026年4月）', url: 'https://www.nttdata-ccs.co.jp/' },
      { label: 'マイナビ・ワンキャリア公表データ（平均給与632万・管理職含む・39.9歳・勤続13.8年）' },
      { label: 'OpenWork（56人・530万）／OpenMoney（17件・527万）／ライトハウス（36人・514万）' },
    ],
    unconfirmedItems: [
      '公表平均給与632万円の厳密な対象会計年度',
      '50歳時点の定量統計年収・賞与支給月数実績',
    ],
  },

  toyotasystems: {
    status: 'estimated',
    primarySalary: 720,
    minSalary: 660,
    maxSalary: 780,
    companyAvgAge: 38.9,
    companyAvgAgeNote: '38.9歳（2025年度実績・マイナビ・勤続11.4年）',
    reviewEstSalary: 604,
    reviewAvgAge: 31.0,
    reviewSampleCount: 211,
    reviewSummary:
      'OpenWork 604万（31歳・211人）／OpenMoney 645万（30.1歳・81件）／ライトハウス 594万（32.0歳・69人）',
    estimationMethodShort: 'OW211人年齢別補間＋3媒体整合',
    estimationMethodDetail:
      'OpenWork（211人）の年齢別カーブ（35歳663万・40歳757万）を平均年齢38.9歳へ線形補間した約736万円と、ライトハウス（35〜39歳703万・40〜44歳713万）およびOpenMoney（645万）を突合し、660〜780万円（代表値720万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '3媒体計361人の豊富データと2025年度平均年齢38.9歳が整合（公式年収は非公開）',
    credibilityDetail:
      '非上場（トヨタ自動車100%子会社）のため公式平均年収は未公開ですが、3媒体で361人のサンプルがあり45歳までの年齢別カーブが滑らかです。※公式キャリア採用モデル（28歳独身637万・32歳既婚846万）は残業30時間分・家族手当等込みの上振れ例のため、全社推定とは区別しています。',
    salaryByAge: {
      age25: 480,
      age30: 585,
      age35: 665,
      age40: 755,
      age45: 835,
      age50: null,
      basisNote:
        'OpenWork（211人）年齢別実測準拠（25:482/30:584/35:663/40:757/45:836万）。50歳は定量統計未確認。参考：公式中途モデル（残業約30h込）28歳637万・32歳既婚子1人846万。',
    },
    corporateNote:
      '2019年1月にトヨタIT開発・トヨタ情報システム愛知・TMISの3社統合で発足。トヨタ自動車100%出資（本体とは別法人）。2026年4月大卒初任給28.57万円・修士30.57万円。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: 'トヨタシステムズ公式・採用情報（2026年4月初任給・モデル年収・残業25.4h）', url: 'https://www.toyotasystems.com/' },
      { label: 'マイナビ（2025年度平均年齢38.9歳・勤続11.4年・売上2,616億円）' },
      { label: 'OpenWork（211人・604万）／OpenMoney（81件・645万）／ライトハウス（69人・594万）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '50歳時点の定量統計年収・賞与支給月数実績',
    ],
  },

  'ntt-at': {
    status: 'estimated',
    primarySalary: 735,
    minSalary: 660,
    maxSalary: 810,
    companyAvgAge: 45.1,
    companyAvgAgeNote: '45.1歳（クローバーナビ ※doda・Rエージェント等は48.4歳と媒体差あり）',
    reviewEstSalary: 665,
    reviewAvgAge: 38.0,
    reviewSampleCount: 57,
    reviewSummary:
      'OpenWork 665万（38歳・57人）／OpenMoney 681万（33.9歳・26件）／ライトハウス 617万（37.4歳・28人）',
    estimationMethodShort: '高年齢構成反映（媒体差あり）',
    estimationMethodDetail:
      '平均年齢が高め（クローバーナビ45.1歳／doda等48.4歳）で、OpenWork 45歳実測は733万円。ただし回答数が少なめで一般層800万円前後の頭打ちや平均年齢の媒体差、50歳以上統計欠如があるため、660〜810万円（代表値735万円）と広めに推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '平均年齢に媒体差（45.1〜48.4歳）・回答数少なめのための広め参考幅',
    credibilityDetail:
      'NTT直系の技術会社ですが非上場のため公式平均年収は非公開です。公式採用ページ上で平均年齢が未記載で外部媒体間に差（45.1〜48.4歳）があり、口コミ件数もやや少なめのことから660〜810万円の参考幅としています。',
    salaryByAge: {
      age25: null,
      age30: 545,
      age35: 585,
      age40: 630,
      age45: 735,
      age50: null,
      basisNote:
        'OpenWork（57人）の年齢別実測準拠（30:546/35:584/40:630/45:733万）。25歳・50歳は定量統計未確認。',
    },
    corporateNote:
      'NTT直系100%子会社（NTT研究所技術の事業化）。2027年4月予定初任給（住宅手当3.3万込）は大卒30.3万・修士31.1万。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: 'NTTアドバンステクノロジ公式・新卒採用', url: 'https://www.ntt-at.co.jp/' },
      { label: 'マイナビ（2,135名・勤続15年）／クローバーナビ（45.1歳）／doda・Rエージェント（48.4歳）' },
      { label: 'OpenWork（57人・665万）／OpenMoney（26件・681万）／ライトハウス（28人・617万）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '一次公式資料での全社員平均年齢（45.1〜48.4歳の差）',
      '25歳・50歳の定量統計年収',
    ],
  },

  'ntt-docomo-solutions': {
    status: 'official',
    officialSourceLabel: 'マイナビ公式企業データ（2024年度末実績 ※2023年度は802万円）',
    primarySalary: 824,
    minSalary: 824,
    maxSalary: 824,
    companyAvgAge: 42.7,
    companyAvgAgeNote: '42.7歳（公式データ集・勤続19.1年［2024年度］）',
    reviewEstSalary: 640,
    reviewAvgAge: 29.8,
    reviewSampleCount: 372,
    reviewSummary:
      'OpenWork 約619〜626万（32〜33歳・約372人）／OpenMoney 640万（29.8歳・290件）／ライトハウス 606万（36.8歳・106人）',
    estimationMethodShort: '公式公表（2024年度末実績）',
    estimationMethodDetail:
      'マイナビ公式企業データに掲載されている2024年度末実績・平均年収824万円（平均年齢42.7歳・勤続19.1年・5,083名）を公式値として採用（前年度2023年度実績は802万円）。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary:
      'マイナビ公式掲載の2024年度末実績824万円（42.7歳）を採用',
    credibilityDetail:
      '非上場ですがマイナビ企業情報に2024年度末実績として平均年収824万円（2023年度は802万円）が公表されています。OpenWork等の過去口コミ（40〜45歳777〜795万）よりやや高めなのは、近年のベースアップ・管理職層回答バイアス等の差によるものです。',
    salaryByAge: {
      age25: 450,
      age30: 595,
      age35: 710,
      age40: 775,
      age45: 795,
      age50: 790,
      basisNote:
        'OpenWork（約372人）年齢別実測準拠（25:450/30:594/35:711/40:777/45:795/50:790万）。参考：55歳804万。管理職昇格有無で二極化。',
    },
    corporateNote:
      '2025年7月1日付で「NTTコムウェア株式会社」から「NTTドコモソリューションズ株式会社」へ商号変更（株主：NTTドコモ66.6%・NTT 33.4%）。',
    dataYear: '2024年度末実績（2025年度は未確認）',
    auditedAt: '2026-12-24',
    sources: [
      { label: 'NTTドコモソリューションズ公式・データ集（2025年7月商号変更・42.7歳・残業20.7h）', url: 'https://www.docomosolutions.co.jp/' },
      { label: 'マイナビ公式データ（2024年度824万・2023年度802万・5,083名）' },
      { label: 'OpenWork（約372人）／OpenMoney（290件・640万）／ライトハウス（106人・606万）' },
    ],
    unconfirmedItems: [
      '2025年度末実績の公式平均年収',
      '公式な賞与支給月数実績',
    ],
  },

  'nttdata-kansai': {
    status: 'estimated',
    primarySalary: 640,
    minSalary: 590,
    maxSalary: 690,
    companyAvgAge: 38.0,
    companyAvgAgeNote: '約38.0歳（マイナビ2026年4月・勤続12.9〜13年 ※doda 39.0歳）',
    reviewEstSalary: 579,
    reviewAvgAge: 32.0,
    reviewSampleCount: 106,
    reviewSummary:
      'OpenWork 579万（32歳・106人）／OpenMoney 626万（31.0歳・約42〜43人）／ライトハウス 527万（31.6歳・53人）',
    estimationMethodShort: 'OW106人年齢別補間＋3媒体整合',
    estimationMethodDetail:
      'OpenWork（106人）の年齢別カーブ（35歳633万・40歳646万）を公式平均年齢38.0歳へ補間すると約641万円。OpenMoney（626万）の上振れとライトハウス（527万）の低さを折衷し、590〜690万円（代表値640万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '3媒体計200人超と公式平均年齢38.0歳が整合（OW補間641万）',
    credibilityDetail:
      '非上場（NTTデータ100%子会社）のため公式平均年収は未公開です。OpenWork（106人）の38.0歳補間値641万円を中心に、OpenMoney（626万）とライトハウス（527万）の差を考慮し590〜690万円としています。',
    salaryByAge: {
      age25: 485,
      age30: 575,
      age35: 635,
      age40: 645,
      age45: null,
      age50: null,
      basisNote:
        'OpenWork（106人）年齢別実測準拠（25:484/30:574/35:633/40:646万）。45歳・50歳は定量統計未確認（課長級以上目安780〜850万超）。',
    },
    corporateNote:
      'NTTデータ100%出資の関西中核会社。2026年4月新卒初任給は大卒27.71万・修士28.57万。doda記載の昨年度賞与実績5ヶ月。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: 'NTTデータ関西公式・新卒採用要項（2026年4月実績）', url: 'https://www.nttdata-kansai.co.jp/' },
      { label: 'マイナビ（38歳・勤続12.9〜13年）／doda（賞与5ヶ月・中途620〜1,000万）' },
      { label: 'OpenWork（106人・579万）／OpenMoney（約42〜43人・626万）／ライトハウス（53人・527万）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '45歳・50歳の定量統計年収',
    ],
  },

  avanade: {
    status: 'estimated',
    primarySalary: 820,
    minSalary: 760,
    maxSalary: 880,
    companyAvgAge: 35.0,
    companyAvgAgeNote: '約35.0歳（doda掲載・OpenWork回答者平均35歳と一致）',
    reviewEstSalary: 820,
    reviewAvgAge: 35.0,
    reviewSampleCount: 298,
    reviewSummary:
      'OpenWork 820万（35歳・298人）／OpenMoney 805〜812万（中央値750万・32.1歳・400件超）／ライトハウス 777万（36.4歳・53人）',
    estimationMethodShort: '実測年齢一致（外資右歪み分布）',
    estimationMethodDetail:
      '日本法人（アバナード株式会社）のデータ。doda平均年齢35.0歳とOpenWork（298人・平均35歳・820万）が完全一致。OpenMoney（中央値750万・平均805〜812万）・LH（777万）と整合し、760〜880万円（代表値820万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '3媒体計750件超・回答年齢と平均年齢35歳が一致（右歪み分布に留意）',
    credibilityDetail:
      'アクセンチュア×マイクロソフト合弁の日本法人（非上場・公式年収非公開）です。回答年齢と全社平均年齢（約35歳）がほぼ一致するため年齢外挿誤差は極小ですが、外資系特有の右に歪んだ分布（400万〜2,000万、OM中央値750万）により平均と中央値に差が出る点に留意してください。',
    salaryByAge: {
      age25: 530,
      age30: 630,
      age35: 790,
      age40: 960,
      age45: 1070,
      age50: 1120,
      basisNote:
        'OpenWork（298人）年齢別実測準拠（25:528/30:629/35:792/40:959/45:1,072/50:1,122万）。外資系のため中央値は平均より低め（OM中央値750万）。',
    },
    corporateNote:
      'アクセンチュア（約8割）×マイクロソフト（約2割）合弁の日本法人「アバナード株式会社」（約1,600名）。アクセンチュア本体とは別法人。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: 'アバナード日本法人公式', url: 'https://www.avanade.com/ja-jp' },
      { label: 'doda（平均年齢35.0歳）／OpenWork（298人・820万）／OpenMoney（400件超・805〜812万）／ライトハウス（53人・777万）' },
    ],
    unconfirmedItems: [
      '公式平均年収（外資非上場のため非公開）',
      '公式な平均勤続年数・インセンティブ支給月数目安',
    ],
  },

  'toshiba-ds': {
    status: 'estimated',
    primarySalary: 755,
    minSalary: 690,
    maxSalary: 820,
    companyAvgAge: 42.9,
    companyAvgAgeNote: '旧単体42.9〜43.6歳（Yahoo!42.9歳／ライトハウス43.6歳・公式非公開）',
    reviewEstSalary: 745,
    reviewAvgAge: 43.6,
    reviewSampleCount: 572,
    reviewSummary:
      '【旧単体残存】Yahoo!しごとカタログ 767万（42.9歳・572件）／ライトハウス 745万（43.6歳・49人）。OpenWork・OpenMoneyは合併に伴い東芝本体へ統合済。',
    estimationMethodShort: '合併消滅・旧単体残存2媒体基準',
    estimationMethodDetail:
      '2026年4月1日付で株式会社東芝に吸収合併・解散済み。残存する旧単体のライトハウス（745万・43.6歳・49人）とYahoo!しごとカタログ（767万・42.9歳・572件）から、690〜820万円（代表値755万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '2026年4月に株式会社東芝へ吸収合併・解散済（OW/OMは統合済）',
    credibilityDetail:
      '2026年4月1日付で親会社の株式会社東芝に吸収合併され消滅法人となっています。OpenWork・OpenMoneyの個別ページは東芝本体へ統合済みのため、旧単体で残るライトハウス（745万）およびYahoo!しごとカタログ（767万）の参考値で表示しています。',
    salaryByAge: {
      age25: null,
      age30: null,
      age35: null,
      age40: null,
      age45: null,
      age50: null,
      basisNote:
        '合併に伴いOpenWork単体年齢別データは取得不可のため未確認（参考：Yahoo!年代別は20代353/30代614/40代780/50代836万、LHは25-29歳491/30-34歳667/50-54歳1,122万）。',
    },
    corporateNote:
      '2026年4月1日付で株式会社東芝へ吸収合併され解散・消滅（2026年度採用も東芝グループ共通へ移行）。東芝情報システム（toshiba-tsys）とは別法人。',
    dataYear: '合併前旧単体残存データ（2025〜2026年）',
    auditedAt: '2026-12-24',
    sources: [
      { label: '東芝公式 吸収合併プレスリリース（2026年4月1日統合）', url: 'https://www.global.toshiba/jp/company/digitalsolution.html' },
      { label: 'Yahoo!しごとカタログ旧TDSL（572件・767万）／ライトハウス旧TDSL（49人・745万）' },
    ],
    unconfirmedItems: [
      '旧単体公式平均年収（非上場および合併消滅）',
      'OpenWork・OpenMoney旧単体集計（東芝本体へ統合済）',
      '25〜50歳の単歳定量年収データ',
    ],
  },

  'tokiomarine-sys': {
    status: 'estimated',
    primarySalary: 785,
    minSalary: 720,
    maxSalary: 850,
    companyAvgAge: 38.5,
    companyAvgAgeNote: '約38〜39歳（マイナビ・doda企業データ・勤続約14年）',
    reviewEstSalary: 620,
    reviewAvgAge: 31.0,
    reviewSampleCount: 208,
    reviewSummary:
      'OpenWork 620万（31歳・208人）／OpenMoney 597万（28.7歳・101人）／ライトハウス 567万（31.2歳・98人）',
    estimationMethodShort: 'OW208人年齢別補間＋役職帯整合',
    estimationMethodDetail:
      'OpenWork（208人）の年齢別カーブ（35歳726万・40歳823万）を平均年齢38.5歳へ線形補間した約794万円を軸に、OpenMoney（597万）・ライトハウス（567万）のやや控えめな水準も加味し、720〜850万円（代表値785万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '3媒体計407人の豊富データと50歳までの年齢別カーブを確認済',
    credibilityDetail:
      '東京海上日動火災保険100%子会社（非上場・公式年収非公開）です。3媒体計407人のデータがあり、OpenWork 38.5歳補間値（約794万）は整合的ですが、管理職登用有無で40代以降の頭打ち差があるため720〜850万円としています。',
    salaryByAge: {
      age25: 480,
      age30: 600,
      age35: 725,
      age40: 825,
      age45: 855,
      age50: 805,
      basisNote:
        'OpenWork（208人）年齢別実測準拠（25:481/30:599/35:726/40:823/45:853/50:805万）。非管理職層は800万前後頭打ち、課長以上は1,000万超。',
    },
    corporateNote:
      '東京海上日動火災保険100%子会社（本体とは別法人）。大卒初任給27.0万・修士29.0万（自己研鑽My SHIFT支援手当2万円込）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: '東京海上日動システムズ公式・新卒採用', url: 'https://www.tmn-systems.co.jp/' },
      { label: 'マイナビ・doda（平均年齢38〜39歳・勤続約14年）／OpenWork（208人）／OpenMoney（101人）／ライトハウス（98人）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '公式な賞与支給月数実績（口コミ目安約4.2〜4.6ヶ月）',
    ],
  },

  musk: {
    status: 'estimated',
    primarySalary: 775,
    minSalary: 710,
    maxSalary: 840,
    companyAvgAge: 40.5,
    companyAvgAgeNote: '40.5歳（マイナビ2026年4月・1,146名・勤続15.6年）',
    reviewEstSalary: 623,
    reviewAvgAge: 32.0,
    reviewSampleCount: 59,
    reviewSummary:
      'OpenWork 623万（32歳・59人）／OpenMoney 628万（29.0歳・42件）／ライトハウス 626万（32.4歳・33人）',
    estimationMethodShort: '3媒体一致＋OW40歳・ベア反映',
    estimationMethodDetail:
      '3媒体とも623〜628万円（29〜32歳）と極めて安定一致。OpenWork 40歳実測770万円（40.5歳平均）をベースに、大卒初任給基本給30.0万円（院卒31.0万）への引き上げ傾向も加味し、710〜840万円（代表値775万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '3媒体平均が623〜628万で一致・40歳OW実測（770万）とも整合',
    credibilityDetail:
      '三菱UFJ信託銀行100%子会社（非上場・公式年収非公開）です。MUITやMUS情報システムとは別法人です。3媒体（計134件）の若手〜中堅平均がほぼ同水準で安定していますが、45歳以上の定量統計がないため710〜840万円としています。',
    salaryByAge: {
      age25: 470,
      age30: 640,
      age35: 735,
      age40: 770,
      age45: null,
      age50: null,
      basisNote:
        'OpenWork（59人）年齢別実測準拠（25:472/30:640/35:734/40:770万）。45歳・50歳は定量統計未確認（管理職GM以上目安1,000〜1,200万）。',
    },
    corporateNote:
      '三菱UFJ信託銀行100%子会社（MUIT・MUS情報システムとは別法人）。新卒初任給基本給は大卒30.0万・院卒31.0万（固定残業なし）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: '三菱UFJトラストシステム公式・新卒採用', url: 'https://www.musk.co.jp/' },
      { label: 'マイナビ（2026年4月1,146名・40.5歳・勤続15.6年）／doda中途（579〜965万）' },
      { label: 'OpenWork（59人・623万）／OpenMoney（42件・628万）／ライトハウス（33人・626万）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '公式な賞与支給月数実績（口コミでは年間約5ヶ月分の言及あり）',
      '45歳・50歳の定量統計年収',
    ],
  },

  'msad-systems': {
    status: 'estimated',
    primarySalary: 670,
    minSalary: 610,
    maxSalary: 730,
    companyAvgAge: 40.0,
    companyAvgAgeNote: '40.0歳（マイナビ ※doda掲載は41.0歳）',
    reviewEstSalary: 532,
    reviewAvgAge: 31.0,
    reviewSampleCount: 157,
    reviewSummary:
      'OpenWork 532万（31歳・157人）／OpenMoney 556万（29.9歳・48人〜）／ライトハウス 534万（33.9歳・74人）',
    estimationMethodShort: '3媒体一致＋OW40歳・等級整合',
    estimationMethodDetail:
      '3媒体（計279人〜）とも532〜556万円と一致。OpenWork 40歳実測661万円（45歳662万円）を中心に、dodaモデル（主任630〜720万・課長補佐760〜860万・課長930〜1,040万）の管理職未投稿分も考慮し、610〜730万円（代表値670万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '3媒体平均が532〜556万で安定一致・OW45歳までのカーブあり',
    credibilityDetail:
      'MS&ADインシュアランスグループHD 100%子会社（非上場・公式年収非公開）です。3媒体で水準が一致しており信頼度は中程度。なおOpenMoneyの別枠カーブ補正（40歳862万）は実態より高めに出るため採用せず、実測ベースに揃えています。',
    salaryByAge: {
      age25: 405,
      age30: 515,
      age35: 620,
      age40: 660,
      age45: 660,
      age50: null,
      basisNote:
        'OpenWork（157人）年齢別実測準拠（25:405/30:515/35:618/40:661/45:662万）。50歳は定量統計未確認（参考：OM MG平均900万・41.5歳）。',
    },
    corporateNote:
      'MS&AD HD 100%子会社（持株会社とは別法人）。技術認定給（Silver1万/Gold3万/Platinum8万）あり。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: 'MS&ADシステムズ公式・新卒採用（2025年4月大卒23.6万/院卒25.1万）', url: 'https://www.ms-ad-sys.com/' },
      { label: 'マイナビ（40歳・1,792名・2025年4月）／doda（41.0歳・モデル年収）' },
      { label: 'OpenWork（157人・532万）／OpenMoney（48人〜・556万）／ライトハウス（74人・534万）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '公式な平均勤続年数・賞与支給月数実績・50歳定量統計',
    ],
  },

  'dl-techx': {
    status: 'estimated',
    primarySalary: 605,
    minSalary: 550,
    maxSalary: 660,
    companyAvgAge: 40.4,
    companyAvgAgeNote: '40.4歳（マイナビ2024年・勤続17.6〜18.4年）',
    reviewEstSalary: 527,
    reviewAvgAge: 31.0,
    reviewSampleCount: 179,
    reviewSummary:
      'OpenWork 527万（31歳・179人）／OpenMoney 543万（29.6歳・40件）／ライトハウス 477万（68人）',
    estimationMethodShort: 'OW179人年齢別＋3媒体折衷',
    estimationMethodDetail:
      'OpenWork（179人）の年齢別カーブ（40歳588万・45歳621万）を40.4歳に当てはめた約591万円をベースに、OpenMoney（543万）・中途求人（570〜960万）およびライトハウス（477万）を勘案し、550〜660万円（代表値605万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      'OW179人の45歳までの年齢別カーブと公式平均40.4歳が安定一致',
    credibilityDetail:
      '非上場（第一ライフグループ完全子会社）のため公式平均年収は未公開です。旧社名（第一生命情報システム／第一生命テクノクロス）時代からの累計179人（OW）データがあり、40歳588万円の穏やかなカーブが確認されています。',
    salaryByAge: {
      age25: 425,
      age30: 535,
      age35: 575,
      age40: 590,
      age45: 620,
      age50: null,
      basisNote:
        'OpenWork（179人）年齢別実測準拠（25:424/30:533/35:573/40:588/45:621万）。50歳は定量統計未確認。管理職昇格で750〜800万以上。',
    },
    corporateNote:
      '2段階の商号変更：第一生命情報システム → 2024年4月1日「第一生命テクノクロス」 → 2026年4月1日「第一ライフテクノクロス（略称DLTX）」。',
    dataYear: '2024〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: '第一ライフテクノクロス公式（2026年4月商号変更・1,593名・大卒27.05万/院卒27.95万）', url: 'https://www.dl-techx.co.jp/' },
      { label: 'マイナビ（40.4歳・勤続17.6〜18.4年）／OpenWork（179人・527万）／OpenMoney（40件・543万）／ライトハウス（68人・477万）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '50歳時点の定量統計年収・賞与支給月数実績',
    ],
  },

  'nri-netcom': {
    status: 'estimated',
    primarySalary: 810,
    minSalary: 740,
    maxSalary: 880,
    companyAvgAge: 37.0,
    companyAvgAgeNote: '37.0歳（マイナビ2026年4月・勤続10.7年 ※doda 36.6歳）',
    reviewEstSalary: 685,
    reviewAvgAge: 31.1,
    reviewSampleCount: 35,
    reviewSummary:
      'OpenWork 685万（31.1歳・35人）／OpenMoney 673万（29.2歳・33件）／ライトハウス 673万（32.4歳・25人）',
    estimationMethodShort: '3媒体一致＋公式モデル年収補正',
    estimationMethodDetail:
      '3媒体（計93件）の若手〜32歳平均は673〜685万円で一致。OpenWork 35歳は727万円だが、公式新卒8年目主任790万円・公式中途モデル（35歳850万〜・38歳1,050万〜）・賞与比率約29%を踏まえ、平均37.0歳として740〜880万円（代表値810万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '3媒体平均673〜685万が一致＋公式モデル年収を確認（二次情報820万注記）',
    credibilityDetail:
      '親会社NRI（1,333万円）とは別法人です。法定開示の平均年収はありません（なお外部メディア「高専プラス」に2024年度820万円の記載あり※一次ソース未確認）。3媒体水準と公式モデル年収（35歳850万〜）から740〜880万円としています。',
    salaryByAge: {
      age25: null,
      age30: 670,
      age35: 730,
      age40: null,
      age45: null,
      age50: null,
      basisNote:
        'OpenWork（35人）の30歳672万・35歳727万準拠。25歳単歳は未確認（参考：LH 25〜29歳帯平均583万）。40〜50歳は定量統計未確認（参考：公式中途38歳モデル1,050万〜）。',
    },
    corporateNote:
      'NRIグループの中核Web/IT企業（親会社NRIとは別給与体系）。東京勤務の住宅手当5万円込の初任給は大卒32.65万・修士35.45万。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: 'NRIネットコム公式採用（新卒モデル2年目530/4年目650/8年目790万・中途モデル30〜38歳）', url: 'https://www.nri-net.com/' },
      { label: 'マイナビ（2026年4月37.0歳・約570名・勤続10.7年）' },
      { label: 'OpenWork（35人・685万）／OpenMoney（33件・673万）／ライトハウス（25人・673万）' },
    ],
    unconfirmedItems: [
      '一次ソースでの公式平均年収（二次情報820万は別会社数値混入の可能性あり未確認扱い）',
      '25歳・40歳・45歳・50歳の定量統計年収',
    ],
  },

  'hitachi-systems-es': {
    status: 'estimated',
    primarySalary: 610,
    minSalary: 560,
    maxSalary: 660,
    companyAvgAge: 41.8,
    companyAvgAgeNote: '41.8歳（マイナビ・勤続18.0年）',
    reviewEstSalary: 529,
    reviewAvgAge: 32.0,
    reviewSampleCount: 77,
    reviewSummary:
      'OpenWork 529万（32歳・77人）／OpenMoney 519万（29.2歳・19人〜）／ライトハウス 505〜506万（34〜34.5歳・50〜52人）',
    estimationMethodShort: '3媒体一致＋OW40〜45歳補間',
    estimationMethodDetail:
      '3媒体（計146人〜）が505〜529万円で一致。OpenWorkの年齢別カーブ（40歳595万・45歳609万）を公式平均年齢41.8歳へ補間すると約600万円で、doda求人（522〜836万）等とも整合するため560〜660万円（代表値610万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '3媒体平均505〜529万とOW41.8歳補間値（約600万）が整合',
    credibilityDetail:
      '日立システムズ100%子会社（非上場・公式年収非公開）です。親会社の日立システムズや日立製作所とは明確に別水準です。45歳までの年齢別カーブが滑らかで推定誤差は比較的小さめです。',
    salaryByAge: {
      age25: 435,
      age30: 505,
      age35: 565,
      age40: 595,
      age45: 610,
      age50: null,
      basisNote:
        'OpenWork（77人）年齢別実測準拠（25:436/30:506/35:566/40:595/45:609万）。50歳は定量統計未確認。',
    },
    corporateNote:
      '日立システムズ100%子会社。最新新卒初任給は大卒28.7万・修士31.2万。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: '日立システムズエンジニアリングサービス公式・新卒採用', url: 'https://www.hitachi-systems-es.co.jp/' },
      { label: 'マイナビ（41.8歳・勤続18.0年）／doda（2,146名・522〜836万）' },
      { label: 'OpenWork（77人・529万）／OpenMoney（19人〜・519万）／ライトハウス（50〜52人・505〜506万）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '50歳時点の定量統計年収・公式な賞与支給月数実績',
    ],
  },

  'kampo-ss': {
    status: 'estimated',
    primarySalary: 600,
    minSalary: 540,
    maxSalary: 660,
    companyAvgAge: 35.4,
    companyAvgAgeNote: '35.4歳（マイナビ・勤続9.2年 ※doda掲載は37.1歳）',
    reviewEstSalary: 514,
    reviewAvgAge: 29.0,
    reviewSampleCount: 75,
    reviewSummary:
      'OpenWork 514万（29歳・75人）／OpenMoney 468万（27.2歳・29人）／ライトハウス 515万（32.4歳・43人）',
    estimationMethodShort: '3媒体整合＋OW35歳偏り割引',
    estimationMethodDetail:
      'マイナビ平均年齢は35.4歳（旧設定41.2歳から大幅訂正）。OpenWork 35歳694万円は30歳516万からの急伸（+178万）でサンプル偏り・上振れ疑いが強いため割り引き、ライトハウス32.4歳515万・doda賞与5.85ヶ月目安・初任給水準を踏まえ540〜660万円（代表値600万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      'OW35歳値（694万）の急伸偏りとLH32.4歳（515万）の乖離が大きいため参考幅',
    credibilityDetail:
      'かんぽ生命保険100%子会社（非上場・公式年収非公開）です。平均年齢35.4歳と若めですが、OpenWork 35歳推定694万円とライトハウス32.4歳515万円の乖離が大きく、40歳以上の定量統計も不足しているため540〜660万円としています。',
    salaryByAge: {
      age25: 425,
      age30: 515,
      age35: 695,
      age40: null,
      age45: null,
      age50: null,
      basisNote:
        'OpenWork（75人）実測準拠。※35歳695万は30歳516万比+178万とサンプル偏り・上振れの疑いあり。40〜50歳は定量統計未確認（口コミモデル：40歳課長約700万）。',
    },
    corporateNote:
      'かんぽ生命保険100%子会社。残業代1分単位全額支給・doda求人賞与記載5.85ヶ月分。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: 'かんぽシステムソリューションズ公式・新卒採用', url: 'https://www.kamposol.jp-life.japanpost.jp/' },
      { label: 'マイナビ（35.4歳・勤続9.2年・856名）／doda（37.1歳・賞与5.85ヶ月記載）' },
      { label: 'OpenWork（75人・514万）／OpenMoney（29人・468万）／ライトハウス（43人・515万）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '40歳・45歳・50歳の定量統計年収',
    ],
  },

  'mus-is': {
    status: 'estimated',
    primarySalary: 780,
    minSalary: 710,
    maxSalary: 850,
    companyAvgAge: 36.2,
    companyAvgAgeNote: '約36.2歳（マイナビ ※キャリタスで34.8歳・36.2歳の両記載あり・勤続12.0年）',
    reviewEstSalary: 667,
    reviewAvgAge: 30.0,
    reviewSampleCount: 19,
    reviewSummary:
      'OpenWork 667万（30歳・19人）／OpenMoney 701万（31.1歳・中央値666万・件数未確認）／ライトハウス非表示',
    estimationMethodShort: '少数サンプル＋初任給30万整合',
    estimationMethodDetail:
      '回答数が少なく年齢別統計が未確認。ただし30〜31歳時点で667〜701万円、公式大卒初任給基本給30.0万円（院卒31.0万）、HRMOS中途630〜900万円、平均年齢約35〜36歳という材料から、710〜850万円（代表値780万円）と広めに推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '口コミ回答数少なめ（OW19人）・年齢別統計未確認のため広い参考幅',
    credibilityDetail:
      '三菱UFJ証券HD 100%子会社（約310名・非上場・公式年収非公開）です。銀行系MUITや信託系MUSKとは別法人です。口コミ母数が少なく賞与の親会社（MUMSS）業績連動性も大きいため710〜850万円の参考幅としています。',
    salaryByAge: {
      age25: null,
      age30: null,
      age35: null,
      age40: null,
      age45: null,
      age50: null,
      basisNote:
        '各媒体とも体系的な年齢別統計は未確認（参考：OW平均30歳=667万・OM平均31.1歳=701万・OM個別事例40歳上級SE1,000万）。',
    },
    corporateNote:
      '三菱UFJ証券HD 100%子会社（登記：エム・ユー・エス情報システム）。銀行系MUIT・信託系MUSKとは別法人。大卒初任給基本給30.0万・院卒31.0万。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: 'MUS情報システム公式・新卒採用（大卒30.0万/院卒31.0万）', url: 'https://www.is.sc.mufg.jp/' },
      { label: 'マイナビ（36.2歳・勤続12.0年・売上57.36億）／キャリタス（34.8歳・36.2歳記載）／HRMOS（630〜900万）' },
      { label: 'OpenWork（19人・667万）／OpenMoney（701万・31.1歳）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      'OpenMoney回答件数・ライトハウス集計値',
      '25〜50歳の体系的な年齢別年収統計・賞与支給月数実績',
    ],
  },

  'sakura-is': {
    status: 'estimated',
    primarySalary: 590,
    minSalary: 540,
    maxSalary: 640,
    companyAvgAge: 41.6,
    companyAvgAgeNote: '41.6歳（マイナビ ※doda掲載は40.3歳と相違・勤続15.6年）',
    reviewEstSalary: 485,
    reviewAvgAge: 32.0,
    reviewSampleCount: 93,
    reviewSummary:
      'OpenWork 485万（32歳・93人）／OpenMoney 506万（28.3歳・15件）／ライトハウス 485万（35.4歳・64人）',
    estimationMethodShort: '3媒体一致＋dodaモデル整合',
    estimationMethodDetail:
      '3媒体（計172件）が485〜506万円と完全一致。OpenWork 40歳実測572万円およびdodaモデル年収（27歳448万・37歳590万・44歳マネージャー751万）を踏まえ、平均年齢41.6歳として540〜640万円（代表値590万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '3媒体平均が485〜506万で完全一致・dodaモデルとも整合',
    credibilityDetail:
      'オージス総研51%・三井住友銀行49%出資の非上場SIer（公式年収非公開）です。3媒体すべてで500万円前後に揃っており、月平均残業10.3時間の低残業（残業代が少ない）とdodaモデル年収が整合する安定した推定です。',
    salaryByAge: {
      age25: 390,
      age30: 480,
      age35: 540,
      age40: 570,
      age45: null,
      age50: null,
      basisNote:
        'OpenWork（93人）年齢別実測準拠（25:388/30:481/35:538/40:572万）。45歳・50歳は定量統計未確認（参考：doda 44歳マネージャー751万）。',
    },
    corporateNote:
      'オージス総研51%・三井住友銀行49%合弁（両親会社とは別法人）。月平均残業10時間18分（2026年3月末実績）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: 'さくら情報システム公式（2026年3月末人的資本・大卒24.55万［昼食手当5.5千円込］）', url: 'https://www.sakura-is.co.jp/' },
      { label: 'マイナビ（41.6歳）／doda（40.3歳※相違・モデル年収27歳448/37歳590/44歳751万）' },
      { label: 'OpenWork（93人・485万）／OpenMoney（15件・506万）／ライトハウス（64人・485万）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '45歳・50歳の定量統計年収',
    ],
  },

  'orix-sys': {
    status: 'estimated',
    primarySalary: 845,
    minSalary: 770,
    maxSalary: 920,
    companyAvgAge: 39.9,
    companyAvgAgeNote: '39.9歳（公式採用・HRMOS・勤続約11.7年・386名［2026/7］）',
    reviewEstSalary: 836,
    reviewAvgAge: 38.0,
    reviewSampleCount: 24,
    reviewSummary:
      'OpenWork 836万（38歳・24人）／OpenMoney 773万（29.9歳・22件）／ライトハウス 764万（37.5歳・15人）',
    estimationMethodShort: 'OW38歳＋公式中途モデル整合（少人数）',
    estimationMethodDetail:
      '公式平均年齢39.9歳に対しOpenWork（38歳836万）・ライトハウス（37.5歳764万）で72万円差、かつ計61件と母数が少ない。ただし初任給31.0万円（所定7h）・公式中途モデル（30歳874〜900万・36歳972〜1,000万〜）が高水準である点を織り込み、770〜920万円（代表値845万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '口コミ回答数が計61件と少なめ・OW（836万）とLH（764万）の差あり',
    credibilityDetail:
      'オリックス100%子会社（約386名・非上場・公式年収非公開）です。初任給31万円・中途モデル年収が高水準のため旧推定（775万）より上方修正していますが、サンプル母数が少なくLH（764万）との開きもあるため770〜920万円の参考幅としています。',
    salaryByAge: {
      age25: null,
      age30: null,
      age35: null,
      age40: null,
      age45: null,
      age50: null,
      basisNote:
        '各媒体とも体系的な年齢別統計は未確認（参考：公式中途求人モデル26歳700万・30歳874〜900万・36歳972〜1,000万〜／OW38歳平均836万）。',
    },
    corporateNote:
      'オリックス100%子会社（本体とは別法人）。所定労働時間1日7時間・大卒/修士初任給31.0万円（時間外・住宅手当別途）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: 'オリックス・システム公式・新卒採用（初任給31.0万・有給消化84%）', url: 'https://www.orix.co.jp/sys/' },
      { label: 'HRMOS（2026年7月386名・39.9歳・中途モデル）／doda（30歳874万/36歳972万）' },
      { label: 'OpenWork（24人・836万）／OpenMoney（22件・773万）／ライトハウス（15人・764万）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '25〜50歳の体系的な年齢別年収統計・賞与支給月数実績',
    ],
  },

  'nx-infosys': {
    status: 'estimated',
    primarySalary: 515,
    minSalary: 460,
    maxSalary: 570,
    companyAvgAge: 37.0,
    companyAvgAgeNote: '約37.0歳（マイナビ ※doda掲載は36.0歳）',
    reviewEstSalary: 483,
    reviewAvgAge: 34.0,
    reviewSampleCount: 18,
    reviewSummary:
      'OpenWork 483万（34歳・18人）／OpenMoney 420〜483万（中央400万・件数未確認）／ライトハウス 393万（31.7歳・10人）',
    estimationMethodShort: '少数サンプル実測＋求人レンジ整合',
    estimationMethodDetail:
      '3媒体とも400〜483万円台で回答数が極めて少ない。doda中途求人（一般400〜625万・リーダー480〜807万）・平均年齢37歳（旧設定40.4歳より若い）を踏まえ、旧過大推定（735万）を是正し460〜570万円（代表値515万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '口コミ回答数が極めて少なめ（OW18人・LH10人）・年齢別統計なし',
    credibilityDetail:
      'NIPPON EXPRESS HD 100%子会社（旧・日通情報システム、非上場・公式年収非公開）です。3媒体とも母数が非常に少ないですが、いずれも500万円未満の水準で旧推定（735万）とは大きく乖離していたため460〜570万円の参考幅としています。',
    salaryByAge: {
      age25: null,
      age30: null,
      age35: null,
      age40: null,
      age45: null,
      age50: null,
      basisNote:
        '各媒体とも体系的な年齢別統計は未確認（参考：OM個別事例28歳リーダー520万・LH平均31.7歳393万・OW平均34歳483万）。',
    },
    corporateNote:
      '2022年1月4日に「日通情報システム」から「NX情報システム」へ商号変更。NXHD 100%子会社。大卒/院卒初任給25.0万円。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: 'NX情報システム公式', url: 'https://www.nx-infosys.com/' },
      { label: 'マイナビ（37歳・大卒25.0万）／doda（36.0歳・一般430〜625万/リーダー480〜807万）' },
      { label: 'OpenWork（18人・483万）／OpenMoney（420〜483万）／ライトハウス（10人・393万）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '公式平均勤続年数・OpenMoney回答件数',
      '25〜50歳の体系的な年齢別年収統計',
    ],
  },

  'intage-technosphere': {
    status: 'estimated',
    primarySalary: 700,
    minSalary: 620,
    maxSalary: 780,
    companyAvgAge: null,
    companyAvgAgeNote: '未確認（公式一次非公開／外部サイト推計42.4歳）',
    reviewEstSalary: 615,
    reviewAvgAge: 31.0,
    reviewSampleCount: 33,
    reviewSummary:
      'OpenWork 615万（31歳・33人）／OpenMoney 680万（29.8歳・件数未確認）／ライトハウス 575万（36.2歳・20人）',
    estimationMethodShort: '3媒体＋dodaモデル折衷（広幅）',
    estimationMethodDetail:
      '公式平均年齢が未確認（外部推計42.4歳）で回答数も少なめ。OW（31歳615万・35歳718万）・OM（29.8歳680万）と、LH（36.2歳575万）・doda過去モデル（30歳600万・35歳650万）に乖離があるため、東京勤務初任給29.7万も加味し620〜780万円（代表値700万円）と広めに推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '公式平均年齢未確認・回答数少なめ・媒体差（575〜680万）が大きいため参考幅',
    credibilityDetail:
      'インテージHD 100%子会社（NTTドコモグループ傘下・非上場・公式年収非公開）です。親会社インテージHD（950万）とは別法人です。媒体間で差が大きく公式平均年齢も未確認のため620〜780万円としています。',
    salaryByAge: {
      age25: 520,
      age30: 605,
      age35: 720,
      age40: null,
      age45: null,
      age50: null,
      basisNote:
        'OpenWork（33人）実測準拠（25:520/30:606/35:718万）。※35歳720万はdoda過去モデル650万・LH36.2歳平均575万と乖離大のため注意。40〜50歳は未確認。',
    },
    corporateNote:
      '英語正式表記は INTAGE TECHNOSPHERE Inc.（Intage Technosophiaは誤記）。2023年親会社がNTTドコモ連結子会社化、2025年7月1日データエイジを吸収合併。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-24',
    sources: [
      { label: 'インテージテクノスフィア公式（2026年7月502名・東京初任給大卒29.7万/院卒30.7万）', url: 'https://www.intage-technosphere.co.jp/' },
      { label: 'マイナビ（勤続15.5〜15.9年・賞与一般平均約3.9ヶ月）／doda（モデル28歳529/30歳600/35歳650万）' },
      { label: 'OpenWork（33人・615万）／OpenMoney（680万・29.8歳）／ライトハウス（20人・575万）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開・外部697万表記は一次裏付けなし）',
      '公式一次資料での全社員平均年齢（外部42.4歳）',
      'OpenMoney回答件数・40〜50歳の定量統計年収',
    ],
  },

  // ===== 新規拡充 SIer 20社（2026-12-25 調査・独立再検証完了） =====
  nsd: {
    status: 'official',
    officialSourceLabel: '2026年3月期（第57期）有価証券報告書 単体平均（7,510千円）',
    primarySalary: 751,
    minSalary: 751,
    maxSalary: 751,
    companyAvgAge: 39.2,
    companyAvgAgeNote: '39.2歳（2026年3月期有報単体・勤続14.9年・単体3,305名）',
    reviewEstSalary: 566,
    reviewAvgAge: 31.0,
    reviewSampleCount: 245,
    reviewSummary:
      'OpenWork 566万（31歳・245人）／OpenMoney 642万（31.0歳・46件）／ライトハウス 537万（32.9歳・116人）',
    estimationMethodShort: '有報公表値（2026年3月期）',
    estimationMethodDetail:
      '2026年3月期（第57期）有価証券報告書の提出会社（事業会社単体）平均年間給与7,510千円（751万円・前期716万円比+4.8%）を公式値として採用。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary:
      '東証プライム上場・事業会社単体の2026年3月期有報（751万円・39.2歳）を採用',
    credibilityDetail:
      '東証プライム上場の事業会社単体（3,305名）による2026年3月期有報の公式値です。2026年4月入社の東京大卒初任給は地域手当9万円込で34.0万円へ引き上げられています。',
    salaryByAge: {
      age25: 465,
      age30: 565,
      age35: 587,
      age40: 622,
      age45: 702,
      age50: null,
      basisNote:
        'OpenWork（245人）年齢別実測準拠。50歳は定量統計未確認。有報751万円は近年のベースアップ・管理職層を含む単体実績。',
    },
    corporateNote:
      '旧・日本システムディベロップメント（2010年10月商号変更）。連結売上1,178.1億円（2026年3月期）。東京地区大卒初任給34.0万円（地域手当9万円込）。',
    dataYear: '2026年3月期有報',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'NSD公式・新卒採用（2026年4月東京大卒初任給34.0万）', url: 'https://www.nsd.co.jp/' },
      { label: '2026年3月期（第57期）有価証券報告書（7,510千円・39.2歳・勤続14.9年）' },
      { label: 'OpenWork（245人・566万）／OpenMoney（46件・642万）／ライトハウス（116人・537万）' },
    ],
    unconfirmedItems: ['50歳時点の定量統計年収'],
  },

  comture: {
    status: 'official',
    officialSourceLabel: '2026年3月期（第42期）有価証券報告書 単体7百万円（※百万円未満切捨て表記）',
    primarySalary: 700,
    minSalary: 700,
    maxSalary: 700,
    companyAvgAge: 35.5,
    companyAvgAgeNote: '35.5歳（2026年3月期有報単体・勤続8.7年・単体1,667名）',
    reviewEstSalary: 512,
    reviewAvgAge: 31.0,
    reviewSampleCount: 189,
    reviewSummary:
      'OpenWork 512万（31歳・189人）／OpenMoney 505万（28.6歳・約97件）／ライトハウス 481万（31.8歳・74人）',
    estimationMethodShort: '有報公表値（百万円切捨て注記）',
    estimationMethodDetail:
      '2026年3月期（第42期）有価証券報告書の単体平均年間給与「7百万円（700万円）」を採用。なお有報は百万円未満切捨て開示のため、前期6百万円表記の実数は公式非財務データで659万円（対前期+7.3%で実数は約707万円水準）。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary:
      '2026年3月期有報単体「7百万円」（百万円未満切捨て／実数約707万水準）を採用',
    credibilityDetail:
      '東証プライム上場の事業会社単体（1,667名）の2026年3月期有報公式値です。有報表記は百万円単位切捨てのため前期6百万円→当期7百万円と表示されますが、公式サステナビリティ非財務データ実数は前期659万円（対前期+7.3%）であり、堅実な賃上げ推移が確認されています。',
    salaryByAge: {
      age25: 434,
      age30: 511,
      age35: 544,
      age40: 560,
      age45: 584,
      age50: 625,
      basisNote:
        'OpenWork（189人）年齢別実測準拠。有報平均（35.5歳700万超）とは賞与連動・近年の賃上げ・管理職層比率の差がある点に留意。',
    },
    corporateNote:
      '有報の平均年間給与は百万円単位（百万円未満切捨て）開示。前期公式非財務データ実数は659万円（対前期+7.3%）。連結売上381.1億円（2026年3月期）。',
    dataYear: '2026年3月期有報',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'コムチュア公式・IR有報ライブラリ', url: 'https://www.comture.com/ir/library/securities.html' },
      { label: 'コムチュア公式サステナビリティ非財務データ（前期実数659万・対前期+7.3%）', url: 'https://www.comture.com/' },
      { label: 'OpenWork（189人・512万）／OpenMoney（約97件・505万）／ライトハウス（74人・481万）' },
    ],
    unconfirmedItems: ['2026年3月期の千円単位の厳密実数（有報は百万円未満切捨て表記）'],
  },

  systena: {
    status: 'official',
    officialSourceLabel: '2026年3月期（第44期）有価証券報告書 単体平均（5,195千円）',
    primarySalary: 519,
    minSalary: 519,
    maxSalary: 519,
    companyAvgAge: 31.2,
    companyAvgAgeNote: '31.2歳（2026年3月期有報単体・勤続6.3年・単体3,856名）',
    reviewEstSalary: 414,
    reviewAvgAge: 29.0,
    reviewSampleCount: 927,
    reviewSummary:
      'OpenWork 414万（29歳・927人）／OpenMoney 418万（26.6歳・約117〜120件）／ライトハウス 394万（28.6歳・653人）',
    estimationMethodShort: '有報公表値（2026年3月期）',
    estimationMethodDetail:
      '2026年3月期（第44期）有価証券報告書の提出会社単体平均年間給与5,194,782円（約519万円・前期474万円）を公式値として採用。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary:
      '東証プライム上場・事業会社単体の2026年3月期有報（519.5万円・31.2歳）を採用',
    credibilityDetail:
      '東証プライム上場の事業会社単体（3,856名）による2026年3月期有報の公式値です。平均年齢31.2歳と非常に若い構成のため額面は控えめですが、前期（474万円）から大幅改善しています。',
    salaryByAge: {
      age25: 371,
      age30: 421,
      age35: 468,
      age40: 514,
      age45: 560,
      age50: 595,
      basisNote: 'OpenWork（927人）年齢別実測準拠。',
    },
    corporateNote:
      '連結売上944.2億円・連結5,301名（2026年3月期）。2027年卒SE初任給27.5万円（東京・名古屋）。',
    dataYear: '2026年3月期有報',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'システナ公式・IR有報ライブラリ', url: 'https://www.systena.co.jp/ir/library/security.html' },
      { label: '2026年3月期（第44期）有価証券報告書（5,194,782円・31.2歳・勤続6.3年）' },
      { label: 'OpenWork（927人・414万）／OpenMoney（117〜120件・418万）／ライトハウス（653人・394万）' },
    ],
    unconfirmedItems: ['借上社宅（最長3年）の具体的な自己負担額上限'],
  },

  nsw: {
    status: 'official',
    officialSourceLabel: '2026年3月期（第60期）有価証券報告書 単体平均（6,490千円）',
    primarySalary: 649,
    minSalary: 649,
    maxSalary: 649,
    companyAvgAge: 41.3,
    companyAvgAgeNote: '41.3歳（2026年3月期有報単体・勤続14.0年・単体2,070名）',
    reviewEstSalary: 498,
    reviewAvgAge: 31.0,
    reviewSampleCount: 139,
    reviewSummary:
      'OpenWork 498万（31歳・139人）／OpenMoney 510万（28.9歳・約28件）／ライトハウス 486万（32.1歳・74人）',
    estimationMethodShort: '有報公表値（2026年3月期）',
    estimationMethodDetail:
      '2026年3月期（第60期）有価証券報告書の提出会社単体平均年間給与6,490千円（649万円・前期631万円）を公式値として採用。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary:
      '東証プライム上場・事業会社単体の2026年3月期有報（649万円・41.3歳）を採用',
    credibilityDetail:
      '東証プライム上場の事業会社単体（2,070名）による2026年3月期有報の公式値です。2022年8月に日本システムウエアからNSWへ社名変更しています。',
    salaryByAge: {
      age25: 415,
      age30: 477,
      age35: 537,
      age40: 600,
      age45: 664,
      age50: 715,
      basisNote: 'OpenWork（139人）年齢別実測準拠。',
    },
    corporateNote:
      '旧・日本システムウエア（2022年8月商号変更）。連結売上524.3億円（2026年3月期）。2026年4月大卒初任給28.0万円（東京・世帯主住宅手当込）。',
    dataYear: '2026年3月期有報',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'NSW公式・IR有報ライブラリ', url: 'https://www.nsw.co.jp/ir/library/yuho.html' },
      { label: '2026年3月期（第60期）有価証券報告書（6,490千円・41.3歳・勤続14.0年）' },
      { label: 'OpenWork（139人・498万）／OpenMoney（約28件・510万）／ライトハウス（74人・486万）' },
    ],
    unconfirmedItems: [],
  },

  techmatrix: {
    status: 'official',
    officialSourceLabel: '2026年3月期（第42期）有価証券報告書 単体平均（8,464千円）',
    primarySalary: 846,
    minSalary: 846,
    maxSalary: 846,
    companyAvgAge: 38.0,
    companyAvgAgeNote: '38.0歳（2026年3月期有報単体・勤続8.5年・単体666名）',
    reviewEstSalary: 643,
    reviewAvgAge: 31.0,
    reviewSampleCount: 55,
    reviewSummary:
      'OpenWork 643万（31歳・55人）／OpenMoney 752万（31.8歳・51件/35人）／ライトハウス 619万（33.5歳・36人）',
    estimationMethodShort: '有報公表値（2026年3月期）',
    estimationMethodDetail:
      '2026年3月期（第42期）有価証券報告書の提出会社単体平均年間給与8,464千円（約846万円・前期833万円）を公式値として採用。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary:
      '東証プライム上場・事業会社単体の2026年3月期有報（846.4万円・38.0歳）を採用',
    credibilityDetail:
      '東証プライム上場の事業会社単体（666名）による2026年3月期有報の公式値です。平均年齢38.0歳で846万円と独立系トップクラスの高水準で、OpenWork 40歳推定（862万円）とも整合しています。',
    salaryByAge: {
      age25: null,
      age30: 596,
      age35: 731,
      age40: 862,
      age45: null,
      age50: null,
      basisNote:
        'OpenWork（55人）の30/35/40歳実測準拠。25歳・45歳・50歳は定量統計未確認。',
    },
    corporateNote:
      '連結売上収益717.3億円（IFRS・2026年3月期）。新卒借上社宅は自己負担1.7〜2.6万円と手厚いが3年間限定。',
    dataYear: '2026年3月期有報',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'テクマトリックス公式・IR有報ライブラリ', url: 'https://www.techmatrix.co.jp/ir/library/yuho.html' },
      { label: '2026年3月期（第42期）有価証券報告書（8,464千円・38.0歳・勤続8.5年）' },
      { label: 'OpenWork（55人・643万）／OpenMoney（35人・752万）／ライトハウス（36人・619万）' },
    ],
    unconfirmedItems: ['25歳・45歳・50歳の定量統計年収'],
  },

  cac: {
    status: 'official',
    officialSourceLabel: 'マイナビ公式企業データ（事業会社シーエーシー単体・2025年度実績）',
    primarySalary: 658,
    minSalary: 658,
    maxSalary: 658,
    companyAvgAge: 40.5,
    companyAvgAgeNote: '40.5歳（マイナビ公式データ・勤続12.5年・単体1,422名［2025/12末］）',
    reviewEstSalary: 502,
    reviewAvgAge: 31.0,
    reviewSampleCount: 128,
    reviewSummary:
      'OpenWork 502万（31歳・128人）／OpenMoney 494万（27.6歳・34件）／ライトハウス 461万（34.7歳・66人）',
    estimationMethodShort: '公式公表（事業会社単体）',
    estimationMethodDetail:
      '新卒採用主体の中核事業会社「株式会社シーエーシー（1,422名）」のマイナビ公式企業データ（2025年度実績：平均給与658万円・平均年齢40.5歳）を採用。純粋持株会社CAC Holdings（プライム4725・85名）の有報945.6万円とは明確に区別。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary:
      '事業会社シーエーシー単体の公式平均給与658万円（40.5歳）を採用（持株946万と区別）',
    credibilityDetail:
      '上場親会社「CAC Holdings（4725）」の2025年12月期有報平均年収は945.6万円ですが、従業員85名の純粋持株会社の数値です。新卒が入社する現場SIer「株式会社シーエーシー（1,422名）」単体の公式平均給与は658万円であり、混同を避けて事業会社単体の公式値を採用しています。',
    salaryByAge: {
      age25: 409,
      age30: 497,
      age35: 535,
      age40: 586,
      age45: 678,
      age50: null,
      basisNote:
        '事業会社シーエーシー（日本橋箱崎町SIer）のOpenWork（128人）年齢別実測準拠。50歳未確認。',
    },
    corporateNote:
      '上場親会社CAC Holdings（4725）の100%中核事業子会社（単体売上300.9億円・1,422名）。親会社有報945.6万円（85名）とは別水準。',
    dataYear: '2025年度実績（2025年12月期）',
    auditedAt: '2026-12-25',
    sources: [
      { label: '株式会社シーエーシー公式', url: 'https://www.cac.co.jp/' },
      { label: 'CAC Holdings公式（参考：2025/12期有報 HD単体945.6万・85名）', url: 'https://www.cac-holdings.com/' },
      { label: 'マイナビ公式データ（シーエーシー単体658万・40.5歳・勤続12.5年）／OW（128人）／OM（34件）／LH（66人）' },
    ],
    unconfirmedItems: ['50歳時点の定量統計年収・住宅手当の具体的な支給上限額'],
  },

  ines: {
    status: 'official',
    officialSourceLabel: '2026年3月期（第64期）有価証券報告書 単体平均（7,064千円）',
    primarySalary: 706,
    minSalary: 706,
    maxSalary: 706,
    companyAvgAge: 41.5,
    companyAvgAgeNote: '41.45歳（2026年3月期有報単体・勤続17.29年・単体870名）',
    reviewEstSalary: 535,
    reviewAvgAge: 31.0,
    reviewSampleCount: 132,
    reviewSummary:
      'OpenWork 535万（31歳・132人）／OpenMoney 563万（32.8歳・16件）／ライトハウス 505万（33.4歳・66人）',
    estimationMethodShort: '有報公表値（2026年3月期）',
    estimationMethodDetail:
      '2026年3月期（第64期）有価証券報告書の提出会社単体平均年間給与7,063,658円（約706万円・前期703万円）を公式値として採用。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary:
      '東証プライム上場・事業会社単体の2026年3月期有報（706.4万円・41.5歳）を採用',
    credibilityDetail:
      '東証プライム上場の事業会社単体（870名）による2026年3月期有報の公式値です。平均勤続17.29年の高い定着率と三菱総研（19.5%出資）との業務資本提携が特徴です。',
    salaryByAge: {
      age25: 420,
      age30: 508,
      age35: 584,
      age40: 638,
      age45: 671,
      age50: null,
      basisNote: 'OpenWork（132人）年齢別実測準拠。50歳は定量統計未確認。',
    },
    corporateNote:
      '三菱総合研究所が筆頭株主（約19.5%）。2026年3月期連結売上366.2億円（前期405.6億円、自治体標準化移行時期影響等で減収）。',
    dataYear: '2026年3月期有報',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'アイネス公式・新卒採用（大卒24.3万［テレワーク手当3千円込］）', url: 'https://www.ines.co.jp/' },
      { label: '2026年3月期（第64期）有価証券報告書（7,063,658円・41.45歳・勤続17.29年）' },
      { label: 'OpenWork（132人・535万）／OpenMoney（16件・563万）／ライトハウス（66人・505万）' },
    ],
    unconfirmedItems: ['50歳時点の定量統計年収'],
  },

  ryoyu: {
    status: 'official',
    officialSourceLabel: '2026年3月期（第58期）有価証券報告書 単体平均（7,823千円）',
    primarySalary: 782,
    minSalary: 782,
    maxSalary: 782,
    companyAvgAge: 44.2,
    companyAvgAgeNote: '44.2歳（2026年3月期有報単体・勤続19.3年・単体1,246名）',
    reviewEstSalary: 536,
    reviewAvgAge: 32.0,
    reviewSampleCount: 58,
    reviewSummary:
      'OpenWork 536万（32歳・58人）／OpenMoney 566万（29.0歳・8件）／ライトハウス 499万（37.0歳・48人）',
    estimationMethodShort: '有報公表値（2026年3月期）',
    estimationMethodDetail:
      '2026年3月期（第58期）有価証券報告書の提出会社単体平均年間給与7,823,033円（約782万円・前期758.4万円比+3.2%）を公式値として採用。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary:
      '東証スタンダード上場・事業会社単体の2026年3月期有報（782.3万円・44.2歳）を採用',
    credibilityDetail:
      '三菱重工業の持分法適用関連会社（31.18%出資）である事業会社単体の2026年3月期有報公式値です。平均年齢44.2歳・勤続19.3年と年功色が強いため、若手〜30代実態（OW30歳475万）とは差がある点に留意してください。',
    salaryByAge: {
      age25: null,
      age30: 475,
      age35: 552,
      age40: 605,
      age45: null,
      age50: null,
      basisNote:
        'OpenWork（58人）の30/35/40歳実測準拠。25歳・45歳・50歳は定量統計未確認。',
    },
    corporateNote:
      '三菱重工向け売上高が連結432.3億円の52.2%を占める。大卒初任給26.44万円・月残業13〜15時間。',
    dataYear: '2026年3月期有報',
    auditedAt: '2026-12-25',
    sources: [
      { label: '菱友システムズ公式・IR・採用', url: 'https://www.ryoyu.co.jp/' },
      { label: '2026年3月期（第58期）有価証券報告書（7,823,033円・44.2歳・勤続19.3年）' },
      { label: 'OpenWork（58人・536万）／OpenMoney（8件・566万）／ライトハウス（48人・499万）' },
    ],
    unconfirmedItems: ['25歳・45歳・50歳の定量統計年収・独身寮の具体的な自己負担額'],
  },

  'tepco-sys': {
    status: 'estimated',
    primarySalary: 700,
    minSalary: 640,
    maxSalary: 760,
    companyAvgAge: null,
    companyAvgAgeNote: '未確認（公式非公開／勤続12.1〜13.6年から38〜41歳前後と推察）',
    reviewEstSalary: 592,
    reviewAvgAge: 35.0,
    reviewSampleCount: 51,
    reviewSummary:
      'OpenWork 592万（35歳・51人）／OpenMoney 613万（30.3歳・18人/37件）／ライトハウス 564万（36.9歳・37人）',
    estimationMethodShort: 'OW40歳実測＋3媒体整合（平均年齢未公開）',
    estimationMethodDetail:
      '公式平均年収・平均年齢ともに非公開。勤続12.1年（2025年度・前年13.6年）とOW 40歳実測694万円・OM 613万円・LH 564万円のバランス、および初任給の大幅ベースアップ（大卒25.97万）を踏まえ、640〜760万円（代表値700万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '公式平均年収・公式平均年齢とも非公開・45歳以上統計未確認のため広め参考幅',
    credibilityDetail:
      '東京電力HD 100%子会社（非上場・売上793億円・1,249名）で、東電本体とは別給与体系です。3媒体（計106人）の実測は安定していますが、全社員平均年齢が非公開のため640〜760万円の参考幅としています。',
    salaryByAge: {
      age25: 423,
      age30: 538,
      age35: 638,
      age40: 694,
      age45: null,
      age50: null,
      basisNote: 'OpenWork（51人）年齢別実測準拠。45歳・50歳は定量統計未確認。',
    },
    corporateNote:
      '東京電力HD 100%子会社（本体とは別法人）。2026年3月期単体売上約793億円・1,249名。大卒初任給25.97万（スマートワーク手当5千円込）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'テプコシステムズ公式・採用情報', url: 'https://www.tepsys.co.jp/' },
      { label: 'マイナビ（売上793億・1,249名・勤続12.1年）／OW（51人・592万）／OM（18人・613万）／LH（37人・564万）' },
    ],
    unconfirmedItems: [
      '公式平均年収・公式全社員平均年齢（非上場のため非公開）',
      '45歳・50歳の定量統計年収・家賃補助の公式上限額',
    ],
  },

  'tg-inet': {
    status: 'estimated',
    primarySalary: 750,
    minSalary: 680,
    maxSalary: 820,
    companyAvgAge: 41.0,
    companyAvgAgeNote: '41.0歳（マイナビ公式データ・2026年3月時点［前年40歳］・勤続14.6年）',
    reviewEstSalary: 622,
    reviewAvgAge: 33.0,
    reviewSampleCount: 51,
    reviewSummary:
      'OpenWork 622万（33歳・51人）／OpenMoney 565万（27.5歳・23人）／ライトハウス 565万（33.2歳・33人）',
    estimationMethodShort: '公式平均41歳×OW50歳カーブ整合',
    estimationMethodDetail:
      'マイナビ公式の平均年齢41歳（2026年3月時点）とOpenWork 50歳までの年齢別カーブ（40歳751万・45歳830万）が明確。OM（27.5歳565万）・LH（33.2歳565万）のやや控えめな数値も踏まえ、680〜820万円（代表値750万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '公式平均年齢41歳とOW 50歳までの全年代カーブが整合（公式年収は非公開）',
    credibilityDetail:
      '東京ガス100%子会社（非上場・単体売上396.5億円・838名）で、東京ガス本体とは別給与体系です。公式平均年齢41歳が確認でき、OW 40歳実測751万円と極めて整合的ですが、回答母数がやや少なめのため680〜820万円としています。',
    salaryByAge: {
      age25: 440,
      age30: 589,
      age35: 682,
      age40: 751,
      age45: 830,
      age50: 930,
      basisNote: 'OpenWork（51人）全年代実測準拠。',
    },
    corporateNote:
      '東京ガス100%子会社（本体とは別法人）。2026年3月期単体売上396.5億円・有給取得率86%・大卒初任給27.5万円。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: '東京ガスiネット公式・コーポレートデータ', url: 'https://www.tg-inet.co.jp/' },
      { label: 'マイナビ公式データ（41歳・勤続14.6年・売上396.5億）／OW（51人・622万）／OM（23人・565万）／LH（33人・565万）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '家賃補助30%制度の具体的な支給上限額',
    ],
  },

  'ana-systems': {
    status: 'estimated',
    primarySalary: 665,
    minSalary: 610,
    maxSalary: 720,
    companyAvgAge: 40.9,
    companyAvgAgeNote: '約40.9歳（リクルートエージェント等公開値・勤続15.4年）',
    reviewEstSalary: 622,
    reviewAvgAge: 38.0,
    reviewSampleCount: 66,
    reviewSummary:
      'OpenWork 622万（38歳・66人）／OpenMoney 562万（31.1歳・14件）／ライトハウス 669万（39.4歳・32人）',
    estimationMethodShort: 'OW40歳＆LH39.4歳一致水準',
    estimationMethodDetail:
      '平均年齢40.9歳に対し、OpenWork 40歳実測（667万円）とライトハウス（39.4歳・669万円）がほぼ完全一致。OpenMoney（31.1歳562万）とも整合し、610〜720万円（代表値665万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      'OW40歳（667万）とLH39.4歳（669万）が平均年齢40.9歳付近で一致',
    credibilityDetail:
      'ANA HD 100%子会社（非上場・売上531億円・1,027名）で公式平均年収は非公開です。OW・LHの40歳前後実測が667〜669万円で綺麗に揃っており、賞与の航空市況連動性を考慮し610〜720万円としています。',
    salaryByAge: {
      age25: null,
      age30: 470,
      age35: 570,
      age40: 667,
      age45: 713,
      age50: null,
      basisNote: 'OpenWork（66人）実測準拠。25歳・50歳は定量統計未確認。',
    },
    corporateNote:
      'ANA HD 100%子会社（本体とは別法人）。2026年3月期売上531億円・月平均残業約9.7時間・賞与年3回。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'ANAシステムズ公式', url: 'https://www.anasystems.co.jp/' },
      { label: 'マイナビ（売上531億・1,027名・勤続15.4年）／OW（66人・622万）／OM（14件・562万）／LH（32人・669万）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '25歳・50歳の定量統計年収・有給取得率の公式確定%・住宅手当具体額',
    ],
  },

  'jal-digital': {
    status: 'estimated',
    primarySalary: 655,
    minSalary: 590,
    maxSalary: 720,
    companyAvgAge: 44.6,
    companyAvgAgeNote: '約44.6〜45.0歳（マイナビ・doda・勤続17.1年）',
    reviewEstSalary: 556,
    reviewAvgAge: 35.0,
    reviewSampleCount: 52,
    reviewSummary:
      'OpenWork 556万（35歳・52人）／OpenMoney 729万（34.3歳・17件※上振れ大）／ライトハウス 575万（38.9歳・45人）',
    estimationMethodShort: 'OW・LH主体（OM外れ値抑制）',
    estimationMethodDetail:
      'OpenMoney（17件・34.3歳729万）はOW35歳（548万）比+181万の極端な上振れ外れ値。母数の多いOW（40歳614万・45歳753万）とLH（38.9歳575万）を主軸に、平均年齢44.6歳への過剰補正を抑えて590〜720万円（代表値655万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      'OW/LH（556〜575万）とOM少数高値（729万）の乖離が大きいため広め参考幅',
    credibilityDetail:
      '日本航空100%子会社（2025年4月にJALインフォテックから社名変更・非上場・公式年収非公開）です。媒体間の差が大きいため、母数の大きいOW・LH寄りで590〜720万円としています。',
    salaryByAge: {
      age25: null,
      age30: 518,
      age35: 548,
      age40: 614,
      age45: 753,
      age50: null,
      basisNote: 'OpenWork（52人）実測準拠。25歳・50歳は定量統計未確認。',
    },
    corporateNote:
      '2025年4月1日付で「株式会社JALインフォテック」から「JALデジタル株式会社」へ商号変更。2026年3月期売上461.4億円・1,097名。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'JALデジタル公式（旧JALインフォテック）', url: 'https://www.jaldx.co.jp/' },
      { label: 'マイナビ（2026/3売上461.4億・1,097名・勤続17.1年・残業17.5h）／OW（52人）／OM（17件）／LH（45人）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '25歳・50歳の定量統計年収・借上社宅の自己負担水準',
    ],
  },

  'sojitz-ti': {
    status: 'estimated',
    primarySalary: 670,
    minSalary: 610,
    maxSalary: 730,
    companyAvgAge: 41.3,
    companyAvgAgeNote: '約40.6〜42.0歳（マイナビ・doda・勤続11.7年）',
    reviewEstSalary: 619,
    reviewAvgAge: 36.0,
    reviewSampleCount: 109,
    reviewSummary:
      'OpenWork 619万（36歳・109人）／OpenMoney 725万（33.3歳・28件）／ライトハウス 604万（36.4歳・69人）',
    estimationMethodShort: 'OW109人・LH69人＋マイナビ目安整合',
    estimationMethodDetail:
      'OW（36歳619万・40歳693万・45歳709万）とLH（36.4歳604万）に、マイナビ記載目安（600万円台前半〜700万円前後）を突合。若手高年収寄りのOM（725万）への引っ張りを抑え、平均41.3歳として610〜730万円（代表値670万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      'OW109人・LH69人の50歳までのカーブとマイナビ目安が整合',
    credibilityDetail:
      '双日100%子会社（2024年7月に日商エレクトロニクスから社名変更・非上場・公式年収非公開）です。3媒体計206件のデータがあり、OW40歳693万・LH604万の整合から610〜730万円としています。',
    salaryByAge: {
      age25: 422,
      age30: 543,
      age35: 639,
      age40: 693,
      age45: 709,
      age50: 712,
      basisNote: 'OpenWork（109人・旧日商エレクトロニクス統合データ）全年代実測準拠。',
    },
    corporateNote:
      '2024年7月1日付で「日商エレクトロニクス」から「双日テックイノベーション」へ商号変更。2026年3月期連結売上397.7億円・1,107名。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: '双日テックイノベーション公式（2026年4月大卒27.0万/高度枠29.0万）', url: 'https://www.sojitz-ti.com/' },
      { label: 'マイナビ（勤続11.7年・年収目安）／OW（109人・619万）／OM（28件・725万）／LH（69人・604万）' },
    ],
    unconfirmedItems: ['公式平均年収（非上場のため非公開）'],
  },

  'panasonic-digital': {
    status: 'estimated',
    primarySalary: 720,
    minSalary: 650,
    maxSalary: 790,
    companyAvgAge: 39.7,
    companyAvgAgeNote: '旧パナIS約39.7歳（統合後約39〜41歳前後・公式確定値未公表）',
    reviewEstSalary: 741,
    reviewAvgAge: 39.0,
    reviewSampleCount: 91,
    reviewSummary:
      '【旧パナIS主体】OpenWork 741万（39歳・91人）／OpenMoney 650万（31.0歳・44件）／ライトハウス 715万（39.6歳・49人）',
    estimationMethodShort: '旧3社統合希釈反映（過渡期幅）',
    estimationMethodDetail:
      '旧パナソニックIS単体（約1,475名）の同年齢帯実測はOW 39歳741万・LH 39.6歳715万・OM 650万。2026年4月1日の3社統合で年収水準がやや低めの旧PSTC（約430名・600〜650万帯）と旧PNES（約80名・400万後半〜500万台）が合流した希釈を織り込み、650〜790万円（代表値720万円）と慎重に推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '2026年4月の3社統合直後で新会社の確定実績が未確立のため参考幅',
    credibilityDetail:
      '2026年4月1日にパナソニックIS・PSTC・PNESの3社統合で発足した新会社（約2,200名・非上場・公式年収非公開）です。旧パナIS単体の実測は高水準ですが、統合による人員構成変化と制度融合の過渡期にあるため650〜790万円としています。',
    salaryByAge: {
      age25: 488,
      age30: 575,
      age35: 699,
      age40: 815,
      age45: 885,
      age50: 909,
      basisNote:
        '旧パナソニックIS主体のOpenWork（91人）年齢別実測準拠。3社統合後の新会社全体としてはこれよりやや抑えめに収束する可能性に留意。',
    },
    corporateNote:
      '2026年4月1日付でパナソニックIS・パナソニック ソリューションテクノロジー・パナソニック ネットソリューションズの3社統合により「パナソニック デジタル株式会社」として新発足。',
    dataYear: '2025〜2026年集計（統合過渡期）',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'パナソニック デジタル公式・採用（2026年度大卒29.6万/院卒31.8万・有給20.1日）', url: 'https://digital.panasonic.co.jp/' },
      { label: 'OpenWork（91人・741万）／OpenMoney（44件・650万）／ライトハウス（49人・715万）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '3社統合後の確定全社員平均年齢・通期売上高・借上社宅自己負担率',
    ],
  },

  'fujitsu-japan': {
    status: 'estimated',
    primarySalary: 720,
    minSalary: 650,
    maxSalary: 790,
    companyAvgAge: null,
    companyAvgAgeNote: '未確認（単体公式非公開・勤続17.3年［厚労省DB］）',
    reviewEstSalary: 665,
    reviewAvgAge: 34.0,
    reviewSampleCount: 488,
    reviewSummary:
      'OpenWork 665万（34歳・488人）／OpenMoney 748万（31.9歳・190〜267件）／ライトハウス 697万（37.8歳・188人）',
    estimationMethodShort: 'OW488人・LH188人＋再編過渡期幅',
    estimationMethodDetail:
      '公式平均年齢非公開かつ2026年4月1日に民需事業を富士通本体へ吸収分割して公共特化へ再編直後。OW（34歳665万・35歳691万・40歳762万）とLH（37.8歳697万）を軸に、若手偏重気味のOM（748万）の上振れを抑え650〜790万円（代表値720万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '公式平均年齢未確認・2026年4月の民需移管（公共特化再編）直後のため参考幅',
    credibilityDetail:
      '富士通100%子会社（非上場・連結約6,700名）で、富士通本体（有報1,012万円）とは別法人・別水準です。口コミ件数は豊富（計900件近く）ですが、平均年齢非公開かつ2026年4月の大規模再編直後のため650〜790万円としています。',
    salaryByAge: {
      age25: 471,
      age30: 592,
      age35: 691,
      age40: 762,
      age45: 809,
      age50: 842,
      basisNote: 'OpenWork（488人）全年代実測準拠（2026年4月公共特化再編前の累計データ含む）。',
    },
    corporateNote:
      '2026年4月1日付で民需・地域農林水産向け事業を親会社富士通へ吸収分割し、自治体・医療・教育・福祉・防災の「公共特化メガSIer」へ再編。2025年度売上4,610億円は再編前実績。',
    dataYear: '2025〜2026年集計（再編過渡期）',
    auditedAt: '2026-12-25',
    sources: [
      { label: '富士通Japan公式（2026年4月公共特化再編・約6,700名）', url: 'https://global.fujitsu/ja-jp/group/fjj' },
      { label: '厚労省DB（勤続17.3年・残業約10.3h・有給71%）／OW（488人）／OM（190〜267件）／LH（188人）' },
    ],
    unconfirmedItems: [
      '公式平均年収・公式全社員平均年齢（非上場のため非公開）',
      '2026年4月民需移管後の通期売上高・新卒単体計画数',
    ],
  },

  'fsas-tech': {
    status: 'estimated',
    primarySalary: 745,
    minSalary: 680,
    maxSalary: 810,
    companyAvgAge: 46.2,
    companyAvgAgeNote: '約46.2歳（doda/厚労省DB関連・勤続約21.9〜24年）',
    reviewEstSalary: 633,
    reviewAvgAge: 33.0,
    reviewSampleCount: 387,
    reviewSummary:
      'OpenWork 633万（33歳・387人）／OpenMoney 746万（32.5歳・54件）／ライトハウス 635万（35.2歳・119人）',
    estimationMethodShort: 'OW387人45歳カーブ＋高年齢構成反映',
    estimationMethodDetail:
      '平均年齢46.2歳・勤続22年超の高年齢構成。OW 45歳実測（749万）・50歳（793万）およびOM（746万）と、やや控えめなLH（35.2歳635万）のバランスから680〜810万円（代表値745万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      'OW387人・LH119人の豊富データと平均46.2歳時点のOWカーブ（749万）が整合',
    credibilityDetail:
      '2024年4月に旧富士通エフサスと富士通本体のサーバ・ストレージ・NW機器事業が統合して発足した非上場企業（連結約6,390名）です。高年齢構成と豊富口コミから680〜810万円としています。',
    salaryByAge: {
      age25: 478,
      age30: 579,
      age35: 669,
      age40: 723,
      age45: 749,
      age50: 793,
      basisNote: 'OpenWork（387人・旧富士通エフサス含む）全年代実測準拠。',
    },
    corporateNote:
      '2024年4月1日付で富士通本体のハードウェア事業を統合し「富士通エフサス」から「エフサステクノロジーズ」へ商号変更。富士通本体とは別法人。',
    dataYear: '2024〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'エフサステクノロジーズ公式（2026年3月末連結約6,390名）', url: 'https://www.fsastech.com/' },
      { label: '富士通グループ採用／doda（46.2歳）／OW（387人・633万）／OM（54件・746万）／LH（119人・635万）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '2024年統合後のWeb公開確定売上高（電子公告PDF参照）',
    ],
  },

  'melco-sw': {
    status: 'estimated',
    primarySalary: 735,
    minSalary: 670,
    maxSalary: 800,
    companyAvgAge: 42.5,
    companyAvgAgeNote: '約42.0〜43.1歳（マイナビ・doda・勤続17.9年）',
    reviewEstSalary: 673,
    reviewAvgAge: 35.0,
    reviewSampleCount: 176,
    reviewSummary:
      'OpenWork 673万（35歳・176人）／OpenMoney 658万（31.6歳・52人）／ライトハウス 592万（37.3歳・67人※旧6社混在）',
    estimationMethodShort: 'OW176人40〜45歳補間＋LH調整',
    estimationMethodDetail:
      '平均年齢42.5歳に対し、OW 40歳（約735万）・45歳（約785万）の補間は約760万円。旧6社累計データ混在で控えめに出るLH（37.3歳592万）やYahoo!（664万）を加味し、670〜800万円（代表値735万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      'OW176人・OM52人・LH67人と売上1,360億/2026年初任給引上げが整合',
    credibilityDetail:
      '2022年4月に三菱電機のソフト設計子会社6社が統合して発足した非上場企業（5,224名・公式年収非公開）です。三菱電機本体や三菱電機デジタルイノベーションとは別法人です。670〜800万円としています。',
    salaryByAge: {
      age25: 500,
      age30: 570,
      age35: 660,
      age40: 735,
      age45: 785,
      age50: 826,
      basisNote: 'OpenWork（176人）全年代実測準拠。',
    },
    corporateNote:
      '正式社名は「三菱電機ソフトウエア株式会社」（大文字「エ」）。2022年4月にソフト子会社6社統合発足（2026年卒大卒初任給28.7万・院卒31.4万）。三菱電機DIとは別法人。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: '三菱電機ソフトウエア公式（2025年度売上1,360億・5,224名）', url: 'https://www.mesw.co.jp/' },
      { label: 'マイナビ・doda（42.0〜43.1歳・勤続17.9年・残業22.3h）／OW（176人）／OM（52人）／LH（67人）' },
    ],
    unconfirmedItems: ['公式平均年収（非上場のため非公開）'],
  },

  'nec-comsys': {
    status: 'estimated',
    primarySalary: 710,
    minSalary: 640,
    maxSalary: 780,
    companyAvgAge: 44.0,
    companyAvgAgeNote: '44.0歳（doda掲載企業データ・勤続18.5年［公式］）',
    reviewEstSalary: 604,
    reviewAvgAge: 33.0,
    reviewSampleCount: 95,
    reviewSummary:
      'OpenWork 604万（33歳・95人）／OpenMoney 614万（27.5歳・19人）／ライトハウス 638万（39.6歳・82人）',
    estimationMethodShort: '3媒体実測＋ジョブ型賃上げ調整',
    estimationMethodDetail:
      '平均年齢44.0歳でOW 40歳724万・45歳788万だが、3媒体の素の平均はいずれも604〜638万（特にLHは39.6歳・82人で638万）。OWカーブ偏重の過剰補正を避けつつ、近年のジョブ型移行・大卒初任給30.0万円引上げを加味し640〜780万円（代表値710万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '3媒体計196人＋2026年初任給30.0万改定を確認（過去口コミと改定後の差に留意）',
    credibilityDetail:
      'NEC 100%子会社（売上685億円・2,471名・非上場・公式年収非公開）です。NEC本体やNES・NESICとは別法人です。旧体系時代の口コミと近年のジョブ型・初任給30万円改定とのタイムラグを踏まえ640〜780万円としています。',
    salaryByAge: {
      age25: 470,
      age30: 553,
      age35: 642,
      age40: 724,
      age45: 788,
      age50: 833,
      basisNote:
        'OpenWork（95人）全年代実測準拠。ライトハウス39.6歳平均638万比ではやや高めに出ている点に留意。',
    },
    corporateNote:
      '正式社名「日本電気通信システム株式会社」（NEC 100%）。ジョブ型移行で大卒初任給30.0万・院卒32.08万円。NEC本体・NES・NESICとは別法人。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'NEC通信システム公式（2025年度売上685億・2,471名・残業20.7h・勤続18.5年）', url: 'https://www.ncos.co.jp/' },
      { label: 'doda（44.0歳）／OW（95人・604万）／OM（19人・614万）／LH（82人・638万）' },
    ],
    unconfirmedItems: ['公式平均年収（非上場のため非公開）'],
  },

  'kyndryl-japan': {
    status: 'estimated',
    primarySalary: 845,
    minSalary: 770,
    maxSalary: 920,
    companyAvgAge: null,
    companyAvgAgeNote: '未確認（外資非上場のため非公開・旧IBM承継通算勤続16.6〜17.8年）',
    reviewEstSalary: 826,
    reviewAvgAge: 35.0,
    reviewSampleCount: 171,
    reviewSummary:
      'OpenWork 826万（35歳・171人）／OpenMoney 822万（30.3歳・201人・中央値660万）／ライトハウス 876万（40.6歳・41人）',
    estimationMethodShort: '3媒体収束値（外資・職種格差大）',
    estimationMethodDetail:
      '本体（キンドリルジャパン株式会社）の3媒体平均が822〜876万円へ綺麗に収束。ただし平均年齢非公開かつ外資特有の右歪み（OM中央値660万、ITエンジニア664万 vs 営業1,065万の職種差大）を踏まえ、770〜920万円（代表値845万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '3媒体は822〜876万に収束するが、平均年齢非公開・職種差（SE vs 営業）が大きい',
    credibilityDetail:
      '日本IBMインフラ事業が分社した外資系日本法人（非上場・公式年収/平均年齢非公開）です。3媒体平均は800万円台前半〜後半ですが、中央値（660万）や職種差（SE 664万 vs 営業1,065万）、子会社KJTS（新卒年額400万）との差に十分留意してください。',
    salaryByAge: {
      age25: 576,
      age30: 763,
      age35: 808,
      age40: 834,
      age45: 925,
      age50: 1103,
      basisNote:
        '本体キンドリルジャパンのOpenWork（171人）全年代実測準拠。OM中央値660万・ITエンジニア平均664万と職種差が大きい点に留意。',
    },
    corporateNote:
      '2021年9月1日日本事業開始・2021年11月4日IBMから分社完了（2022年2月株式会社化）。本体（新卒年額490.2万）と子会社KJTS（同400万）は別法人・別待遇。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'キンドリルジャパン公式', url: 'https://www.kyndryl.com/jp/ja' },
      { label: 'マイナビ（2026年度グループ採用203名・初任給）／OW（171人・826万）／OM（201人・822万）／LH（41人・876万）' },
    ],
    unconfirmedItems: [
      '公式平均年収・公式全社員平均年齢・単体公式売上/従業員数（会社規定により非公開）',
      '公式の月平均残業時間・有給取得率',
    ],
  },

  'capgemini-japan': {
    status: 'estimated',
    primarySalary: 805,
    minSalary: 730,
    maxSalary: 880,
    companyAvgAge: 36.5,
    companyAvgAgeNote: '約35.0〜39歳（doda 35.0歳／マイナビ 39歳・勤続3〜4年）',
    reviewEstSalary: 795,
    reviewAvgAge: 33.0,
    reviewSampleCount: 224,
    reviewSummary:
      'OpenWork 約795万（33歳・224人）／OpenMoney 736万（28.7歳・210〜292人・中央値650万）／ライトハウス 739万（33.7歳・26人）',
    estimationMethodShort: '3媒体豊富データ＋外資右歪み抑制',
    estimationMethodDetail:
      '平均年齢35〜39歳に対しOW（33歳795万・35歳794万）、OM（28.7歳736万・中央値650万）、LH（33.7歳739万）と計460人超のデータあり。外資特有の右裾・職種差を踏まえて過大外挿を抑え、730〜880万円（代表値805万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '3媒体計460人超の豊富データ・全年代カーブあり（外資中央値との差に留意）',
    credibilityDetail:
      '欧州最大級フランス系ITコンサルの日本法人（約1,350名・非上場・公式年収非公開）です。東京・つくば新卒年俸525万円（固定残業40h分込・新卒時賞与なし）と高水準ですが、中央値（OM 650万）と平均の差および流動性（平均勤続3〜4年）に留意してください。',
    salaryByAge: {
      age25: 580,
      age30: 700,
      age35: 794,
      age40: 951,
      age45: 1122,
      age50: 1273,
      basisNote:
        'OpenWork（224人）全年代実測準拠（25歳571〜588万・30歳670〜787万のレンジ中央付近）。外資系のため中央値は平均より低め。',
    },
    corporateNote:
      '仏Capgemini SE 100%子会社（2013年日本本格始動・約1,350名）。東京/つくば新卒年俸525万円（固定残業40h込・賞与はシニアコンサル以上から）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'キャップジェミニ日本法人公式', url: 'https://www.capgemini.com/jp-jp/' },
      { label: 'マイナビ・doda（35〜39歳・勤続3〜4年）／OW（224人・795万）／OM（210〜292人・736万）／LH（26人・739万）' },
    ],
    unconfirmedItems: [
      '公式平均年収・日本法人単体売上高（非上場・会社規定により非公開）',
    ],
  },

  // =========================================================================
  // Batch 3（41〜60社）：2026-12-25 調査・独立再検証完了
  // =========================================================================

  'sompo-systems': {
    status: 'estimated',
    primarySalary: 695,
    minSalary: 650,
    maxSalary: 740,
    companyAvgAge: 42.2,
    companyAvgAgeNote: '42.2歳（2026年4月・公式採用サイト：男43.6歳/女40.5歳、勤続14.9年）',
    reviewEstSalary: 622,
    reviewAvgAge: 36.0,
    reviewSampleCount: 133,
    reviewSummary:
      'OpenWork 622万（36歳・133人）／OpenMoney 636万（30.6歳・50〜68件・中央値560万）／ライトハウス 587万（34.4歳・58人）',
    estimationMethodShort: '公式平均年齢42.2歳×OWカーブ補間＋役割等級整合',
    estimationMethodDetail:
      '公式平均年齢42.2歳に対するOW年齢別線形補間は696万円（40歳679万・45歳718万）、LH 40〜44歳平均は689万円とほぼ一致。一方LH全体587万（34.4歳）・OM中央値560万（30.6歳）・2026年大卒初任給25.0万円と穏健水準のため過大補正を避け、650〜740万円（代表値695万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '公式平均年齢42.2歳と3媒体240件超のデータが40代水準で整合',
    credibilityDetail:
      'SOMPO HD 100%子会社（非上場・公式年収非公開）です。役割等級制度（EG1〜5、M1〜3）で標準評価では昇給が緩やかな一方、課長層（M1）で900〜1,000万円目安。OW42.2歳補間696万とLH40〜44歳689万が整合します。',
    salaryByAge: {
      age25: 445,
      age30: 553,
      age35: 629,
      age40: 679,
      age45: 718,
      age50: 767,
      basisNote:
        'OpenWork（133人）全年代実測準拠。ライトハウス40〜44歳平均689万・45〜49歳767万とも整合。',
    },
    corporateNote:
      'SOMPO HD 100%子会社（従業員1,804〜1,806名・2026年4月）。親会社SOMPO HDは2027年4月1日付で「SOMPOグループ株式会社」へ商号変更予定。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'SOMPOシステムズ公式（2026/4平均年齢42.2歳・2026/10初任給大卒25.0万/院卒27.0万）', url: 'https://www.sompo-sys.com/' },
      { label: 'マイナビ（勤続14.9年）／OW（133人・622万）／OM（636万・中央値560万）／LH（58人・587万）' },
    ],
    unconfirmedItems: [
      '公式単体平均年収（非上場のため非公開）',
      '公式賞与確定月数実績・公式年齢別モデル年収',
      'OpenMoney回答者人数とデータ件数の厳密な切り分け',
    ],
  },

  nisseicom: {
    status: 'estimated',
    primarySalary: 625,
    minSalary: 570,
    maxSalary: 680,
    companyAvgAge: 42.3,
    companyAvgAgeNote: '42.3歳（学情等企業データ／マイナビ2026年4月末勤続18.95年・約910名）',
    reviewEstSalary: 497,
    reviewAvgAge: 31.0,
    reviewSampleCount: 61,
    reviewSummary:
      'OpenWork 497万（31歳・61人）／OpenMoney 非公開／ライトハウス 484万（31.8歳・61人）',
    estimationMethodShort: '40歳OW実測＋年功緩昇・長期勤続構造推計',
    estimationMethodDetail:
      '全社平均年齢42.3歳・勤続18.95年に対し、OW（31歳497万）・LH（31.8歳484万）は10歳以上若年層に偏る。OW40歳実測649万円をベースに、年功的で管理職差も比較的緩やかな給与体系・45歳以上データ欠損・2026年大卒初任給24.0万円を踏まえ、570〜680万円（代表値625万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      'OpenMoney非公開・OW45歳以上欠損・10歳超の年齢乖離に加え2026年4月親会社変更直後',
    credibilityDetail:
      '2026年4月1日付で日精グループからSHIFTグループへ移行した非上場SIerです。OW/LH各61人と中規模ですが45歳以上データとOpenMoney集計が欠損しており、SHIFT傘下入り後の制度変化も未反映のため広めの参考幅としています。',
    salaryByAge: {
      age25: 388,
      age30: 477,
      age35: 567,
      age40: 649,
      age45: null,
      age50: null,
      basisNote:
        'OpenWork（61人）25〜40歳実測準拠。45歳・50歳は公表値未確認。ライトハウス25〜29歳438万・30〜34歳498万・35〜39歳553万とも整合。',
    },
    corporateNote:
      '2026年4月1日付で日精HDからSHIFTグロース・キャピタル経由で株式会社SHIFTの連結子会社へ移行完了（社名変更なし）。日本生命系の「ニッセイ情報テクノロジー」とは完全に別法人。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'ニッセイコム公式（2026/4初任給大卒24.0万/院卒25.4万）', url: 'https://www.nisseicom.co.jp/' },
      { label: 'SHIFT公式（2026/4/1連結子会社化完了）', url: 'https://www.shiftinc.jp/' },
      { label: 'マイナビ（2026/4末勤続18.95年）・学情（42.3歳）／OW（61人・497万）／LH（61人・484万）' },
    ],
    unconfirmedItems: [
      '公式平均年収・公式賞与確定月数・公式モデル年収',
      'OpenMoney集計値全般（サンプル限定のため非公開）',
      'OpenWork 45歳・50歳推定値およびライトハウス40歳以上データ',
      '2026年4月SHIFTグループ入り後の給与制度改定有無',
    ],
  },

  'sei-info': {
    status: 'estimated',
    primarySalary: 655,
    minSalary: 600,
    maxSalary: 710,
    companyAvgAge: 37.7,
    companyAvgAgeNote: '37.7歳（マイナビ2027等最新データ／旧doda・パソナ38.5〜38.7歳・勤続11.7年）',
    reviewEstSalary: 633,
    reviewAvgAge: 34.0,
    reviewSampleCount: 40,
    reviewSummary:
      'OpenWork 633万（34歳・40人）／OpenMoney 572万（28.7歳・6人・中央値550万）／ライトハウス 534万（31.3歳・21人）',
    estimationMethodShort: '最新平均年齢37.7歳×OWカーブ＋LH下振れ折衷',
    estimationMethodDetail:
      '最新マイナビ平均年齢37.7歳に対するOW年齢別線形補間は673万円（35歳659万・40歳685万）。一方、LH全体534万（31.3歳・21人）・35〜39歳600万（6人）と下振れが大きく、3媒体合算でも67人と少人数のため、過大外挿を抑えて600〜710万円（代表値655万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '3媒体計67人と少人数・25/45/50歳欠損・OWとLHの乖離が大きいため参考幅',
    credibilityDetail:
      '住友電気工業60%・住友電装40%出資（住友電工グループ実質100%）の非上場SIerです。親会社基準に沿った初任給引上げや福利厚生の厚さがある一方、口コミ母数が少なく媒体差も大きいため低信頼・参考幅としています。',
    salaryByAge: {
      age25: null,
      age30: 542,
      age35: 659,
      age40: 685,
      age45: null,
      age50: null,
      basisNote:
        'OpenWork（40人）30〜40歳実測準拠。25/45/50歳は未確認（LH 25〜29歳506万/8人・35〜39歳600万/6人を参考）。',
    },
    corporateNote:
      '直接株主は住友電気工業60%・住友電装40%（住友電装は住友電工100%子会社のためグループ実質100%）。単体約600〜670名。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: '住友電工情報システム公式', url: 'https://www.sei-info.co.jp/' },
      { label: 'マイナビ（37.7歳）・パソナキャリア（勤続11.7年）／OW（40人・633万）／OM（6人・572万）／LH（21人・534万）' },
    ],
    unconfirmedItems: [
      '公式平均年収・公式単体ページでの確定初任給額・賞与確定月数',
      'OpenWork 25歳・45歳・50歳推定値（回答数不足）',
      'ライトハウス30〜34歳および40歳以上データ',
    ],
  },

  uniadex: {
    status: 'official',
    officialSourceLabel: 'マイナビ2028単体企業公表値（非有報・43.0歳・勤続17.6年）',
    primarySalary: 897,
    minSalary: 897,
    maxSalary: 897,
    companyAvgAge: 43.0,
    companyAvgAgeNote: '43.0歳（マイナビ2028単体公表値・勤続17.6年・2,788名［2026/4/1］）',
    reviewEstSalary: 608,
    reviewAvgAge: 33.0,
    reviewSampleCount: 215,
    reviewSummary:
      'OpenWork 608万（33歳・215人）／OpenMoney 594万（30.8歳・48〜70件・中央値539万）／ライトハウス 614万（34.5歳・74人）',
    estimationMethodShort: 'マイナビ2028単体公式公表値（非有報）を採用',
    estimationMethodDetail:
      'マイナビ2028掲載のユニアデックス単体公表平均年収897万円（平均年齢43.0歳・勤続17.6年・2,788名・2026年3月期売上1,927億円）を採用。前年マイナビ2027は832万円（43.9歳・売上1,772億円）であり、OW43.9歳補間839万円と1%未満で整合。親会社BIPROGY単体有報（2026年3月期884.6万円・46.3歳）とは独立した単体開示値であることを確認済。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary:
      '単体企業公表値897万円を確認（親会社BIPROGY有報884.6万とは別開示・好業績と賃上げ反映）',
    credibilityDetail:
      'BIPROGY 100%子会社（非上場）ですが、マイナビ2028に単体公式平均年収897万円（前年マイナビ2027は832万円）を公表しています。有報の法定開示ではなく採用媒体の自己申告値であり、2026年3月期の好業績・賞与増で前年比+65万円急伸している点に留意してください。',
    salaryByAge: {
      age25: 417,
      age30: 537,
      age35: 658,
      age40: 768,
      age45: 859,
      age50: 929,
      basisNote:
        'OpenWork（215人）全年代実測準拠。43.9歳補間839万は前年公式832万と一致、LH40〜44歳917万・50〜54歳908万も公式水準を裏付け。',
    },
    corporateNote:
      'BIPROGY（旧日本ユニシス）100%子会社。2024年に親会社のマネージドサービスセンター機能を集約。2026年4月基本初任給は大卒27.11万・院卒28.28万（＋住宅手当3万円）。',
    dataYear: '2026年3月期相当（マイナビ2028公表）',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'ユニアデックス公式（2026/4初任給・会社概要）', url: 'https://www.uniadex.co.jp/' },
      { label: 'マイナビ2028単体公表（897万・43.0歳・勤続17.6年）／マイナビ2027（832万・43.9歳）' },
      { label: 'OW（215人・608万）／OM（594万・中央値539万）／LH（74人・614万）' },
    ],
    unconfirmedItems: [
      'マイナビ公表平均年収（897万/832万）の厳密な対象会計年度・管理職算入範囲の明記（非有報）',
      '公式賞与確定月数実績・公式年齢別モデル年収',
    ],
  },

  'tt-systems': {
    status: 'estimated',
    primarySalary: 760,
    minSalary: 700,
    maxSalary: 820,
    companyAvgAge: 37.6,
    companyAvgAgeNote: '37.6歳（マイナビ2026年4月最新データ／旧doda・グループ採用38.4〜38.6歳・勤続9.6年）',
    reviewEstSalary: 736,
    reviewAvgAge: 35.0,
    reviewSampleCount: 39,
    reviewSummary:
      'OpenWork 736万（35歳・39人）／OpenMoney 770万（32.4歳・28人・中央値760万）／ライトハウス 656万（34.1歳・17人）',
    estimationMethodShort: '最新平均年齢37.6歳×3媒体折衷（少人数・合併予定注記）',
    estimationMethodDetail:
      '最新マイナビ平均年齢37.6歳に対しOW35〜40歳は778〜779万、OMは32.4歳で770万（中央値760万・営業比重高め）と高水準。一方LHは34.1歳656万（17人・事務系415万が下げ）かつ3媒体計84人・50歳未確認・35〜45歳カーブ平坦のため、過大評価を抑え700〜820万円（代表値760万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      'OW39人・OM28人・LH17人と少人数・50歳欠損・2027年4月に豊通シスコム吸収合併予定',
    credibilityDetail:
      '豊田通商100%子会社（非上場・公式年収非公開）です。高水準の賞与（口コミ目安5〜6ヶ月）で中堅以降は高い一方、サンプル数が少なく（OW39人）2027年4月に豊通シスコム（391名・39.9歳）との合併も控えるため低信頼・参考幅としています。',
    salaryByAge: {
      age25: 519,
      age30: 706,
      age35: 778,
      age40: 779,
      age45: 778,
      age50: null,
      basisNote:
        'OpenWork（39人）25〜45歳実測準拠（35〜45歳は少人数のため平坦化・50歳未確認）。求人モデル例は25歳550万〜・30歳636万〜・35歳721万〜。',
    },
    corporateNote:
      '豊田通商100%子会社。2026年12月22日発表（契約12/1）、2027年4月1日付で株式会社豊通シスコム（391名・39.9歳）を吸収合併予定（存続社名「豊田通商システムズ」・統合後約980名）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: '豊田通商システムズ公式', url: 'https://www.ttsystems.com/' },
      { label: '豊田通商公式（2026/12/22 豊通シスコム吸収合併発表）', url: 'https://www.toyota-tsusho.com/' },
      { label: 'マイナビ（2026/4平均年齢37.6歳・初任給）／OW（39人・736万）／OM（28人・770万）／LH（17人・656万）' },
    ],
    unconfirmedItems: [
      '公式平均年収・2026年4月最新初任給改定有無・公式賞与確定月数',
      'OpenWork 50歳推定値・ライトハウス全年代別レンジ（回答数不足）',
      '2027年4月豊通シスコム合併後の新給与水準',
    ],
  },

  'yamato-sd': {
    status: 'estimated',
    primarySalary: 595,
    minSalary: 550,
    maxSalary: 640,
    companyAvgAge: 40.4,
    companyAvgAgeNote: '40.4歳（2026年3月末公式採用FAQ「40歳5ヶ月」：男42歳0ヶ月/女37歳1ヶ月、勤続15〜15.8年）',
    reviewEstSalary: 531,
    reviewAvgAge: 32.0,
    reviewSampleCount: 238,
    reviewSummary:
      'OpenWork 531万（32歳・238人）／OpenMoney 562万（30.2歳・35人・中央値503万）／ライトハウス 486万（32.9歳・127人）',
    estimationMethodShort: '公式平均年齢40.4歳×OW238人カーブ補間＋LH/OM整合',
    estimationMethodDetail:
      '公式平均年齢40.4歳に対するOW年齢別線形補間は597万円（40歳591万・45歳670万）。LHは32.9歳486万（40〜44歳491万・45〜49歳591万）、OM中央値は503万（30.2歳）と控えめな一方、近年のベースアップと中途求人（526〜877万）を加味し、550〜640万円（代表値595万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '公式平均年齢40.4歳と3媒体計400人超の豊富な実測データが600万円前後で整合',
    credibilityDetail:
      'ヤマトHD 100%子会社（2,491名・非上場・公式年収非公開）です。3媒体計400人超と母数が豊富で、OW40.4歳補間597万円と近年の賃上げ・LH下振れをバランスさせた現実的な推定範囲です。',
    salaryByAge: {
      age25: 420,
      age30: 492,
      age35: 535,
      age40: 591,
      age45: 670,
      age50: 736,
      basisNote:
        'OpenWork（238人）全年代実測準拠。ライトハウス40〜44歳491万・45〜49歳591万はやや低めに出ている点に留意。',
    },
    corporateNote:
      'ヤマトHD 100%子会社（2026年3月末2,491名）。2024〜2026年の法人合併・社名変更なし。大卒初任給25.27万・院卒25.75万、月平均残業17時間。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'ヤマトシステム開発公式（2026/3末平均40歳5ヶ月・2,491名・初任給）', url: 'https://www.nekonet.co.jp/' },
      { label: 'マイナビ（勤続15〜15.8年・残業17h）／OW（238人・531万）／OM（35人・562万）／LH（127人・486万）' },
    ],
    unconfirmedItems: [
      '公式平均年収・公式年齢別モデル年収・公式賞与確定月数',
      'ライトハウス50〜54歳データ（サンプル不足）',
    ],
  },

  'tcs-japan': {
    status: 'estimated',
    primarySalary: 680,
    minSalary: 620,
    maxSalary: 740,
    companyAvgAge: null,
    companyAvgAgeNote: '未確認（公式非公開／勤続約10.0年・市場目安30代前半〜中盤）',
    reviewEstSalary: 635,
    reviewAvgAge: 32.0,
    reviewSampleCount: 610,
    reviewSummary:
      'OpenWork 635万（32歳・610人）／OpenMoney 634万（29.1歳・303件・中央値570万）／ライトハウス 626万（35.2歳・123人）',
    estimationMethodShort: '3媒体計1,036人収束値＋初任給大幅引上げ加味',
    estimationMethodDetail:
      '3媒体計1,036件の素の平均が626〜635万円に極めて綺麗に収束。ただし公式平均年齢が非公開（34〜36歳と仮定するとOW補間687〜729万、LH35.2歳は626万）かつ近年の新卒初任給大幅引上げ（大卒33.8万・初年度475.6万）と職種差（SE570万 vs 営業1,173万/管理職1,357万）を踏まえ、620〜740万円（代表値680万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '口コミ計1,036件と非常に豊富だが、公式平均年齢非公開・職種格差（SE vs 営業/PM）が極めて大きい',
    credibilityDetail:
      'TCS 66%・三菱商事 34%合弁（非上場・公式年収/平均年齢非公開）です。3媒体平均は630万円前後に収束しますが、全社平均年齢が2歳ずれるだけでOWカーブは40万円超変動し、OM中央値（570万）と上位職（営業・PM・マネージャー900〜1,350万超）の差も大きいため参考幅としています。',
    salaryByAge: {
      age25: 475,
      age30: 597,
      age35: 710,
      age40: 807,
      age45: 888,
      age50: 961,
      basisNote:
        'OpenWork（610人）全年代実測準拠。開発/SE（488〜570万）とコンサル/PM/営業（712〜1,173万）の職種差および最近の新卒初任給引上げに留意。',
    },
    corporateNote:
      'インドTCS 66%・三菱商事 34%合弁（単体約4,000名）。大卒初任給33.8万（初年度見込約475.6万＋時間外）・院卒35.1万（同約491万）へ大幅引上げ済。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: '日本TCS公式（会社概要・2025〜2026新卒初任給）', url: 'https://www.tcs.com/jp-ja' },
      { label: 'マイナビ（勤続約10.0年）／OW（610人・635万）／OM（303件・634万・中央値570万）／LH（123人・626万）' },
    ],
    unconfirmedItems: [
      '公式平均年収・公式全社員平均年齢（非公開）',
      '初年度を除く公式年齢別・役職別モデル年収',
      'ライトハウス50〜54歳データ',
    ],
  },

  'hpe-japan': {
    status: 'estimated',
    primarySalary: 890,
    minSalary: 820,
    maxSalary: 960,
    companyAvgAge: null,
    companyAvgAgeNote: '未確認（外資合同会社のため非公開／職種別勤続11.9〜16.4年・LH回答平均41.7歳）',
    reviewEstSalary: 821,
    reviewAvgAge: 37.0,
    reviewSampleCount: 461,
    reviewSummary:
      'OpenWork 821万（37歳・461人）／OpenMoney 767万（30.4歳・152人・中央値700万）／ライトハウス 825万（41.7歳・125人）',
    estimationMethodShort: '長期定着構造×OW/LH高年齢層実測（職種差注記）',
    estimationMethodDetail:
      '外資ながら勤続11.9〜16.4年（男性技術16.35年）と定着率が高く、LH回答者平均も41.7歳（825万）に達するため全社平均年齢は42〜45歳前後と推察される。OW40歳855万・45歳966万、LH45〜49歳857万・50〜54歳948万を踏まえ、SE（691万）と営業（907万・OTE制）の格差も考慮し820〜960万円（代表値890万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '口コミ計738人と豊富だが、公式平均年齢非公開・SE vs 営業の200万超格差・ジュニパー統合直後',
    credibilityDetail:
      '日本ヒューレット・パッカード合同会社（PCの株式会社日本HPとは別法人・非上場・公式年収/平均年齢非公開）です。回答数は豊富ですが平均年齢非公開と職種格差（SE 691万 vs 営業 907万）・2025年11月ジュニパー日本法人統合の影響を踏まえ参考幅としています。',
    salaryByAge: {
      age25: 541,
      age30: 649,
      age35: 751,
      age40: 855,
      age45: 966,
      age50: 1077,
      basisNote:
        'OpenWork（461人）全年代実測準拠。エンジニア・SE平均691万に対し営業平均907万（OTE制）と職種差が大きい点に留意。',
    },
    corporateNote:
      '正式社名「日本ヒューレット・パッカード合同会社」（PC/プリンタの株式会社日本HPとは別法人）。米HPEのジュニパー買収完了（2025/7）を受け、2025年11月に日本法人社員合流・2026年1月に営業組織一本化。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: '日本HPE公式', url: 'https://www.hpe.com/jp/ja/home.html' },
      { label: 'マイナビ・リクナビ（職種別勤続11.9〜16.4年・初任給）／OW（461人・821万）／OM（152人・767万）／LH（125人・825万）' },
    ],
    unconfirmedItems: [
      '公式平均年収・公式全社員平均年齢（非公開）',
      'ジュニパーネットワークス日本法人統合（2025年11月〜2026年1月）後の統合給与水準変化',
    ],
  },

  mki: {
    status: 'estimated',
    primarySalary: 690,
    minSalary: 640,
    maxSalary: 740,
    companyAvgAge: 41.0,
    companyAvgAgeNote: '41.0歳（doda企業データ／マイナビ勤続13.2〜13.7年）',
    reviewEstSalary: 616,
    reviewAvgAge: 35.0,
    reviewSampleCount: 246,
    reviewSummary:
      'OpenWork 616万（35歳・246人）／OpenMoney 628万（30.2歳・106人・中央値620万）／ライトハウス 585万（34.6歳・82人）',
    estimationMethodShort: '平均年齢41.0歳×OW246人カーブ補間＋LH40代整合',
    estimationMethodDetail:
      '平均年齢41.0歳に対するOW年齢別線形補間は677万円（40歳664万・45歳730万）、LH 40〜44歳平均は709万円（10人）。OM（30.2歳628万・中央値620万）や公式キャリア採用中堅例（700〜800万）とLH全体（585万）・大卒初任給（26.84万）のバランスを取り、640〜740万円（代表値690万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '3媒体計434人の豊富データで40歳前後664〜709万円へ収束（旧過大推定940万を大幅是正）',
    credibilityDetail:
      '三井物産100%子会社（連結2,713名・売上1,386億円・非上場・公式年収非公開）です。3媒体とも600万円前後に揃い、41.0歳時点でも680〜710万円水準が実態に整合します。2026年10月に子会社MKIテクノロジーズとの統合協議開始を発表済。',
    salaryByAge: {
      age25: 460,
      age30: 560,
      age35: 617,
      age40: 664,
      age45: 730,
      age50: 819,
      basisNote:
        'OpenWork（246人）全年代実測準拠。ライトハウス40〜44歳709万・45〜49歳756万とも概ね整合。',
    },
    corporateNote:
      '三井物産100%子会社（2026年1月表参道へ本社集約）。2026年10月30日、中核子会社MKIテクノロジーズとの統合協議開始を発表（最終条件未定）。所定労働7時間15分。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: '三井情報公式（2026/3期売上1,386億・2,713名・初任給大卒26.84万・MKIテクノロジーズ統合協議）', url: 'https://www.mki.co.jp/' },
      { label: 'doda（41.0歳）・マイナビ（勤続13.2〜13.7年）／OW（246人・616万）／OM（106人・628万）／LH（82人・585万）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '管理職以上の公式モデル年収',
      'MKIテクノロジーズとの統合最終時期・条件（2026年10月時点で協議開始段階）',
    ],
  },

  'nec-nexsolutions': {
    status: 'estimated',
    primarySalary: 695,
    minSalary: 640,
    maxSalary: 750,
    companyAvgAge: 47.7,
    companyAvgAgeNote: '47.7歳（doda・マイナビ47.6〜47.8歳・勤続22.6年 ※SME事業移管前の基準含む）',
    reviewEstSalary: 568,
    reviewAvgAge: 31.0,
    reviewSampleCount: 121,
    reviewSummary:
      'OpenWork 568万（31歳・121人）／OpenMoney 641万（31.5歳・26人・中央値600万）／ライトハウス 582万（38.1歳・64人）',
    estimationMethodShort: '45〜50歳OW頭打ち水準＋ジョブ型賃上げ・再編調整',
    estimationMethodDetail:
      '全社平均年齢47.7歳・勤続22.6年に対しOW年齢別カーブは40歳691万・45歳696万・50歳695万と約695万円で頭打ち、LHは38.1歳582万・50〜54歳725万。2026年4月ジョブ型初任給30.0万引上げと連続SME事業移管を加味しつつカーブ上限超過を抑え、640〜750万円（代表値695万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '全社47.7歳 vs OW31歳の16.7歳乖離＋2025〜2026年連続SME事業移管＋ジョブ型刷新で不確実性大',
    credibilityDetail:
      '2025年7月にNESIC HD傘下入り＆NEC本体SME事業移管、さらに2026年4月にNECソリューションイノベータのSME事業も移管された転換期にあります。旧体系の若年口コミと最新のジョブ型・事業移管後の社員構成に大きな差があるため参考幅としています。',
    salaryByAge: {
      age25: 446,
      age30: 543,
      age35: 638,
      age40: 691,
      age45: 696,
      age50: 695,
      basisNote:
        'OpenWork（121人）全年代実測準拠。2026年4月ジョブ型大卒初任給30.0万引上げにより直近20代実態は上振れ傾向。',
    },
    corporateNote:
      '2025年7月1日に中間持株会社NESICホールディングス100%子会社へ移行（最終親会社NEC）。2025年7月にNEC本体、2026年4月にNECソリューションイノベータのSME事業を同社へ移管。2026年10月時点2,860名。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'NECネクサソリューションズ公式（2026/10現在2,860名・2026/4初任給大卒30.0万/院卒32.08万・SME移管）', url: 'https://www.nec-nexs.com/' },
      { label: 'doda・マイナビ（47.6〜47.8歳・勤続22.6年）／OW（121人・568万）／OM（26人・641万）／LH（64人・582万）' },
    ],
    unconfirmedItems: [
      '公式平均年収・公式モデル年収・公式賞与確定月数',
      'ライトハウス45〜49歳データ',
      '2025〜2026年SME事業移管およびジョブ型移行後の最新全社平均年齢・給与分布',
    ],
  },

  'dxc-japan': {
    status: 'estimated',
    primarySalary: 735,
    minSalary: 670,
    maxSalary: 800,
    companyAvgAge: null,
    companyAvgAgeNote: '未確認（外資非上場のため公式非公開）',
    reviewEstSalary: 706,
    reviewAvgAge: 34.0,
    reviewSampleCount: 162,
    reviewSummary:
      'OpenWork 706万（34歳・162人）／OpenMoney 687万（32.1歳・110人・中央値600万）／ライトハウス 686万（35.1歳・36人）',
    estimationMethodShort: '3媒体計308人収束値＋外資右歪み・年俸構造考慮',
    estimationMethodDetail:
      '3媒体計308人の平均が686〜706万円に非常に綺麗に収束。一方、公式平均年齢が非公開かつOM中央値600万円（SE平均608万 vs PM895万・営業1,095万）の右歪みが大きい。2026年4月新卒年俸474万（固定賞与なし12分割）も含め過大外挿を抑え、670〜800万円（代表値735万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '3媒体平均は686〜706万に収束するが、公式平均年齢非公開・OM中央値600万との乖離が大きい',
    credibilityDetail:
      '米DXC Technology日本法人（株式会社・合同会社の2法人併存、非上場・公式年収/平均年齢非公開）です。新卒は年俸12分割（大卒月39.5万＝年474万）ですが入社後昇給は緩やかとの声が多く、中途の前職年収・職種差が大きいため参考幅としています。',
    salaryByAge: {
      age25: 529,
      age30: 602,
      age35: 705,
      age40: 823,
      age45: 934,
      age50: 1019,
      basisNote:
        'OpenWork（162人）全年代実測準拠。新卒初任給は固定賞与なしの年俸12分割型（学部474万/修士492万）で日系月給＋賞与制とは構造が異なる点に留意。',
    },
    corporateNote:
      '日本国内はDXCテクノロジー・ジャパン株式会社・合同会社の2法人併存（1,300名以上）。2026年4月初任給は大卒月39.5万（想定年俸474万）・院卒41.0万（同492万）の固定賞与なし年俸12分割型。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'DXCテクノロジー・ジャパン公式（2026/4新卒募集要項）', url: 'https://dxc.com/jp/ja' },
      { label: 'マイナビ（1,300名以上）／OW（162人・706万）／OM（110人・687万・中央値600万）／LH（36人・686万）' },
    ],
    unconfirmedItems: [
      '公式平均年収・公式全社員平均年齢・平均勤続年数（非公開）',
      '新卒想定年収を除く年齢別・役職別公式モデル年収',
      'ライトハウス35歳以上の年代別データ',
    ],
  },

  mdis: {
    status: 'estimated',
    primarySalary: 720,
    minSalary: 650,
    maxSalary: 790,
    companyAvgAge: null,
    companyAvgAgeNote:
      '旧MDIS単独確定値未確認（参考：統合先・三菱電機デジタルイノベーション公表の2024年4月時点45.5歳・勤続18.6年）',
    reviewEstSalary: 593,
    reviewAvgAge: 35.6,
    reviewSampleCount: 64,
    reviewSummary:
      'ライトハウス旧MDIS残存 593万（35.6歳・64人）／OW・OM旧MDISページは2025年4月合併に伴い閉鎖（三菱電機DIへ統合）',
    estimationMethodShort: '2025年4月吸収合併・消滅前の残存LHデータ参考推計',
    estimationMethodDetail:
      '2025年4月1日付で三菱電機デジタルイノベーション（旧MIND存続）へ吸収合併・解散済。OW/OMの旧MDIS単独ページは閉鎖・統合済のため、残存する旧MDISライトハウス（35.6歳593万・35〜39歳728万・45〜49歳670万）と統合先三菱電機DIのOWカーブ（45歳797万）を参照し、合併前参考値として650〜790万円（代表値720万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '2025年4月1日に吸収合併・消滅済（最新検討は統合先「三菱電機デジタルイノベーション」を参照）',
    credibilityDetail:
      '旧・三菱電機インフォメーションシステムズ（MDIS）は2025年4月1日付で解散・法人消滅しています。OW/OMの単独データも統合先へ吸収されているため、旧MDISの数値は歴史的参考幅にとどめ、最新の検討は当サイト内の「三菱電機デジタルイノベーション（推定700〜830万円）」をご覧ください。',
    salaryByAge: {
      age25: null,
      age30: null,
      age35: null,
      age40: null,
      age45: null,
      age50: null,
      basisNote:
        '合併・消滅に伴い旧MDIS単独の単一年齢データ（OW等）は閉鎖・未確認。参考：残存LH旧MDISは25〜29歳486万・30〜34歳557万・35〜39歳728万・45〜49歳670万／統合先melco-diのOWは30歳544万・40歳708万・45歳797万。',
    },
    corporateNote:
      '【2025年4月1日 吸収合併・消滅】三菱電機インフォメーションネットワーク（MIND）を存続会社として旧MDIS・MDSOLが吸収合併・消滅し、三菱電機IT部門と統合して「三菱電機デジタルイノベーション株式会社（melco-di）」へ商号変更済。',
    dataYear: '2024〜2025年合併前残存データ',
    auditedAt: '2026-12-25',
    sources: [
      { label: '三菱電機公式（2025/4/1 情報システム系3社＋IT部門統合発表）', url: 'https://www.mitsubishielectric.co.jp/' },
      { label: 'ライトハウス旧MDIS残存ページ（64人・593万）／統合先melco-di公表参考値（45.5歳・勤続18.6年）' },
    ],
    unconfirmedItems: [
      '旧MDIS単独の公式平均年収・最終平均年齢・最終初任給（法人消滅・サイト閉鎖）',
      '旧MDIS単独のOpenWork・OpenMoneyアーカイブ数値および単一年齢別統計',
    ],
  },

  'toshiba-tsys': {
    status: 'estimated',
    primarySalary: 735,
    minSalary: 680,
    maxSalary: 790,
    companyAvgAge: 45.3,
    companyAvgAgeNote: '45.3歳（マイナビ公式45.27歳・勤続20.44年／別時点doda等45.9〜46.3歳）',
    reviewEstSalary: 645,
    reviewAvgAge: 36.0,
    reviewSampleCount: 58,
    reviewSummary:
      'OpenWork 645万（36歳・58人）／OpenMoney 673万（30.9歳・18人・中央値625万）／ライトハウス 580万（37.4歳・48人）',
    estimationMethodShort: '公式平均年齢45.3歳×OWカーブ補間＋東芝基準賃上げ',
    estimationMethodDetail:
      '公式平均年齢45.3歳（別時点45.9歳）に対するOW年齢別補間は743〜748万円（45歳741万・50歳780万）。一方、LH全体580万（37.4歳・40〜44歳710万・50〜54歳660万）の低め水準と、2026年4月東芝同基準初任給（大卒28.7万・院卒31.2万）を踏まえ、680〜790万円（代表値735万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '公式平均年齢45.3歳・勤続20.4年とOW45歳741万・LH40〜44歳710万が700万円台前半で整合',
    credibilityDetail:
      '東芝グループの組込み・LSI中核企業（1,631名・非上場・公式年収非公開）です。2026年4月に東芝へ吸収合併された「東芝デジタルソリューションズ」とは別の存続法人で、親会社承継により現在は東芝71.4%・デンソー20.0%・東芝デバイス＆ストレージ8.6%の株主構成です。',
    salaryByAge: {
      age25: 510,
      age30: 521,
      age35: 589,
      age40: 673,
      age45: 741,
      age50: 780,
      basisNote:
        'OpenWork（58人）全年代実測準拠。中途求人モデル例は26歳430万・30歳540万・37歳700万・45歳900万。',
    },
    corporateNote:
      '存続法人（東芝デジタルソリューションズとは別法人）。TDSLの東芝吸収合併に伴い、2026年4月1日付で株主構成は東芝71.4%・デンソー20.0%・東芝デバイス＆ストレージ8.6%へ変更。2026年4月初任給は大卒28.7万・院卒31.2万。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: '東芝情報システム公式（2026/4株主構成・1,631名・初任給大卒28.7万/院卒31.2万）', url: 'https://www.tjsys.co.jp/' },
      { label: 'マイナビ（45.27歳・勤続20.44年）／OW（58人・645万）／OM（18人・673万）／LH（48人・580万）' },
    ],
    unconfirmedItems: [
      '公式平均年収・公式賞与確定月数・自社サイト上の公式モデル年収',
      'ライトハウス45〜49歳データ',
    ],
  },

  'hitachi-social': {
    status: 'estimated',
    primarySalary: 640,
    minSalary: 590,
    maxSalary: 690,
    companyAvgAge: 40.0,
    companyAvgAgeNote: '40.0歳（公式「数字で見る日立社会情報サービス」約40歳・doda 39.9歳・勤続約16年）',
    reviewEstSalary: 558,
    reviewAvgAge: 32.0,
    reviewSampleCount: 175,
    reviewSummary:
      'OpenWork 558万（32歳・175人）／OpenMoney 510万（28.1歳・30人・中央値509万）／ライトハウス 605万（30.7歳・68人）',
    estimationMethodShort: '公式平均年齢40.0歳×OW175人実測＋初任給序列整合',
    estimationMethodDetail:
      '公式平均年齢40.0歳に対しOW40歳実測は643万円（175人）。LH全体605万（30.7歳）は25〜29歳443万(38人)・30〜34歳567万(7人)と乖離する上振れ偏りがあるため割り引き、2026年4月初任給（大卒27.5万・院卒28.5万と日立本体/クリエイトより抑えめ）も考慮して590〜690万円（代表値640万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '公式平均年齢40.0歳とOW175人40歳実測643万円・初任給水準が綺麗に整合',
    credibilityDetail:
      '日立製作所100%子会社（単体約2,820名・非上場・公式年収非公開）です。OW40歳実測643万円とOM（28.1歳510万）・日立グループ内での初任給序列（日立ソリューションズ・クリエイトよりやや下）とも整合し、旧過大推定745万円を是正しています。',
    salaryByAge: {
      age25: 442,
      age30: 536,
      age35: 587,
      age40: 643,
      age45: 717,
      age50: null,
      basisNote:
        'OpenWork（175人）25〜45歳実測準拠。50歳は未確認。残業代全額支給・基本給の伸びは緩やかで昇格・残業が年収に影響。',
    },
    corporateNote:
      '日立製作所100%子会社（2018年に日立INSソフトウェア＋日立公共システム合併で発足）。2026年4月初任給は大卒27.5万・院卒28.5万（固定残業なし）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: '日立社会情報サービス公式（平均約40歳・勤続16年・2026/4初任給大卒27.5万/院卒28.5万）', url: 'https://www.hitachi-sis.co.jp/' },
      { label: 'マイナビ（残業23.5h）／OW（175人・558万）／OM（30人・510万）／LH（68人・605万）' },
    ],
    unconfirmedItems: [
      '公式平均年収・公式賞与確定月数・公式モデル年収',
      'OpenWork 50歳推定値・ライトハウス35歳以上データ',
    ],
  },

  'hitachi-solutions-create': {
    status: 'estimated',
    primarySalary: 675,
    minSalary: 620,
    maxSalary: 730,
    companyAvgAge: 42.7,
    companyAvgAgeNote: '42.7歳（公式2025年度実績42.7歳・勤続18.2年／マイナビ2025/3末42.8歳）',
    reviewEstSalary: 582,
    reviewAvgAge: 32.0,
    reviewSampleCount: 173,
    reviewSummary:
      'OpenWork 582万（32歳・172〜173人）／OpenMoney 618万（29.8歳・中央値600万・人数未確認）／ライトハウス 526万（32.7歳・78人）',
    estimationMethodShort: '公式平均年齢42.7歳×OWカーブ＋賞与6.4ヶ月・直近OM補正',
    estimationMethodDetail:
      '公式平均年齢42.7歳に対するOW補間は656万円（40歳650万・45歳660万とサンプル薄でフラット化）。一方、直近の賞与平均6.4ヶ月実績・2026年4月初任給28.7万/31.2万・直近投稿比率が高いOM（29.8歳618万・中央値600万）の上振れを加味してOW補間から+20万円程度補正し、620〜730万円（代表値675万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '公式平均年齢42.7歳・賞与6.4ヶ月実績とOW173人・OM直近水準を総合評価',
    credibilityDetail:
      '日立ソリューションズ100%子会社（4,168名・非上場・公式年収非公開、親会社日立ソリューションズとは別法人）です。基本給は控えめながら近年賞与6.4ヶ月実績と初任給引上げが効いており、過去蓄積のOW/LHと直近OMの中間帯で評価しています。',
    salaryByAge: {
      age25: 452,
      age30: 549,
      age35: 618,
      age40: 650,
      age45: 660,
      age50: 686,
      basisNote:
        'OpenWork（172〜173人）全年代実測準拠。OW40〜45歳カーブはサンプル薄でフラット化しており、直近賞与6.4ヶ月・OM水準（29.8歳618万）を加味して全社推定を+20万円補正。',
    },
    corporateNote:
      '日立ソリューションズ100%子会社（2026年4月1日現在4,168名、親会社日立ソリューションズとは別法人）。2026年度初任給は大卒28.7万・院卒31.2万、近年賞与平均6.4ヶ月実績。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: '日立ソリューションズ・クリエイト公式（2026/4 4,168名・2025年度平均年齢42.7歳）', url: 'https://www.hitachi-solutions-create.co.jp/' },
      { label: 'マイナビ（初任給28.7万/31.2万・賞与6.4ヶ月・勤続18.2〜18.5年）／OW（173人・582万）／OM（618万）／LH（78人・526万）' },
    ],
    unconfirmedItems: [
      '公式平均年収・公式年齢別モデル年収',
      'OpenMoneyの正確な回答者数',
      'ライトハウス40歳以上の年代別データ',
    ],
  },

  'ctc-tech': {
    status: 'estimated',
    primarySalary: 795,
    minSalary: 730,
    maxSalary: 860,
    companyAvgAge: 38.0,
    companyAvgAgeNote: '38.0歳（マイナビ公式38歳：男39歳/女35歳、勤続12.1年）',
    reviewEstSalary: 716,
    reviewAvgAge: 32.0,
    reviewSampleCount: 155,
    reviewSummary:
      'OpenWork 716万（32歳・155人）／OpenMoney 778万（32.5歳・91件・中央値750万）／ライトハウス 638万（33.8歳・53人）',
    estimationMethodShort: '公式平均年齢38.0歳×OW補間804万＋公式モデル整合',
    estimationMethodDetail:
      'マイナビ公式平均年齢38.0歳に対するOW年齢別線形補間は804万円（35歳761万・40歳833万）。公式モデル年収（27歳620万・32歳750万、業績連動手当込）とOM中央値（32.5歳750万）が完全一致。LH低め水準（638万）と業績連動変動幅を考慮し、730〜860万円（代表値795万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '公式平均年齢38歳・公式32歳モデル750万・OM中央値750万・OW補間804万が極めて高く整合',
    credibilityDetail:
      '伊藤忠テクノソリューションズ（CTC・2023/12上場廃止）100%子会社（非上場・公式年収非公開、親会社CTC単体とは別法人）です。毎月の業績連動手当（前年度基本給18%等）と賞与の比重が大きく、好業績期には800万円前後へ届く水準です。',
    salaryByAge: {
      age25: 559,
      age30: 660,
      age35: 761,
      age40: 833,
      age45: 893,
      age50: null,
      basisNote:
        'OpenWork（155人）25〜45歳実測準拠（50歳未確認）。公式採用モデル年収（残業25h・業績連動手当込）は27歳約620万・32歳約750万。',
    },
    corporateNote:
      '伊藤忠テクノソリューションズ（CTC）100%子会社（親会社CTC単体とは別法人）。2026年3月に本社を虎ノ門から港区新橋へ移転。基本給＋業績連動手当（基本給18%等）＋賞与で業績連動比率が高い。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'CTCテクノロジー公式（2026/3本社移転）', url: 'https://www.ctct.co.jp/' },
      { label: 'マイナビ（38歳・勤続12.1年・初任給27.49万・モデル27歳620万/32歳750万）／OW（155人・716万）／OM（91件・778万）／LH（53人・638万）' },
    ],
    unconfirmedItems: [
      '公式平均年収・公式賞与確定月数・2026年4月初任給改定有無',
      'OpenWork 50歳推定値・ライトハウス30〜34歳および40歳以上データ',
    ],
  },

  'scsk-minori': {
    status: 'estimated',
    primarySalary: 595,
    minSalary: 540,
    maxSalary: 650,
    companyAvgAge: 41.1,
    companyAvgAgeNote: '41.1歳（マイナビ・学情公式データ・勤続14.2年）',
    reviewEstSalary: 457,
    reviewAvgAge: 31.0,
    reviewSampleCount: 105,
    reviewSummary:
      'OpenWork 457万（31歳・105人）／OpenMoney 531万（31.3歳・12件・中央値508万）／ライトハウス 460万（31.8歳・61人）',
    estimationMethodShort: '公式平均41.1歳×OW40歳597万＋旧有報アンカー整合',
    estimationMethodDetail:
      '全社平均年齢41.1歳に対しOW（31歳457万）・LH（31.8歳460万）は約10歳若い。OW40歳実測597万円・LH40〜44歳625万円（6人）に加え、旧ミノリソリューションズ上場最終期（2019年3月期有報）の公式536万円（38.9歳）からの+2.2歳・7年分賃上げ推計（585〜605万）とも完全整合するため、540〜650万円（代表値595万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '公式平均年齢41.1歳・OW/LH計166人・旧上場最終期有報536万(38.9歳)アンカーの3点が完全整合',
    credibilityDetail:
      'SCSK 100%子会社（非上場・公式年収非公開）です。旧過大推定（670〜790万円）を実測ベースへ大幅是正しています。なお45/50歳OW欠損・OM12件の小標本および2026年7月の一部事業親会社移管に留意してください。',
    salaryByAge: {
      age25: 371,
      age30: 453,
      age35: 542,
      age40: 597,
      age45: null,
      age50: null,
      basisNote:
        'OpenWork（105人）25〜40歳実測準拠（45/50歳未確認）。参考：旧ミノリソリューションズ2019年3月期有報単体平均535〜536万円（38.9歳）、LH40〜44歳625万（6人）。',
    },
    corporateNote:
      'SCSK 100%子会社（親会社SCSKは2026年3月12日東証プライム上場廃止・住友商事完全子会社化）。2026年7月1日付でデジタルエンジニアリング部を親会社SCSKへ吸収分割（法人自体は存続）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'SCSK Minoriソリューションズ公式（2026/3/25吸収分割発表・初任給東京大卒26.58万）', url: 'https://www.scskminori.co.jp/' },
      { label: 'マイナビ・学情（41.1歳・勤続14.2年）／旧ミノリソリューションズ2019年3月期有報（536万・38.9歳）' },
      { label: 'OW（105人・457万）／OM（12件・531万）／LH（61人・460万）' },
    ],
    unconfirmedItems: [
      '現行の公式平均年収・公式賞与確定月数・公式年齢別モデル年収',
      'OpenWork 45歳・50歳推定値およびライトハウス35〜39歳・45歳以上データ',
      '2026年7月1日デジタルエンジニアリング部移管後の平均年収への影響',
    ],
  },

  'hitachi-systems': {
    status: 'estimated',
    primarySalary: 840,
    minSalary: 780,
    maxSalary: 900,
    companyAvgAge: 45.3,
    companyAvgAgeNote: '45.3歳（2025年度公式人的資本データ集：男46.2歳/女41.2歳・勤続21.8年・単体10,715名）',
    reviewEstSalary: 650,
    reviewAvgAge: 32.0,
    reviewSampleCount: 632,
    reviewSummary:
      'OpenWork 650万（32歳・632人）／OpenMoney 673万（30.6歳・249件・中央値618万）／ライトハウス 624万（36.4歳・247人）',
    estimationMethodShort: '公式平均45.3歳×OW/LH高年層実測（上方偏り5〜7%割引）',
    estimationMethodDetail:
      '公式平均年齢45.3歳に対するOW補間は894万円（45歳891万・50歳937万）、LH45〜49歳855万・50〜54歳837万。一方、単体10,715名には全国CE・保守運用・担当止まり層（公式理論年収510〜790万）や再雇用層も含まれ、高年層口コミの上方バイアスと親会社日立本体との序列を考慮し5〜7%割り引いた780〜900万円（代表値840万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '公式平均年齢45.3歳・公式等級理論年収・3媒体計1,128人の厚い実測をベースに上方偏りを調整',
    credibilityDetail:
      '日立製作所100%子会社（単体10,715名・非上場・公式人的資本データ集にも平均年収は非開示）です。公式理論年収は担当510〜790万・主任技師850〜1,060万・課長以上1,120万〜（＋業績賞与・手当）。口コミ回答平均（30〜36歳）と全社45.3歳の年齢乖離が約13歳ある点に留意してください。',
    salaryByAge: {
      age25: 465,
      age30: 600,
      age35: 717,
      age40: 814,
      age45: 891,
      age50: 937,
      basisNote:
        'OpenWork（632人）全年代実測準拠。公式理論年収は担当510〜790万・主任技師850〜1,060万・課長以上1,120万〜（LH45〜49歳855万・50〜54歳837万）。',
    },
    corporateNote:
      '日立製作所100%子会社（単体10,715名・連結20,947名［2026/4］）。2024年4月に四国日立システムズ・セキュアブレイン、2025年4月に日立インフォメーションエンジニアリングを吸収合併。2026年6月初任給は大卒28.7万・院卒31.2万。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: '日立システムズ公式（2025年度人的資本データ集45.3歳・勤続21.8年・公式理論年収・2026初任給）', url: 'https://www.hitachi-systems.com/' },
      { label: 'OW（632人・650万）／OM（249件・673万・中央値618万）／LH（247人・624万・45〜49歳855万）' },
    ],
    unconfirmedItems: [
      '公式全社平均年収（人的資本データ集でも非開示）',
      '日立システムズ単体の公式賞与確定月数実績',
    ],
  },

  'nissay-it': {
    status: 'estimated',
    primarySalary: 745,
    minSalary: 680,
    maxSalary: 810,
    companyAvgAge: null,
    companyAvgAgeNote: '未確認（公式非公開／マイナビ2028勤続13.8年・2,735名）',
    reviewEstSalary: 593,
    reviewAvgAge: 32.0,
    reviewSampleCount: 292,
    reviewSummary:
      'OpenWork 593万（32歳・292人）／OpenMoney 664万（31.5歳・97人・中央値630万）／ライトハウス 577万（32.3歳・94人）',
    estimationMethodShort: '3媒体483人＋2023〜2025年大規模ベア・dodaモデル加味',
    estimationMethodDetail:
      '2023〜2025年の段階的ベースアップ（27卒大卒28.5万・院卒29.5万）により、過去蓄積のOW（593万）・LH（577万）より直近投稿比率が高いOM（31.5歳664万・中央値630万）やdoda最新モデル（26歳450万・30歳600万・35歳770万）が大幅に高い。勤続13.8年から推定される年齢層と新体系を踏まえ680〜810万円（代表値745万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '口コミ計483人と豊富だが、公式平均年齢が非公開かつ2023〜2025年大幅ベア前後の投稿が混在',
    credibilityDetail:
      '日本生命グループのIT戦略企業（非上場・公式年収/平均年齢非公開、SHIFT子会社のニッセイコムとは別法人）です。大幅ベースアップにより直近水準は旧口コミより上振れしていますが、全社平均年齢が非公開のため基準統一により参考幅としています。',
    salaryByAge: {
      age25: 452,
      age30: 556,
      age35: 676,
      age40: 767,
      age45: 794,
      age50: 759,
      basisNote:
        'OpenWork（292人）全年代実測準拠。2023〜2025年大規模ベア後のdoda最新モデルは26歳450万・30歳600万・35歳770万と上振れ。50歳759万＜45歳794万の逆転はサンプル薄・役職定年等の影響。',
    },
    corporateNote:
      '日本生命グループ（主要株主：日本生命・日本IBM・TISI・SCSK・日立製作所、2,735名）。SHIFT子会社の「ニッセイコム」とは完全に別法人。2023〜2025年に大規模ベースアップ実施。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'ニッセイ情報テクノロジー公式（27卒初任給大卒28.5万/院卒29.5万）', url: 'https://www.nissay-it.co.jp/' },
      { label: 'マイナビ2028（勤続13.8年・2,735名）・dodaモデル（30歳600万/35歳770万）／OW（292人・593万）／OM（97人・664万）／LH（94人・577万）' },
    ],
    unconfirmedItems: [
      '公式平均年収・公式全社平均年齢（非公開）',
      '主要株主5社の正確な出資比率・公式賞与確定月数',
      'ライトハウス50〜54歳データ',
    ],
  },

  'ogis-ri': {
    status: 'estimated',
    primarySalary: 770,
    minSalary: 710,
    maxSalary: 830,
    companyAvgAge: 43.9,
    companyAvgAgeNote: '43.9歳（2025年3月公式採用情報：男44.9歳/女41.3歳、勤続17.3年）',
    reviewEstSalary: 637,
    reviewAvgAge: 36.0,
    reviewSampleCount: 116,
    reviewSummary:
      'OpenWork 637万（36歳・116人）／OpenMoney 596万（32.1歳・37人・中央値600万）／ライトハウス 602万（36.2歳・69人）',
    estimationMethodShort: '公式平均43.9歳×OW補間759万＋LH40代・公式モデル整合',
    estimationMethodDetail:
      '公式平均年齢43.9歳に対するOW年齢別線形補間は759万円（40歳697万・45歳777万）、LH 40〜44歳平均は757万円（12人）・45〜49歳は825万円（6人）。さらに公式キャリア採用モデル（30歳570万・35歳680万・40歳840万）および賞与約5ヶ月実績とも綺麗に整合するため、710〜830万円（代表値770万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '公式平均年齢43.9歳・公式キャリアモデル・OW補間759万・LH40〜49歳757〜825万のすべてが整合',
    credibilityDetail:
      '大阪ガス（Daigas）100%子会社（非上場・公式年収非公開、子会社のさくら情報システムとは別法人）です。口コミ回答平均（32〜36歳）より全社平均年齢（43.9歳）が約8〜12歳高く、40代実測および公式40歳モデル840万円と整合する水準です。',
    salaryByAge: {
      age25: 434,
      age30: 558,
      age35: 632,
      age40: 697,
      age45: 777,
      age50: 860,
      basisNote:
        'OpenWork（116人）全年代実測準拠。公式キャリア採用モデル（残業・賞与込）は30歳570万・35歳680万・40歳840万、LH40〜44歳757万・45〜49歳825万。',
    },
    corporateNote:
      '大阪ガス（Daigas）100%子会社（子会社のさくら情報システムとは別法人）。2025年1月にフィリピンFasttrack SolutionsのERP事業を取得。賞与目安年間約5ヶ月。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'オージス総研公式（2025/3平均年齢43.9歳・勤続17.3年・キャリア採用モデル30歳570万/35歳680万/40歳840万）', url: 'https://www.ogis-ri.co.jp/' },
      { label: 'マイナビ（初任給大卒26.0万/院卒27.43万）／OW（116人・637万）／OM（37人・596万）／LH（69人・602万）' },
    ],
    unconfirmedItems: [
      '公式平均年収（非上場のため非公開）',
      '2026年4月新卒初任給改定の有無・公式サイト上の賞与確定月数',
      'ライトハウス50〜54歳データ',
    ],
  },

  // =========================================================================
  // カード・決済業界（新規追加12社）：2026-12-25 調査・独立再検証完了
  // =========================================================================

  jcb: {
    status: 'estimated',
    primarySalary: 820,
    minSalary: 750,
    maxSalary: 890,
    companyAvgAge: null,
    companyAvgAgeNote:
      '公式合算値未確認（公式採用FAQ男女別：男40.7歳/女39.5歳［2024/9］／参考：男女比40.2%/59.8%での加重平均約40.0歳）',
    reviewEstSalary: 697,
    reviewAvgAge: 33.0,
    reviewSampleCount: 462,
    reviewSummary:
      'OpenWork 697万（33歳・462人）／OpenMoney 764万（31.3歳・282件・中央値750万）／ライトハウス 662万（33.9歳・146人）',
    estimationMethodShort: '3媒体計890件＋参考40歳水準OW807万・初任給30万整合',
    estimationMethodDetail:
      '公式の合算平均年齢は未公表だが、男女別公式値（男40.7歳・女39.5歳）と厚労省DB男女比（40.2%:59.8%）の参考加重平均は約40.0歳。OW40歳実測807万・45歳876万・LH40〜44歳777万・OM31.3歳764万（中央値750万）および2026年基幹職初任給30.0万を踏まえ、750〜890万円（代表値820万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '3媒体計890件と非常に豊富だが、公式の男女合算平均年齢が非公表のため参考幅として統一',
    credibilityDetail:
      '日本発唯一の国際カードブランド（非上場・単体4,472名・営業収益4,662億円・公式年収非公開）です。40歳前後の実測値は780〜850万円付近で綺麗に整合しますが、公式合算平均年齢が未公開のため他業界・Batch 3基準と揃えて低（参考幅）としています。',
    salaryByAge: {
      age25: 521,
      age30: 625,
      age35: 724,
      age40: 807,
      age45: 876,
      age50: 954,
      basisNote:
        'OpenWork（462人）全年代実測準拠。ライトハウス30〜34歳723万・35〜39歳736万・40〜44歳777万とも整合。',
    },
    corporateNote:
      '非上場・独立系（三菱UFJ銀行・三井住友銀行・トヨタFS等出資）。2026年3月期単体営業収益4,662億円・営業利益494億円。2026年10月15日にりそなHDと資本業務提携契約締結。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'JCB公式（採用FAQ男40.7歳/女39.5歳・初任給30.0万・決算公告）', url: 'https://www.jcb.co.jp/' },
      { label: 'OW（462人・697万）／OM（282件・764万・中央値750万）／LH（146人・662万）' },
    ],
    unconfirmedItems: [
      '単体公式平均年収（非上場のため非公開）',
      '公式の男女合算平均年齢・院卒別初任給の有無・公式賞与確定月数',
      'ライトハウス45歳以上の年代別データ',
    ],
  },

  smcc: {
    status: 'estimated',
    primarySalary: 800,
    minSalary: 740,
    maxSalary: 860,
    companyAvgAge: 42.8,
    companyAvgAgeNote: '42.8歳（2025年度末・マイナビ2028公式「42歳9ヶ月」・勤続17.5年・単体5,200名）',
    reviewEstSalary: 647,
    reviewAvgAge: 32.0,
    reviewSampleCount: 351,
    reviewSummary:
      'OpenWork 647万（32歳・351人）／OpenMoney 722万（29.8歳・約259〜372件・中央値670万）／ライトハウス 624万（34.3歳・150人）',
    estimationMethodShort: '公式平均42.8歳×OW補間793万＋3媒体・初任給30万整合',
    estimationMethodDetail:
      '公式平均年齢42.8歳に対するOW年齢別線形補間は793万円（40歳766万・45歳814万）。OMは29.8歳で722万円（中央値670万）、LHは40〜44歳712万・45〜49歳741万とやや控えめだが、2026年基幹職初任給30.0万・賞与高水準・SMBCファイナンスサービス統合影響も踏まえ740〜860万円（代表値800万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '公式平均年齢42.8歳と3媒体計750件超のデータが800万円前後で安定整合',
    credibilityDetail:
      'SMFG 100%子会社（単体5,200名・営業収益7,259億円・非上場・公式年収非公開）です。2024年4月のSMBCファイナンスサービス吸収合併と2026年3月のVポイントマーケティング（旧CCCMKHD）子会社化により事業規模が拡大しています。',
    salaryByAge: {
      age25: 479,
      age30: 604,
      age35: 699,
      age40: 766,
      age45: 814,
      age50: 852,
      basisNote:
        'OpenWork（351人）全年代実測準拠。ライトハウス40〜44歳712万・45〜49歳741万との差（旧セディナ層混在等）に留意。',
    },
    corporateNote:
      '三井住友FG 100%子会社（2026/3期単体営業収益7,259億・5,200名）。2024年4月1日SMBCファイナンスサービス吸収合併。2026年3月31日CCCMKHD子会社化完了（4月1日「Vポイントマーケティング株式会社」へ商号変更済）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: '三井住友カード公式（2026/3期決算公告・2025年度残業17.8h/有給92.6%）', url: 'https://www.smbc-card.com/' },
      { label: 'マイナビ2028（42歳9ヶ月・勤続17.5年・初任給30.0万）／OW（351人・647万）／OM（722万）／LH（150人・624万）' },
    ],
    unconfirmedItems: [
      '単体公式平均年収（非上場のため非公開）',
      '公式賞与確定月数・家賃補給金の上限条件',
      'OpenMoney厳密な単一集計人数・ライトハウス50〜54歳データ',
    ],
  },

  'mufg-nicos': {
    status: 'estimated',
    primarySalary: 745,
    minSalary: 690,
    maxSalary: 800,
    companyAvgAge: 43.1,
    companyAvgAgeNote: '43.1歳（マイナビ・四季報/東洋経済・doda・勤続18.1〜18.4年）',
    reviewEstSalary: 604,
    reviewAvgAge: 32.0,
    reviewSampleCount: 312,
    reviewSummary:
      'OpenWork 604万（32歳・312人）／OpenMoney 644万（29.9歳・約58〜81件・中央値600万）／ライトハウス 566万（35.4歳・126人）',
    estimationMethodShort: '平均年齢43.1歳×OW補間744万＋LH40代754万完全一致',
    estimationMethodDetail:
      '平均年齢43.1歳に対するOW年齢別線形補間は744万円（40歳710万・45歳764万）。ライトハウス40〜44歳平均754万円・45〜49歳755万円と極めて綺麗に一致。システム統合費用による最終赤字（2026/3期▲405億円）と2026年初任給30.0万円の両面を踏まえ、690〜800万円（代表値745万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '平均年齢43.1歳に対するOW補間744万とLH40〜49歳754〜755万が完全一致（計500件超）',
    credibilityDetail:
      'MUFG 100%子会社（非上場・公式年収非公開）です。2027年4月1日付で「三菱UFJカード株式会社」へ社名変更予定。システム統合費用の負担による2期連続最終赤字には留意してください。',
    salaryByAge: {
      age25: 461,
      age30: 557,
      age35: 639,
      age40: 710,
      age45: 764,
      age50: 783,
      basisNote:
        'OpenWork（312人）全年代実測準拠。ライトハウス40〜44歳754万・45〜49歳755万とほぼ一致。',
    },
    corporateNote:
      'MUFG 100%子会社（2026/3期単体営業収益3,292億・最終赤字▲405億：システム統合費用等）。2027年4月1日付で「三菱UFJカード株式会社」へ社名変更予定。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: '三菱UFJニコス公式（2027/4社名変更発表・採用情報）', url: 'https://www.cr.mufg.jp/' },
      { label: 'マイナビ・四季報（43.1歳・勤続18.1〜18.4年）／OW（312人・604万）／OM（644万）／LH（126人・566万）' },
    ],
    unconfirmedItems: [
      '単体公式平均年収（非上場のため非公開）',
      '公式賞与確定月数・システム・デジタルコースの採用枠数',
      'OpenMoney厳密な単一集計人数・ライトハウス50〜54歳データ',
    ],
  },

  'rakuten-card': {
    status: 'official',
    officialSourceLabel: '2025年12月期（第26期）有価証券報告書・単体',
    primarySalary: 817,
    minSalary: 817,
    maxSalary: 817,
    companyAvgAge: 34.0,
    companyAvgAgeNote: '34.0歳（2025年12月期有報・単体2,208名・勤続7.4年）',
    reviewEstSalary: 565,
    reviewAvgAge: 28.0,
    reviewSampleCount: 157,
    reviewSummary:
      'OpenWork 565万（28歳・157人）／OpenMoney 713万（29.5歳・87人・中央値640万）／ライトハウス 524万（27.8歳・76人）',
    estimationMethodShort: '有価証券報告書（第26期・単体）公式値を採用',
    estimationMethodDetail:
      '非上場ながら社債発行等のため有価証券報告書を提出。2025年12月期（第26期）単体平均年間給与8,169,000円（平均年齢34.0歳・勤続7.4年・2,208名）を採用。前期（2024年12月期）は792万円（33.9歳）。親グループ楽天G（4755：850.8万円）とは別法人。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary:
      '2025年12月期有報の単体公式値817万円（平均34.0歳・前期792万円から伸長）をメイン表示',
    credibilityDetail:
      '有報提出会社としての公式法定開示値です。口コミサイトは20代（27.8〜29.5歳）に回答者が偏っているため524〜713万円と低く見えますが、OW35歳843万・OM ITエンジニア768万（平均29.5歳）の通り若手〜30代の上昇カーブが非常に急です。',
    salaryByAge: {
      age25: 446,
      age30: 640,
      age35: 843,
      age40: 942,
      age45: null,
      age50: null,
      basisNote:
        'OpenWork（157人）25〜40歳実測準拠（45/50歳未確認）。単体公式平均817万円（34.0歳）と整合。',
    },
    corporateNote:
      '2026年10月1日付のフィンテック事業再編により、楽天銀行による完全子会社化が完了（直接親会社が楽天銀行へ移行・最終親グループは楽天グループ）。2025/12期単体営業収益3,755億円・営業利益約483億円。',
    dataYear: '2025年12月期（第26期有報）',
    auditedAt: '2026-12-25',
    sources: [
      { label: '楽天カード公式', url: 'https://www.rakuten-card.co.jp/' },
      { label: 'EDINET 楽天カード 第26期有価証券報告書（8,169千円・34.0歳・2,208名）' },
      { label: 'OW（157人・565万）／OM（87人・713万）／LH（76人・524万）' },
    ],
    unconfirmedItems: [
      '年次有給休暇単独の取得率（公表82〜83%はサクセス休暇合算）',
      '新卒採用人数実績確定値・公式賞与確定月数・OpenWork 45/50歳値',
    ],
  },

  saison: {
    status: 'official',
    officialSourceLabel: '2026年3月期（第76期）有価証券報告書・単体',
    primarySalary: 667,
    minSalary: 667,
    maxSalary: 667,
    companyAvgAge: 44.4,
    companyAvgAgeNote: '44.4歳（2026年3月期有報・単体3,446名・勤続15.4年）',
    reviewEstSalary: 516,
    reviewAvgAge: 32.0,
    reviewSampleCount: 393,
    reviewSummary:
      'OpenWork 516万（32歳・393人）／OpenMoney 603万（30.6歳・45人・中央値551万）／ライトハウス 477万（34.0歳・248人）',
    estimationMethodShort: '有価証券報告書（第76期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年3月期（第76期）有価証券報告書の提出会社単体平均年間給与6,668,835円（平均年齢44.4歳・勤続15.4年・3,446名）を採用。前期（2025年3月期）の6,029,414円（約603万円）から+64万円の大幅賃上げ・好業績反映。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary:
      '東証プライム上場・2026年3月期有報の単体公式値667万円（前期603万から大幅伸長）',
    credibilityDetail:
      '法定開示の単体公式平均年収です。全社平均年齢44.4歳に対し口コミ平均は30.6〜34.0歳と約10〜14歳若く、かつ2025〜2026年の大幅処遇改善（初任給Nコース30.1万）前の投稿が多く含まれるため、口コミ平均より実態が高く出ています。',
    salaryByAge: {
      age25: 408,
      age30: 478,
      age35: 514,
      age40: 546,
      age45: 604,
      age50: 705,
      basisNote:
        'OpenWork（393人）全年代実測準拠。2026年3月期の大幅処遇改善（平均603→667万）前の過去口コミを含む点に留意。',
    },
    corporateNote:
      '東証プライム8253。2026年3月期連結純収益4,728億円・事業利益1,020億円（IFRS）。2027年卒向け初任給は大卒Nコース30.1万・院卒Nコース32.74万。',
    dataYear: '2026年3月期（第76期有報）',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'クレディセゾン公式IR（第76期有価証券報告書・6,668,835円）', url: 'https://www.saisoncard.co.jp/' },
      { label: 'OW（393人・516万）／OM（45人・603万）／LH（248人・477万）' },
    ],
    unconfirmedItems: [
      '2026年3月期単体営業収益の正確な百万円単位数値',
      '公式賞与確定月数・借上社宅/住宅手当の上限額詳細',
    ],
  },

  'epos-card': {
    status: 'official',
    officialSourceLabel: '丸井グループ2026年3月期有報「最大人員会社」公式開示（単体）',
    primarySalary: 592,
    minSalary: 592,
    maxSalary: 592,
    companyAvgAge: 47.9,
    companyAvgAgeNote: '47.9歳（丸井G2026年3月期有報「最大人員会社」開示：1,437名・勤続25.1年）',
    reviewEstSalary: 515,
    reviewAvgAge: 33.0,
    reviewSampleCount: 163,
    reviewSummary:
      'エポス単体OW11件不足・OM/LH未確認（参考：親会社・丸井G OW 515万/33歳/163人・OM 579万/30.8歳/26人・LH 460万/36.5歳/114人）',
    estimationMethodShort: '親会社丸井G有報「最大人員会社」公式開示を採用',
    estimationMethodDetail:
      '丸井グループ第90期（2026年3月期）有価証券報告書の「最大人員会社」開示にて、エポスカード単体平均年間給与5,917,500円（対前年+3.6%・1,437名・平均47.9歳・勤続25.1年）が公式開示。持株会社丸井G単体（689万円・275名・39.6歳）とは明確に区別。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary:
      '親会社丸井G有報の「最大人員会社」開示で単体公式592万円（47.9歳・勤続25.1年）を確認',
    credibilityDetail:
      '非上場子会社ですが、金融庁の人的資本・最大人員会社開示ルールによりエポスカード単体の公式平均年収が有報上で確認できました。なおグループ出向・配置構造により平均年齢47.9歳・勤続25.1年と高めのため、若手・中途採用のレンジとは区別してご覧ください。',
    salaryByAge: {
      age25: null,
      age30: 451,
      age35: 507,
      age40: 538,
      age45: null,
      age50: null,
      basisNote:
        'エポス単体の年齢別統計は未確認のため、一括採用・共通等級の親会社丸井G OpenWork（163人）30〜40歳実測を参考表示。',
    },
    corporateNote:
      '丸井グループ100%子会社（2026/3期単体営業収益1,830億・営業利益423億）。丸井グループ一括採用・出向方式。2025年4月以降、大卒・院卒初任給を31.5万円（27卒32.7万円記載あり）へ大幅引上げ。',
    dataYear: '2026年3月期（丸井G第90期有報）',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'エポスカード公式', url: 'https://www.eposcard.co.jp/' },
      { label: '丸井グループ公式IR（2026/3期有報・最大人員会社開示5,917,500円）', url: 'https://www.0101maruigroup.co.jp/' },
    ],
    unconfirmedItems: [
      'エポス単体の口コミ集計値（OW11件不足・OM/LH未確認）',
      'エポス単体の残業・有給率（表示は丸井G実績）・住宅補助詳細',
    ],
  },

  'aeon-fs': {
    status: 'official',
    officialSourceLabel: '2026年2月期（第45期）有価証券報告書・単体',
    primarySalary: 712,
    minSalary: 712,
    maxSalary: 712,
    companyAvgAge: 40.7,
    companyAvgAgeNote: '40.7歳（2026年2月期有報・単体1,859名・勤続11.6年）',
    reviewEstSalary: 562,
    reviewAvgAge: 31.0,
    reviewSampleCount: 278,
    reviewSummary:
      'OpenWork 562万（31歳・278人）／OpenMoney 656万（32.5歳・70件・中央値638万）／ライトハウス 515万（33.0歳・134人）',
    estimationMethodShort: '有価証券報告書（第45期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年2月期（第45期）有価証券報告書の単体平均年間給与7,117千円（約712万円・40.7歳・勤続11.6年・1,859名）を採用。前期（2025年2月期）633万円から+79万円の大幅上昇。2023年6月にイオンクレジットサービスを吸収合併済のため、イオンカード直接運営事業会社の単体数値。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary:
      '東証プライム上場・2026年2月期有報の単体公式値712万円（前期633万から大幅伸長）',
    credibilityDetail:
      '法定開示の単体公式平均年収です。2023年6月にイオンカード運営会社を吸収合併しており、純粋持株会社ではなく事業会社単体（1,859名）の数値です（連結子会社イオン銀行は別法人）。',
    salaryByAge: {
      age25: 418,
      age30: 531,
      age35: 606,
      age40: 679,
      age45: 773,
      age50: null,
      basisNote:
        'OpenWork（278人）25〜45歳実測準拠（50歳未確認）。近年の大幅処遇改善（633→712万）反映前の過去口コミを含む点に留意。',
    },
    corporateNote:
      '東証プライム8570（イオン約48.2%）。2026/2期連結営業収益5,694億円。2026年5月1日AFSコーポレーション吸収合併済、2027年2月1日エー・シー・エス債権管理回収吸収合併予定。',
    dataYear: '2026年2月期（第45期有報）',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'イオンフィナンシャルサービス公式IR（第45期有報・7,117千円）', url: 'https://www.aeonfinancial.co.jp/' },
      { label: 'OW（278人・562万）／OM（70件・656万）／LH（134人・515万）' },
    ],
    unconfirmedItems: [
      '公式賞与確定月数・借上社宅/補助の上限額詳細',
      'OpenWork 50歳推定値・ライトハウス45〜49歳データ',
    ],
  },

  orico: {
    status: 'official',
    officialSourceLabel: '2026年3月期（第66期）有価証券報告書・単体',
    primarySalary: 666,
    minSalary: 666,
    maxSalary: 666,
    companyAvgAge: 43.1,
    companyAvgAgeNote: '43.1歳（2026年3月期有報・単体3,866名・勤続17.3年）',
    reviewEstSalary: 489,
    reviewAvgAge: 30.0,
    reviewSampleCount: 336,
    reviewSummary:
      'OpenWork 489万（30歳・336人）／OpenMoney 552万（29.7歳・44件・中央値540万）／ライトハウス 480万（32.2歳・201人）',
    estimationMethodShort: '有価証券報告書（第66期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年3月期（第66期）有価証券報告書の単体平均年間給与6,663,653円（約666万円・43.1歳・勤続17.3年・3,866名）を採用。前期（2025年3月期）627万円から+39万円上昇。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary:
      '東証プライム上場・2026年3月期有報の単体公式値666万円（前期627万から上昇）',
    credibilityDetail:
      '法定開示の単体公式平均年収です。全社平均年齢43.1歳に対し口コミ平均が30歳前後と13歳以上若いため、口コミ全体平均（480〜552万）は低めに出ています。',
    salaryByAge: {
      age25: 394,
      age30: 488,
      age35: 569,
      age40: 633,
      age45: 679,
      age50: 709,
      basisNote:
        'OpenWork（336人）全年代実測準拠。2026/3期の賃上げ反映後の実態はやや上振れ傾向。',
    },
    corporateNote:
      '東証プライム8585（みずほ銀行33.7%）。2026/3期連結営業収益2,476億円。2027年4月1日に子会社「ビジネスオリコ」吸収合併予定。2027年卒よりIT/データ向け「ジョブコース」新設。',
    dataYear: '2026年3月期（第66期有報）',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'オリコ公式IR（第66期有報・6,663,653円）', url: 'https://www.orico.co.jp/' },
      { label: 'OW（336人・489万）／OM（44件・552万）／LH（201人・480万）' },
    ],
    unconfirmedItems: [
      '公式賞与確定月数・住宅補助/社宅の上限額詳細',
      'ライトハウス50〜54歳データ',
    ],
  },

  jaccs: {
    status: 'official',
    officialSourceLabel: '2026年3月期（第95期）有価証券報告書・単体',
    primarySalary: 677,
    minSalary: 677,
    maxSalary: 677,
    companyAvgAge: 40.4,
    companyAvgAgeNote: '40.4歳（2026年3月期有報・単体2,676名・勤続15.5年）',
    reviewEstSalary: 492,
    reviewAvgAge: 30.0,
    reviewSampleCount: 242,
    reviewSummary:
      'OpenWork 492万（30歳・242人）／OpenMoney 497万（28.9歳・29人・中央値450万）／ライトハウス 459万（33.1歳・約190人）',
    estimationMethodShort: '有価証券報告書（第95期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年3月期（第95期・2026/6/22提出）有価証券報告書の単体平均年間給与6,765千円（四捨五入677万円・40.4歳・勤続15.5年・2,676名）を採用。推移：2024/3期618万→2025/3期651万→2026/3期677万円。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary:
      '東証プライム上場・2026年3月期有報の単体公式値677万円（実額6,765千円・着実に伸長）',
    credibilityDetail:
      '法定開示の単体公式平均年収です（媒体により切捨676万表記あり、当サイトは四捨五入677万に統一）。口コミ平均は30歳前後のため459〜497万ですが、賞与年5.5〜5.7ヶ月と残業13.0hの堅実な処遇です。',
    salaryByAge: {
      age25: 418,
      age30: 458,
      age35: 496,
      age40: 557,
      age45: 646,
      age50: null,
      basisNote:
        'OpenWork（242人）25〜45歳実測準拠（50歳未確認）。近年の大幅処遇改善（618→677万）と賞与約5.6ヶ月分が過去口コミを上回る背景。',
    },
    corporateNote:
      '東証プライム8584。2025年9月の第三者割当増資（約390億円）完了によりMUFGグループ議決権割合40.00%へ拡大。2026/3期連結営業収益1,923億円。',
    dataYear: '2026年3月期（第95期有報）',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'ジャックス公式IR（第95期有報・6,765千円）', url: 'https://www.jaccs.co.jp/' },
      { label: 'OW（242人・492万）／OM（29人・497万）／LH（約190人・459万）' },
    ],
    unconfirmedItems: [
      '単体営業収益・借上げ社宅の具体的自己負担額',
      'OpenWork 50歳推定値・ライトハウス50〜54歳データ',
    ],
  },

  viewcard: {
    status: 'estimated',
    primarySalary: 570,
    minSalary: 500,
    maxSalary: 640,
    companyAvgAge: 39.3,
    companyAvgAgeNote: '39.3歳（2025年4月1日・マイナビ公式・勤続7.1年［旧7.3年］）',
    reviewEstSalary: 562,
    reviewAvgAge: 33.0,
    reviewSampleCount: 39,
    reviewSummary:
      'OpenWork 562万（33歳・39人）／OpenMoney 644万（29.1歳・11人・中央値620万）／ライトハウス 458万（34.6歳・37人）',
    estimationMethodShort: '3媒体折衷（少標本・事務層混在）＋初任給28.5万加味',
    estimationMethodDetail:
      '3媒体が458〜644万（幅186万）とばらつくが、LH（458万）は事務系・契約登用層混在による下振れ、OM（644万）はn=11の上振れ傾向。最大サンプルOW（33歳562万）と公式平均年齢39.3歳・2026年初任給28.5万（ライフプラン支援金2万込）を踏まえ、500〜640万円（代表値570万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '少標本（OW39人・OM11人・LH37人）かつ媒体間格差186万円のため広めの参考幅',
    credibilityDetail:
      'JR東日本100%子会社（非上場・単体営業収益522億円・公式年収非公開）です。JR東日本本体とは別法人です。口コミ件数が少なくOW年齢別カーブも凹凸が大きいため低信頼・参考幅としています。',
    salaryByAge: {
      age25: 498,
      age30: 467,
      age35: 482,
      age40: 529,
      age45: null,
      age50: null,
      basisNote:
        'OpenWork（39人）25〜40歳実測準拠（少標本のため25歳＞30歳の逆転あり・45/50歳未確認）。',
    },
    corporateNote:
      'JR東日本100%子会社（2026/3期単体営業収益521.8億円・当期純利益17.0億円）。2024年「JRE BANK」銀行代理開始・11月カード名称刷新。2026年4月初任給は大卒28.5万・院卒29.38万（ライフプラン支援金2万込）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'ビューカード公式（2026/4初任給・決算公告）', url: 'https://www.viewcard.co.jp/' },
      { label: 'マイナビ（39.3歳・勤続7.1年・残業13h・有給88〜90%）／OW（39人・562万）／OM（11人・644万）／LH（37人・458万）' },
    ],
    unconfirmedItems: [
      '単体公式平均年収（非上場のため非公開）',
      '公式賞与確定月数・住宅援助金の具体額・独身寮有無',
      'OpenWork 45/50歳値・ライトハウス45歳以上データ',
    ],
  },

  'gmo-pg': {
    status: 'official',
    officialSourceLabel: '2026年9月期（第33期・2026/12/17提出）有価証券報告書・単体',
    primarySalary: 1026,
    minSalary: 1026,
    maxSalary: 1026,
    companyAvgAge: 38.0,
    companyAvgAgeNote: '38.0歳（2026年9月期有報・単体610名・勤続6.8年）',
    reviewEstSalary: 744,
    reviewAvgAge: 31.0,
    reviewSampleCount: 80,
    reviewSummary:
      'OpenWork 744万（31歳・80人）／OpenMoney 834万（32.0歳・39人・中央値750万）／ライトハウス 677万（33.5歳・33人）',
    estimationMethodShort: '有価証券報告書（第33期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年9月期（第33期・2026年12月17日提出）有価証券報告書の単体平均年間給与10,262,394円（約1,026万円・38.0歳・勤続6.8年・610名）を採用。前期2025年9月期1,097万円（37.5歳）よりやや変動（業績連動賞与）。1,400万円未満であることを確認済。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary:
      '東証プライム上場・最新2026年9月期有報の単体公式値1,026万円（前期1,097万）',
    credibilityDetail:
      '法定開示の単体公式平均年収です。業績連動賞与の影響で期ごとの変動がありますが、1,000万円超えでかつ38.0歳と若く、決済・カード業界トップの給与水準です。',
    salaryByAge: {
      age25: 548,
      age30: 669,
      age35: 787,
      age40: 952,
      age45: null,
      age50: null,
      basisNote:
        'OpenWork（80人）25〜40歳実測準拠（45/50歳未確認）。40歳OW952万・LH40〜44歳934万と公式水準1,026万が整合。',
    },
    corporateNote:
      '東証プライム3769（GMOインターネットグループ約40.7%）。2026/9期連結売上収益952億円・営業利益376億円（IFRS）。住宅補助なし。',
    dataYear: '2026年9月期（第33期有報）',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'GMOペイメントゲートウェイ公式IR（第33期有報・10,262,394円）', url: 'https://www.gmo-pg.com/' },
      { label: 'OW（80人・744万）／OM（39人・834万）／LH（33人・677万）' },
    ],
    unconfirmedItems: [
      'GMO-PG単体での通常コース別・大卒/院卒別の確定初任給内訳',
      '賞与の公式標準支給月数・OpenWork 45/50歳値',
    ],
  },

  'sb-payment': {
    status: 'estimated',
    primarySalary: 770,
    minSalary: 700,
    maxSalary: 840,
    companyAvgAge: 38.5,
    companyAvgAgeNote: '38.5歳（マイナビ・doda 38〜39歳・勤続6.3年［2025年度］）',
    reviewEstSalary: 770,
    reviewAvgAge: 37.0,
    reviewSampleCount: 39,
    reviewSummary:
      'OpenWork 770万（37歳・39人）／OpenMoney 754万（31.5歳・13人・中央値630万）／ライトハウス 約700〜710万（約36.3〜37.0歳）',
    estimationMethodShort: '3媒体700〜770万収束×OW補間757万・賞与加算考慮',
    estimationMethodDetail:
      '平均年齢38.5歳に対するOW年齢別線形補間は757万円（35歳677万・40歳791万）。3媒体すべて700〜770万円に収束しており、2026年初任給30.0万・年間標準賞与4.5ヶ月＋業績特別加算・中途比率約80%を踏まえ700〜840万円（代表値770万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '3媒体は700〜770万に綺麗に収束するが、非上場・少標本（OW39人・OM13人）・大型買収直後で参考幅',
    credibilityDetail:
      'ソフトバンク100%子会社（非上場・公式年収非公開・ソフトバンク本体とは別法人）です。2026年9月30日にSP.LINKS（旧ソニーペイメントサービス）の子会社化を完了。サンプル規模が小さいため参考幅としています。',
    salaryByAge: {
      age25: null,
      age30: 603,
      age35: 677,
      age40: 791,
      age45: 921,
      age50: null,
      basisNote:
        'OpenWork（39人）30〜45歳実測準拠（25/50歳未確認）。賞与は標準4.5ヶ月＋特別加算賞与。',
    },
    corporateNote:
      'ソフトバンク100%子会社（2026/3期単体売上315億・439名）。2026年9月30日にSP.LINKS（旧ソニーペイメントサービス）の持株会社全株式を取得・子会社化完了。2026年初任給は総合職30.0万。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'SBペイメントサービス公式（2026初任給30.0万・SP.LINKS子会社化）', url: 'https://www.sbpayment.co.jp/' },
      { label: 'マイナビ・HRMOS（勤続6.3年・有給74%）／OW（39人・770万）／OM（13人・754万）／LH（約700〜710万）' },
    ],
    unconfirmedItems: [
      '単体公式平均年収（非上場のため非公開）',
      '新卒住宅補助（3年上限）の具体的支給額・エンジニアコース採用人数',
      'OpenWork 25/50歳値・ライトハウスの正確な単一平均値と回答人数',
    ],
  },

  // =========================================================================
  // 新規拡充 SIer 第2弾（20社）：2026-12-25 調査・独立再検証完了
  // =========================================================================

  jbcc: {
    status: 'estimated',
    primarySalary: 700,
    minSalary: 640,
    maxSalary: 760,
    companyAvgAge: null,
    companyAvgAgeNote:
      '事業会社単体未確認（参考：グループ連結45.8歳・勤続18.6年［2026/3人的資本］／doda事業会社記載約42.0歳）',
    reviewEstSalary: 621,
    reviewAvgAge: 34.0,
    reviewSampleCount: 96,
    reviewSummary:
      'OpenWork 621万（34歳・96人）／OpenMoney 743万（33.6歳・13件・中央値730万）／ライトハウス 603万（35.7歳・53人）',
    estimationMethodShort: '事業会社JBCC 3媒体＋参考42〜46歳水準整合',
    estimationMethodDetail:
      '純粋持株会社JBCC HD（17名・1,239万）の有報は除外し、事業会社JBCCの口コミで推計。グループ平均45.8歳（doda42.0歳）に対しOW40歳633万・45歳691万、LH40〜44歳710万・45〜49歳780万。初任給30.0万（固定残業45h含）も踏まえ640〜760万円（代表値700万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '純粋持株会社有報(1,239万)を除外し事業会社実態で推計（単体平均年齢非公開で参考幅）',
    credibilityDetail:
      '東証プライム9889は純粋持株会社（単体17名）のため、中核事業会社JBCC株式会社の口コミ3媒体とグループ人的資本データから推定しています。2025年4月にJBATを吸収合併済。',
    salaryByAge: {
      age25: 483,
      age30: 571,
      age35: 603,
      age40: 633,
      age45: 691,
      age50: 765,
      basisNote: '事業会社JBCCのOpenWork（96人）全年代実測準拠。LH40〜44歳710万・45〜49歳780万とも整合。',
    },
    corporateNote:
      '東証プライム9889（JBCC HD）の中核事業会社。2025年4月1日にJBアドバンスト・テクノロジー（JBAT）を吸収合併。初任給30.0万（月45h固定残業代含）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'JBCC公式（2026/3期連結売上760億・残業15.2h）', url: 'https://www.jbcc.co.jp/' },
      { label: 'JBCC HD第62期有報（参考：HD単体17名は1,239万）／OW（96人・621万）／OM（13件・743万）／LH（53人・603万）' },
    ],
    unconfirmedItems: [
      '事業会社JBCC単体の公式平均年収・公式平均年齢',
      '固定家賃補助・独身寮の有無',
    ],
  },

  'argo-graphics': {
    status: 'official',
    officialSourceLabel: '2026年3月期（第42期）有価証券報告書・単体',
    primarySalary: 806,
    minSalary: 806,
    maxSalary: 806,
    companyAvgAge: 42.3,
    companyAvgAgeNote: '42.3歳（2026年3月期有報・単体586名・勤続13.0年）',
    reviewEstSalary: 571,
    reviewAvgAge: 35.0,
    reviewSampleCount: 34,
    reviewSummary:
      'OpenWork 571万（35歳・27〜41人）／OpenMoney 未確認／ライトハウス 573万（38.0歳・33人）',
    estimationMethodShort: '有価証券報告書（第42期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年3月期（第42期）有価証券報告書の単体平均年間給与8,064千円（約806万円・42.3歳・勤続13.0年・586名）を採用。前期（2025/3期）767万円から+39万円伸長。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '東証プライム上場・2026年3月期有報の単体公式値806万円（前期767万）',
    credibilityDetail:
      '法定開示の単体公式平均年収です。CAD/PLMの高利益モデル（連結営業利益率約15%）で残業約10時間と優秀。口コミは回答数が少なく平均より低めに出ています。',
    salaryByAge: {
      age25: null,
      age30: 513,
      age35: null,
      age40: 636,
      age45: null,
      age50: null,
      basisNote: 'OW年齢別推定表は未確認。参考：ライトハウス30〜34歳513万（8人）・40〜44歳636万（7人）。',
    },
    corporateNote:
      '東証プライム7595。2025年5〜7月の自己株式TOBによりSCSKの持分法関連会社から外れ資本関係を解消。2024年ワイドソフトデザイン完全子会社化。',
    dataYear: '2026年3月期（第42期有報）',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'アルゴグラフィックス公式IR（第42期有報・8,064千円）', url: 'https://www.argo-graph.co.jp/' },
      { label: 'OW（571万）／LH（33人・573万）' },
    ],
    unconfirmedItems: [
      'OpenWork年齢別推定表・OpenMoney全体統計値',
      '2026年3月期単体売上高・社員寮の利用条件詳細',
    ],
  },

  inet: {
    status: 'official',
    officialSourceLabel: '2025年3月期（第54期・最終有報）単体公式値',
    primarySalary: 649,
    minSalary: 649,
    maxSalary: 649,
    companyAvgAge: 40.2,
    companyAvgAgeNote: '40.2歳（2025年3月期最終有報・単体953名・勤続16.4年）',
    reviewEstSalary: 475,
    reviewAvgAge: 31.0,
    reviewSampleCount: 92,
    reviewSummary:
      'OpenWork 475万（31歳・92人）／OpenMoney 未確認／ライトハウス 450万（31.9歳・79人）',
    estimationMethodShort: '最終有価証券報告書（2025年3月期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年2月26日付の上場廃止に伴い2026/3期有報は非提出。最終提出の2025年3月期（第54期）単体平均年間給与6,489,487円（約649万円・40.2歳・勤続16.4年・953名）を採用（2024/3期637万円）。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '2025年3月期最終有報649万円を採用（※2026/2オリックスTOBで上場廃止）',
    credibilityDetail:
      'オリックス子会社（OFI・01）のTOB成立により2026年2月26日付で上場廃止・完全子会社化。直近の法定開示である2025/3期有報（649万）をメイン表示しています。',
    salaryByAge: {
      age25: 401,
      age30: 472,
      age35: 495,
      age40: 520,
      age45: 581,
      age50: 696,
      basisNote: 'OpenWork（92人）全年代実測準拠。全社平均40.2歳で有報649万との差に留意。',
    },
    corporateNote:
      '2026年2月26日付で東証プライム上場廃止（旧9600）・オリックス完全子会社化。2026/3期連結売上423億円・単体1,041名（2026/4時点）。',
    dataYear: '2025年3月期（最終有報）',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'アイネット公式（2026/3期売上423億・2025年度残業14.1h）', url: 'https://www.inet.co.jp/' },
      { label: 'EDINET アイネット第54期最終有報（6,489,487円・40.2歳）／OW（92人・475万）／LH（79人・450万）' },
    ],
    unconfirmedItems: [
      '2026年3月期以降の公式平均年収（上場廃止で有報非提出）',
      'OpenMoney全体統計値・公式有給取得率（%）',
    ],
  },

  'focus-systems': {
    status: 'official',
    officialSourceLabel: '2026年3月期（第50期）有価証券報告書・単体',
    primarySalary: 627,
    minSalary: 627,
    maxSalary: 627,
    companyAvgAge: 36.4,
    companyAvgAgeNote: '36.4歳（2026年3月期有報・単体1,434名・勤続10.8年）',
    reviewEstSalary: 476,
    reviewAvgAge: 30.0,
    reviewSampleCount: 128,
    reviewSummary:
      'OpenWork 476〜477万（30歳・128人）／OpenMoney 503万（28.1歳・46人・中央値494万）／ライトハウス 446万（30.4歳・90人）',
    estimationMethodShort: '有価証券報告書（第50期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年3月期（第50期）有価証券報告書の単体平均年間給与6,272千円（約627万円・36.4歳・勤続10.8年・1,434名）を採用。前期（2025/3期）588万円から+39万円大幅上昇。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '東証プライム上場・2026年3月期有報の単体公式値627万円（前期588万）',
    credibilityDetail:
      '法定開示の単体公式平均年収です。賞与年間5.4ヶ月実績＋住宅手当一律2.2万円＋独身寮（月1.8万円実績）を含め、若手〜中堅の実質水準は安定しています。',
    salaryByAge: {
      age25: 402,
      age30: 467,
      age35: 521,
      age40: 562,
      age45: null,
      age50: null,
      basisNote: 'OpenWork（128人）25〜40歳実測準拠（45/50歳未確認）。',
    },
    corporateNote:
      '東証プライム4662（非連結）。2026/3期売上357億円（過去最高）。2026年4月に公共社会ソリューション事業本部・メディカルAI推進室を新設。',
    dataYear: '2026年3月期（第50期有報）',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'フォーカスシステムズ公式IR（第50期有報・6,272千円・賞与5.4ヶ月）', url: 'https://www.focus-s.com/' },
      { label: 'OW（128人・476万）／OM（46人・503万）／LH（90人・446万）' },
    ],
    unconfirmedItems: ['OpenWork 45/50歳値・ライトハウス45歳以上データ'],
  },

  core: {
    status: 'official',
    officialSourceLabel: '2026年3月期（第57期）有価証券報告書・単体',
    primarySalary: 701,
    minSalary: 701,
    maxSalary: 701,
    companyAvgAge: 40.6,
    companyAvgAgeNote: '40.6歳（2026年3月期有報・単体1,013名・勤続15.6年）',
    reviewEstSalary: 474,
    reviewAvgAge: 32.0,
    reviewSampleCount: 53,
    reviewSummary:
      'OpenWork 474万（32歳・53人）／OpenMoney 回答1人のみ未確認／ライトハウス 443万（33.0歳・80人）',
    estimationMethodShort: '有価証券報告書（第57期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年3月期（第57期）有価証券報告書の単体平均年間給与7,010千円（約701万円・40.6歳・勤続15.6年・1,013名）を採用。前期（2025/3期）671万円から+30万円上昇。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '東証プライム上場・2026年3月期有報の単体公式値701万円（前期671万）',
    credibilityDetail:
      '法定開示の単体公式平均年収です。口コミ（OW474万・LH443万）とは大きな開きがあるため、職種・役職・配属部門や近年の賃上げ差に留意してください。',
    salaryByAge: {
      age25: 356,
      age30: 444,
      age35: 510,
      age40: 569,
      age45: null,
      age50: null,
      basisNote: 'OpenWork（53人）25〜40歳実測準拠（45/50歳未確認）。',
    },
    corporateNote:
      '東証プライム2359。2026/3期連結売上265億円（過去最高）。2025年12月にソフト流通センターを子会社化。',
    dataYear: '2026年3月期（第57期有報）',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'コア公式IR（第57期有報・7,010千円）', url: 'https://www.core.co.jp/' },
      { label: 'OW（53人・474万）／LH（80人・443万）' },
    ],
    unconfirmedItems: ['OpenMoney全体統計値（回答1人のみ）・OpenWork 45/50歳値'],
  },

  ags: {
    status: 'official',
    officialSourceLabel: '2026年3月期（第31期）有価証券報告書・単体',
    primarySalary: 689,
    minSalary: 689,
    maxSalary: 689,
    companyAvgAge: 43.3,
    companyAvgAgeNote: '43.3歳（2026年3月期有報・単体846名・勤続19.4年）',
    reviewEstSalary: 503,
    reviewAvgAge: 31.0,
    reviewSampleCount: 44,
    reviewSummary:
      'OpenWork 503万（31歳・44人）／OpenMoney 636万（28.9歳・9件・中央値470万※AGSコンサルとは別）／ライトハウス 481万（34.7歳・39人）',
    estimationMethodShort: '有価証券報告書（第31期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年3月期有価証券報告書の単体平均年間給与6,887千円（約689万円・43.3歳・勤続19.4年・846名）を採用。前期（2025/3期）661万円から+28万円上昇。別法人「AGSコンサルティング」との混同を完全排除。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '東証スタンダード上場・2026年3月期有報の単体公式値689万円（前期661万）',
    credibilityDetail:
      '法定開示の単体公式平均年収です。平均勤続19.4年・有給84〜85%・残業18hと極めて安定した埼玉・東京中心のSIerです。',
    salaryByAge: {
      age25: 418,
      age30: 459,
      age35: 529,
      age40: 642,
      age45: null,
      age50: null,
      basisNote: 'OpenWork（44人）25〜40歳実測準拠（45/50歳未確認）。',
    },
    corporateNote:
      '東証スタンダード3648（連結売上286億円）。2025年4月1日に子会社ASAを吸収合併。2027年4月1日に子会社ABCを吸収合併予定。',
    dataYear: '2026年3月期有報',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'AGS公式IR（2026/3期有報・6,887千円）', url: 'https://www.ags.co.jp/' },
      { label: 'OW（44人・503万）／OM（9件・636万）／LH（39人・481万）' },
    ],
    unconfirmedItems: ['OpenWork 45/50歳値・ライトハウス40歳以上データ・独身寮詳細条件'],
  },

  'saison-tech': {
    status: 'official',
    officialSourceLabel: '2026年3月期（第57期）有価証券報告書・単体',
    primarySalary: 764,
    minSalary: 764,
    maxSalary: 764,
    companyAvgAge: 43.0,
    companyAvgAgeNote: '43.0歳（2026年3月期有報・単体696名・勤続13.8年）',
    reviewEstSalary: 628,
    reviewAvgAge: 37.0,
    reviewSampleCount: 98,
    reviewSummary:
      'OpenWork 627〜629万（37歳・98人）／OpenMoney 725万（31.3歳・21件・中央値660万）／ライトハウス 601万（38.3歳・82人）',
    estimationMethodShort: '有価証券報告書（第57期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年3月期（第57期）有価証券報告書の単体平均年間給与7,638千円（約764万円・43.0歳・勤続13.8年・696名）を採用。前期744万円から+20万円上昇。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '東証スタンダード上場・2026年3月期有報の単体公式値764万円（前期744万）',
    credibilityDetail:
      '法定開示の単体公式平均年収です。2024年4月1日に「セゾン情報システムズ」から現社名へ変更。世界シェア級データ連携製品「HULFT」が強み。',
    salaryByAge: {
      age25: 456,
      age30: 529,
      age35: 574,
      age40: 645,
      age45: 746,
      age50: 786,
      basisNote: 'OpenWork（98人）全年代実測準拠。LH45〜49歳743万とも完全整合。',
    },
    corporateNote:
      '東証スタンダード9640（2024年4月1日「セゾン情報システムズ」から商号変更）。クレディセゾン約46.8%保有・メルコグループ資本提携継続。',
    dataYear: '2026年3月期（第57期有報）',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'セゾンテクノロジー公式IR（第57期有報・7,638千円）', url: 'https://www.saison-technology.com/' },
      { label: 'OW（98人・628万）／OM（21件・725万）／LH（82人・601万）' },
    ],
    unconfirmedItems: [
      '2026年3月期単体売上高・初任給（生涯設計給付金込33.1万 vs 別記載29.3万）の公式内訳',
      '独身寮/社宅の現行詳細条件',
    ],
  },

  totec: {
    status: 'estimated',
    primarySalary: 480,
    minSalary: 440,
    maxSalary: 520,
    companyAvgAge: 35.0,
    companyAvgAgeNote: '約35.0歳（キャリタス等・勤続約9.0年［グループ34.6歳］）',
    reviewEstSalary: 435,
    reviewAvgAge: 30.0,
    reviewSampleCount: 188,
    reviewSummary:
      'OpenWork 435万（30歳・188人）／OpenMoney 461万（31.0歳・25件・中央値450万）／ライトハウス 419万（31.3歳・191人）',
    estimationMethodShort: '平均年齢35歳×3媒体計404件整合＋賞与4ヶ月',
    estimationMethodDetail:
      '全社平均年齢35.0歳に対しOW35歳実測473万（188人）、LH35〜39歳444万（15人）、OM31歳461万。3媒体404件の収束と賞与約4ヶ月実績を踏まえ、440〜520万円（代表値480万円）と推定。',
    credibilityRank: '中',
    credibilitySummary: '3媒体計404件と厚い実測が400万円台後半で綺麗に整合',
    credibilityDetail:
      '名古屋・東京2本社の独立系大型SI＆エンジニアリング企業（単体3,186名・非上場・公式年収非公開）。残業少なめ（16.7h）で受け皿は広い一方、年収帯は穏健です。',
    salaryByAge: {
      age25: 382,
      age30: 440,
      age35: 473,
      age40: 507,
      age45: 546,
      age50: null,
      basisNote: 'OpenWork（188人）25〜45歳実測準拠（50歳未確認）。',
    },
    corporateNote:
      '非上場独立系（2026/3期単体売上387億・連結438億・単体3,186名）。2026年4月にブール・ジャパンを吸収合併。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'トーテックアメニティ公式（2026/3期売上・2027卒初任給26.5万）', url: 'https://www.totec.jp/' },
      { label: 'マイナビ・あさがく（残業16.7h・採用238名）／OW（188人・435万）／OM（25件・461万）／LH（191人・419万）' },
    ],
    unconfirmedItems: [
      '単体公式平均年収・公式有給取得率（%）',
      'OpenWork 50歳値・ライトハウス50歳以上データ',
    ],
  },

  'hitachi-isc': {
    status: 'estimated',
    primarySalary: 715,
    minSalary: 660,
    maxSalary: 770,
    companyAvgAge: 46.0,
    companyAvgAgeNote: '46.0歳（2026年4月公式・勤続23.2年・従業員3,524名）',
    reviewEstSalary: 626,
    reviewAvgAge: 33.0,
    reviewSampleCount: 102,
    reviewSummary:
      'OpenWork 626万（33歳・102人）／OpenMoney 627万（31.2歳・27件・中央値640万）／ライトハウス 587万（36.3歳）',
    estimationMethodShort: '公式46歳×LH/OW40代水準＋日立ベア上振れ加味',
    estimationMethodDetail:
      '公式平均年齢46.0歳に対しLH40〜44歳641万・50〜54歳710万（線形補間46歳付近660〜685万）、OW40歳664万（45歳以降非公開）。役職定年・管理職頭打ち構造を踏まえつつ、日立グループ賃上げ・2026初任給28.7万/院31.2万を反映し660〜770万円（代表値715万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary: 'OW45歳以上非公開・LH50〜54歳が5人と極少のため参考幅',
    credibilityDetail:
      '日立製作所100%子会社（非上場・売上828億・営業利益108億・公式年収非公開）。制御（OT）×ITの専門性が高く家賃約70%補助も手厚い一方、45歳以降の統計不足により参考幅としています。',
    salaryByAge: {
      age25: 473,
      age30: 573,
      age35: 616,
      age40: 664,
      age45: null,
      age50: null,
      basisNote: 'OpenWork（102人）25〜40歳実測準拠（45/50歳未確認）。参考LH40〜44歳641万・50〜54歳710万（5人）。',
    },
    corporateNote:
      '日立製作所100%子会社。2024年4月1日にACS（入退室管理）事業を日立ビルシステムへ分割承継（本体存続・日立アーバンイノベーション統合対象外）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: '日立産業制御ソリューションズ公式（2026/4平均46歳・初任給28.7万/31.2万・有給80.6%）', url: 'https://www.hitachi-ics.co.jp/' },
      { label: 'OW（102人・626万）／OM（27件・627万）／LH（587万）' },
    ],
    unconfirmedItems: [
      '単体公式平均年収・家賃70%補助の地区別上限詳細',
      'OpenWork 45/50歳値・ライトハウス全体人数および45〜49歳',
    ],
  },

  'nec-fielding': {
    status: 'estimated',
    primarySalary: 745,
    minSalary: 690,
    maxSalary: 800,
    companyAvgAge: 48.3,
    companyAvgAgeNote: '48.3歳（3月末データ・勤続25.9年・連結4,957名［2026/3末］）',
    reviewEstSalary: 612,
    reviewAvgAge: 33.0,
    reviewSampleCount: 214,
    reviewSummary:
      'OpenWork 612万（33歳・214人）／OpenMoney 638万（31.3歳・60件・中央値600万）／ライトハウス 562万（35.7歳・117人）',
    estimationMethodShort: '2014最終有報691万アンカー×OW/LH高年層整合',
    estimationMethodDetail:
      '上場最終期（2014/3期有報）の公式実績691万円（43.3歳）をアンカーに、年齢+5歳（48.3歳）・12年分賃上げ・OW高年層（45歳806万/50歳809万：上振れ気味）とLH（45〜49歳647万/55〜59歳743万：保守的）を折衷し、690〜800万円（代表値745万円）と推定。',
    credibilityRank: '中',
    credibilitySummary: '旧上場最終有報691万(43.3歳)アンカー＋3媒体391件の厚いデータで整合',
    credibilityDetail:
      '2014年にNECがTOB完全子会社化（上場廃止）。2026年4月1日付で中間持株会社NESICホールディングス傘下へ移行しました。',
    salaryByAge: {
      age25: 459,
      age30: 549,
      age35: 661,
      age40: 757,
      age45: 806,
      age50: 809,
      basisNote: 'OpenWork（214人）全年代実測準拠。2014/3最終有報は691万（43.3歳・5,293名）。',
    },
    corporateNote:
      '2026年4月1日付で親会社がNEC直接から中間持株会社NESICホールディングスへ移行（連結売上1,999億円・全国326拠点）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'NECフィールディング公式（2026初任給27.24万/院30.0万・残業14.1〜14.5h）', url: 'https://www.fielding.co.jp/' },
      { label: '旧2014/3期最終有報（691万・43.3歳）／OW（214人・612万）／OM（60件・638万）／LH（117人・562万）' },
    ],
    unconfirmedItems: [
      '現行の公式平均年収・2026/3末単体従業員数および売上高',
      '借上げ社宅（約75%負担）の上限・年数条件',
    ],
  },

  fnet: {
    status: 'estimated',
    primarySalary: 805,
    minSalary: 720,
    maxSalary: 890,
    companyAvgAge: null,
    companyAvgAgeNote: '未確認（非上場のため非公開／勤続年数は過去開示で約22.5年）',
    reviewEstSalary: 719,
    reviewAvgAge: 34.0,
    reviewSampleCount: 54,
    reviewSummary:
      'OpenWork 719万（34歳・54人）／OpenMoney 702万（29.0歳・25件・中央値700万）／ライトハウス 659万（36.2歳・24人）',
    estimationMethodShort: '3媒体平均659〜719万＋ジョブ型・長期勤続補正',
    estimationMethodDetail:
      '公式平均年齢非公開だが長期勤続（約22.5年）を踏まえると全社平均は40代前後の可能性が高い。OW40歳1,003万（やや上振れ）とLH659万・OM702万、富士通準拠ジョブ型初任給29.4万をバランスさせ720〜890万円（代表値805万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary: '公式平均年齢非公開・2025/7通信キャリア事業の1FINITY移行直後で参考幅',
    credibilityDetail:
      '富士通100%子会社のネットワークSI中核（単独1,348名・売上618億円・公式年収非公開）。2025年7月に通信キャリア事業等が新設「1FINITY」へ移行しており、今後の人員構成・平均給与変化に留意が必要です。',
    salaryByAge: {
      age25: 492,
      age30: 629,
      age35: 852,
      age40: 1003,
      age45: 973,
      age50: 851,
      basisNote: 'OpenWork（54人）全年代実測準拠。40歳1,003万前後は少標本による上振れリスクに留意。',
    },
    corporateNote:
      '富士通100%子会社（2026/3末単独1,348名）。2025年7月1日に通信キャリア向け事業等が富士通新設「1FINITY株式会社」へ統合・承継。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: '富士通ネットワークソリューションズ公式（2025年度売上618億・ジョブ型29.4万）', url: 'https://www.fujitsu.com/jp/group/fnets/' },
      { label: 'OW（54人・719万）／OM（25件・702万）／LH（24人・659万）' },
    ],
    unconfirmedItems: [
      '公式平均年収・公式全社平均年齢・新卒確定採用人数',
      '1FINITY移行後の従業員移籍・売上内訳',
    ],
  },

  'sony-gs': {
    status: 'estimated',
    primarySalary: 800,
    minSalary: 700,
    maxSalary: 900,
    companyAvgAge: 41.7,
    companyAvgAgeNote: '41.7歳（2025年4月1日・マイナビ公式・勤続15.7〜16.5年）',
    reviewEstSalary: 652,
    reviewAvgAge: 33.0,
    reviewSampleCount: 48,
    reviewSummary:
      'OpenWork 652万（33歳・48人）／OpenMoney 887万（33.0歳・24件・中央値900万）／ライトハウス 676万（36.5歳・29人）',
    estimationMethodShort: '旧蓄積OW/LHと2025〜26処遇改定・OM887万の折衷',
    estimationMethodDetail:
      '旧蓄積データのOW（40歳691万・45歳758万）・LH（676万）に対し、2025〜2026年の大幅処遇改定（大卒33.3万・院卒36.3万）を反映したOMは887万（中央値900万・24件）と+235万円の乖離あり。公式平均41.7歳と改定後水準を加味し700〜900万円（代表値800万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary: '旧口コミ(652〜676万)と最新処遇改定・OM(887万)に200万超の乖離があるため広幅',
    credibilityDetail:
      'ソニーグループ100%子会社（691名・売上435億・非上場・公式年収非公開）。直近の初任給大幅引上げにより、過去蓄積口コミより実態は上振れしている可能性が高いです。',
    salaryByAge: {
      age25: 519,
      age30: 589,
      age35: 642,
      age40: 691,
      age45: 758,
      age50: null,
      basisNote: 'OpenWork（48人）25〜45歳実測準拠（旧水準含む）。直近OMは平均887万（24件）・初任給大卒33.3万/院卒36.3万。',
    },
    corporateNote: 'ソニーグループ100%子会社（2026/4時点691名・2025年度売上435億円）。2025〜2026年に初任給大幅引上げ。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'ソニーグローバルソリューションズ公式（2026初任給33.3万/院36.3万）', url: 'https://www.sonyglobalsolutions.jp/' },
      { label: 'マイナビ（41.7歳・勤続15.7〜16.5年）／OW（48人・652万）／OM（24件・887万）／LH（29人・676万）' },
    ],
    unconfirmedItems: [
      '単体公式平均年収・公式有給取得率（%）',
      'OpenWork 50歳値・ライトハウス年代別レンジ',
    ],
  },

  'resona-digital-i': {
    status: 'estimated',
    primarySalary: 610,
    minSalary: 540,
    maxSalary: 680,
    companyAvgAge: 36.8,
    companyAvgAgeNote: '36.8歳（マイナビ2025年度表記・勤続約11年 ※別時点38.1歳記載あり）',
    reviewEstSalary: 633,
    reviewAvgAge: 36.0,
    reviewSampleCount: 19,
    reviewSummary:
      'OpenWork 633万（36歳・19人）／OpenMoney 512万（30.4歳・10件・中央値515万）／ライトハウス 535万（31.7歳・22人）',
    estimationMethodShort: '3媒体計51件折衷（平均年齢36.8歳近似）',
    estimationMethodDetail:
      '平均年齢36.8歳とほぼ同じOW（36歳633万・19人）に対し、OM（30.4歳512万・10件）・LH（31.7歳535万・22人）は控えめ。少標本かつ媒体差121万円のため540〜680万円（代表値610万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary: '3媒体計51人と少標本・OW年齢別表非公開のため参考幅',
    credibilityDetail:
      '日本IBM 51%・りそなHD 49%の合弁IT企業（旧ディアンドアイ情報システム）。売上高・公式平均年収は非公開です。',
    salaryByAge: {
      age25: null,
      age30: null,
      age35: null,
      age40: null,
      age45: null,
      age50: null,
      basisNote: '少標本のためOW/LHとも年齢別統計表は非公開・未確認（個別例：35歳750万・39歳890万）。',
    },
    corporateNote: '日本IBM 51%・りそなHD 49%合弁（2021年1月に現社名へ変更）。大阪本社・東京深川の2拠点。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: '日本IBM公式（りそなデジタル・アイ企業ページ）', url: 'https://www.ibm.com/jp-ja/about/subsidiaries/resona-digital-i' },
      { label: 'マイナビ（36.8歳・勤続11年・残業22.6h）／OW（19人・633万）／OM（10件・512万）／LH（22人・535万）' },
    ],
    unconfirmedItems: [
      '売上高・単体公式平均年収・公式有給取得率（%）',
      'OW/LHの年齢別統計表・38.1歳表記との基準日差異',
    ],
  },

  'nyk-bs': {
    status: 'estimated',
    primarySalary: 895,
    minSalary: 780,
    maxSalary: 1020,
    companyAvgAge: null,
    companyAvgAgeNote: '未確認（公式非公開／勤続11年［2025年度・マイナビ］）',
    reviewEstSalary: 917,
    reviewAvgAge: 31.0,
    reviewSampleCount: 6,
    reviewSummary:
      'OpenMoney 917万（31.0歳・6件・中央値950万・範囲602〜1,150万）／OW・LH統計表は少標本で非公開',
    estimationMethodShort: 'OM6件＋海運系年4回賞与・doda求人710〜1,080万（合併注記）',
    estimationMethodDetail:
      'OM集計（917万・n=6・中央値950万）およびdoda想定（710〜1,080万）・大卒28.7万＋年4回賞与（平常時約6ヶ月）を基準に、海運好況バイアスと2027年4月のYJK Solutions（約140名）吸収合併による希薄化リスクを考慮して780〜1,020万円（代表値895万円）と保守的に推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary: 'OM6件のみ・平均年齢非公開・2027/4 YJK合併による大幅変動リスクあり',
    credibilityDetail:
      '日本郵船100%子会社（旧NYKシステム総研、単体プロパー183名）。極めて高待遇な隠れ優良ですが、統計サンプル極小かつ2027年4月合併直前のため広い参考幅としています。',
    salaryByAge: {
      age25: null,
      age30: null,
      age35: null,
      age40: null,
      age45: null,
      age50: null,
      basisNote: '少標本のためOW/LH年齢別統計表なし（参考：OW個別口コミ目安25歳600万・30歳800万・40歳1,000〜1,100万）。',
    },
    corporateNote:
      '旧NYKシステム総研（2009年4月現社名変更・日本郵船100%）。2026年12月24日合併契約締結、2027年4月1日付でYJK Solutions（約140名）と統合し横浜へ本社移転予定。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'NYK Business Systems公式（2026/3期売上194億・2027/4統合予定）', url: 'https://www.nykbs.co.jp/' },
      { label: 'マイナビ（183名・残業12h・初任給28.7万）／OM（6件・917万・中央値950万）' },
    ],
    unconfirmedItems: [
      '単体公式平均年収・公式平均年齢・公式有給取得率（%）',
      'OpenWork・ライトハウス統計表・2027年4月統合後の給与水準',
    ],
  },

  'chuden-cti': {
    status: 'estimated',
    primarySalary: 680,
    minSalary: 620,
    maxSalary: 740,
    companyAvgAge: 40.5,
    companyAvgAgeNote: '40.5歳（マイナビ40.4〜40.6歳・勤続16.8年・2026/6時点1,370名）',
    reviewEstSalary: 598,
    reviewAvgAge: 35.0,
    reviewSampleCount: 37,
    reviewSummary:
      'OpenWork 598万（35歳・37人）／OpenMoney 530万（29.5歳・13件・中央値500万）／ライトハウス 516万（33.6歳・24人）',
    estimationMethodShort: '公式平均40.5歳×OW40歳675万・45歳757万整合',
    estimationMethodDetail:
      '平均年齢40.5歳に対するOW補間は683万円（40歳675万・45歳757万）。少標本・LH/OM低め水準と2026年初任給（大卒26.3万・院卒28.4万）を踏まえ、620〜740万円（代表値680万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary: '3媒体計74人の少標本のため参考幅（OW40歳675万と整合）',
    credibilityDetail:
      '中部電力100%子会社（1,370名・売上763億円・非上場・公式年収非公開）。独身寮・男性育休100%・長期勤続（16.8年）の安定インフラ系です。',
    salaryByAge: {
      age25: null,
      age30: 534,
      age35: 592,
      age40: 675,
      age45: 757,
      age50: null,
      basisNote: 'OpenWork（37人）30〜45歳実測準拠（25/50歳未確認）。',
    },
    corporateNote: '中部電力100%子会社（2025年度売上763億円・2026年6月1,370名）。東海（名古屋）中心。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: '中電シーティーアイ公式（売上763億・2026初任給26.3万/28.4万）', url: 'https://www.cti.co.jp/' },
      { label: 'マイナビ（40.4〜40.6歳・残業22.3h）／OW（37人・598万）／OM（13件・530万）／LH（24人・516万）' },
    ],
    unconfirmedItems: [
      '単体公式平均年収・公式有給取得率（%）および日数定義差（15.1日 vs 21.1日）',
      'OpenWork 25/50歳値・ライトハウス年代別レンジ',
    ],
  },

  'fujifilm-ss': {
    status: 'estimated',
    primarySalary: 665,
    minSalary: 610,
    maxSalary: 720,
    companyAvgAge: 40.0,
    companyAvgAgeNote: '約40.0歳（公式・doda等・勤続約11年・単体1,791名［2026/3末］）',
    reviewEstSalary: 630,
    reviewAvgAge: 34.0,
    reviewSampleCount: 90,
    reviewSummary:
      'OpenWork 630万（34歳・90人）／OpenMoney 593万（31.1歳・11件・中央値600万）／ライトハウス 616万（40歳・46人）',
    estimationMethodShort: '3媒体計147件収束＋2027初任給30.7万/院33.5万加味',
    estimationMethodDetail:
      '平均40.0歳に対しOW40歳626万（90人）・LH40歳616万（IT系677万 vs 事務系525万）・OM593万と綺麗に収束。さらに2027年卒向け初任給の大幅引上げ（大卒30.74万・院卒33.53万）を加味し、610〜720万円（代表値665万円）と推定。',
    credibilityRank: '中',
    credibilitySummary: '3媒体計147件が600万円台前半に収束＋初任給大幅引上げを反映',
    credibilityDetail:
      '富士フイルムBI 100%子会社（1,791名・非上場・公式年収非公開）。自治体DX・有給90%超・残業17hの優良企業。IT部門（LH677万）とBPO事務部門（525万）で差がある点に留意してください。',
    salaryByAge: {
      age25: 516,
      age30: 581,
      age35: 633,
      age40: 626,
      age45: 593,
      age50: null,
      basisNote: 'OpenWork（90人）25〜45歳実測準拠（50歳未確認）。',
    },
    corporateNote:
      '富士フイルムビジネスイノベーション100%子会社（2021年4月現社名変更・2026年8月集中印刷/DOS事業を吸収分割承継）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: '富士フイルムシステムサービス公式（2026/3末1,791名・2027卒初任給30.7万/33.5万）', url: 'https://www.fujifilm.com/fbss/' },
      { label: 'マイナビ（残業17h・有給90%超）／OW（90人・630万）／OM（11件・593万）／LH（46人・616万）' },
    ],
    unconfirmedItems: [
      '単体公式平均年収・2026/3期単体売上高・公式賞与確定月数',
      'OpenWork 50歳値・ライトハウス30歳以上の年代別数値',
    ],
  },

  'nttdata-luweave': {
    status: 'estimated',
    primarySalary: 725,
    minSalary: 660,
    maxSalary: 785,
    companyAvgAge: 41.4,
    companyAvgAgeNote: '41.4歳（doda掲載データ・別求人41.9歳・勤続11.9年・877名［2026/4］）',
    reviewEstSalary: 630,
    reviewAvgAge: 33.0,
    reviewSampleCount: 105,
    reviewSummary:
      'OpenWork 619〜630万（33歳・105〜106人）／OpenMoney 650万（31.4歳・36件・中央値656万）／ライトハウス 632万（35歳・43人）',
    estimationMethodShort: '平均41.4歳×OW40歳722万・45歳733万整合',
    estimationMethodDetail:
      '平均年齢41.4歳に対するOW線形補間は725万円（40歳722万・45歳733万）。3媒体平均も619〜650万円に揃い、2026大卒初任給28.0万・doda中途レンジ（695〜1,000万）とも整合するため660〜785万円（代表値725万円）と推定。',
    credibilityRank: '中',
    credibilitySummary: '3媒体計184件超が綺麗に収束しOW41.4歳補間725万と一致',
    credibilityDetail:
      'NTTデータ100%子会社（旧NTTデータ・ジェトロニクス、2021年10月商号変更・2023年7月NTTデータ・フィナンシャル・ソリューションズ吸収統合）。寮・住宅手当原則なしに注意。',
    salaryByAge: {
      age25: 481,
      age30: 600,
      age35: 691,
      age40: 722,
      age45: 733,
      age50: null,
      basisNote: 'OpenWork（105人）25〜45歳実測準拠（50歳未確認）。',
    },
    corporateNote:
      'NTTデータ100%子会社（2026/3期売上323億円・877名）。旧NTTデータ・ジェトロニクス（2021/10商号変更・2023/7金融子会社統合）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'NTTデータルウィーブ公式（2026/4 877名・初任給28.0万/30.3万）', url: 'https://www.nttdata-luweave.com/' },
      { label: 'マイナビ（2026/3期売上323億）・doda（41.4歳）／OW（105人・619〜630万）／OM（36件・650万）／LH（43人・632万）' },
    ],
    unconfirmedItems: [
      '単体公式平均年収・有給取得率（%）実績',
      'OpenWork 50歳値・OW619万 vs 630万の最新単一値確定',
    ],
  },

  'nttdata-newson': {
    status: 'estimated',
    primarySalary: 535,
    minSalary: 480,
    maxSalary: 590,
    companyAvgAge: 39.1,
    companyAvgAgeNote: '39.1歳（マイナビ・doda 39.5歳・勤続11.5年・617名［2026/11］）',
    reviewEstSalary: 516,
    reviewAvgAge: 36.0,
    reviewSampleCount: 30,
    reviewSummary:
      'OpenWork 516万（36歳・30人）／OpenMoney 495〜502万（28歳・8人・中央値490〜500万）／ライトハウス 426万（33.1歳・33人）',
    estimationMethodShort: '平均39.1歳×OW40歳536万・3媒体折衷',
    estimationMethodDetail:
      '平均年齢39.1歳に対するOW補間は約530万円（35歳500万・40歳536万）。LH426万の下振れと少標本（OW30人・OM8人）を踏まえ480〜590万円（代表値535万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary: '3媒体計71人の少標本かつLH下振れ（426万）のため参考幅',
    credibilityDetail:
      'NTTデータ先端技術の子会社（＝NTTデータの孫会社）。残業13.6hと働きやすい一方、直接子会社より給与レンジは抑えめです。',
    salaryByAge: {
      age25: 394,
      age30: 445,
      age35: 500,
      age40: 536,
      age45: 554,
      age50: null,
      basisNote: 'OpenWork（30人）25〜45歳実測準拠（50歳未確認）。',
    },
    corporateNote: 'NTTデータ先端技術の子会社（NTTデータ孫会社・2026/11現在617名・2025/3期売上114億）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'NTTデータ・ニューソン公式（2026/11現在617名）', url: 'https://www.newson.co.jp/' },
      { label: 'マイナビ（39.1歳・残業13.6h・初任給27.55万）／OW（30人・516万）／OM（8人・498万）／LH（33人・426万）' },
    ],
    unconfirmedItems: [
      'NTTデータ先端技術の正確な出資比率・単体公式平均年収・公式有給取得率（%）',
      'OpenWork 50歳値・ライトハウス年代別レンジ',
    ],
  },

  'cognizant-japan': {
    status: 'estimated',
    primarySalary: 725,
    minSalary: 630,
    maxSalary: 820,
    companyAvgAge: null,
    companyAvgAgeNote: '未確認（外資非上場のため非公開／勤続3.3〜4.4年）',
    reviewEstSalary: 721,
    reviewAvgAge: 39.0,
    reviewSampleCount: 52,
    reviewSummary:
      'OpenWork 721万（39歳・52人）／OpenMoney 653万（31.4歳・28人・中央値545万）／ライトハウス 641万（36.3歳・30人）',
    estimationMethodShort: '3媒体計110人収束＋外資職種格差（400万超差）考慮',
    estimationMethodDetail:
      '3媒体平均641〜721万円。ただしOW職種別でコンサル915万 vs SE673万 vs アナリスト505万と400万円超の格差、OM分布180〜1,850万・平均年齢非公開のため上限を広げ630〜820万円（代表値725万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary: '公式平均年齢非公開・職種差（コンサル915万 vs アナリスト505万）が極めて大きい',
    credibilityDetail:
      '米Cognizant日本法人（約1,000名・非上場・単体売上/年収非公開）。残業月4.5〜5.0h（マイナビ実績）と非常に良好ですが、外資特有の職種・グレード差に注意が必要です。',
    salaryByAge: {
      age25: 451,
      age30: 588,
      age35: 681,
      age40: 737,
      age45: 778,
      age50: 827,
      basisNote: 'OpenWork（52人）全年代実測準拠。職種別はコンサル915万・SE673万・アナリスト505万。',
    },
    corporateNote: '米Cognizant（NASDAQ: CTSH）日本法人（2025年11月渡辺宣彦社長就任・約1,000名・残業4.5〜5.0h）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: 'コグニザントジャパン公式', url: 'https://www.cognizant.com/jp/ja' },
      { label: 'マイナビ（勤続3.3〜4.4年・年俸420/450万・残業4.5〜5h）／OW（52人・721万）／OM（28人・653万）／LH（30人・641万）' },
    ],
    unconfirmedItems: [
      '日本法人単体売上高・公式平均年収・公式平均年齢・有給取得率（%）',
      'ライトハウス年代別レンジ',
    ],
  },

  cardnet: {
    status: 'estimated',
    primarySalary: 695,
    minSalary: 630,
    maxSalary: 760,
    companyAvgAge: 34.7,
    companyAvgAgeNote: '約34.7歳（career-tetsujin/doda 34.3〜35.0歳・勤続約6年・417名［出向含］）',
    reviewEstSalary: 678,
    reviewAvgAge: 34.0,
    reviewSampleCount: 46,
    reviewSummary:
      'OpenWork 678万（34歳・46人）／OpenMoney 719万（32.4歳・13人・中央値680万）／ライトハウス 607万（34歳・12人）',
    estimationMethodShort: '平均34.7歳×3媒体607〜719万収束（OW35歳677万）',
    estimationMethodDetail:
      '平均年齢34.7歳とOW（34歳678万・35歳677万）・LH（34歳607万）・OM（32.4歳719万/中央値680万）の回答年齢が極めて近接。少標本（計71人）のブレを含め630〜760万円（代表値695万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary: '回答年齢は実態に近接するが、3媒体計71人の少標本・出向社員混在のため参考幅',
    credibilityDetail:
      'JCB連結子会社（NTTデータ・大手カード各社も出資・個別出資比率非公開）。417名に出向社員を含む点および2027年卒新卒採用再開（6名）に留意してください。',
    salaryByAge: {
      age25: null,
      age30: 634,
      age35: 677,
      age40: null,
      age45: null,
      age50: null,
      basisNote: 'OpenWork（46人）30・35歳実測準拠（他年代未確認）。',
    },
    corporateNote:
      'JCB親会社・NTTデータ/主要カード各社出資（個別比率非公開・2025年度売上612億・417名出向含）。2027年卒新卒6名採用再開。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-25',
    sources: [
      { label: '日本カードネットワーク公式（2026/3末417名）', url: 'https://www.cardnet.co.jp/' },
      { label: 'マイナビ（売上612億・残業27h・27卒6名）／OW（46人・678万）／OM（13人・719万）／LH（12人・607万）' },
    ],
    unconfirmedItems: [
      '個別株主出資比率・公式平均年収・院卒初任給別額・有給取得率（%）',
      'OpenWork 25/40/45/50歳値・ライトハウス年代別レンジ',
    ],
  },

  // =========================================================================
  // Batch 4（61〜80社）：2026-12-26 調査・独立再検証完了
  // =========================================================================

  'ibm-japan': {
    status: 'estimated',
    primarySalary: 975,
    minSalary: 900,
    maxSalary: 1050,
    companyAvgAge: null,
    companyAvgAgeNote: '未確認（外資非上場のため公式非公開・外部推計約40歳前後・勤続11.3年）',
    reviewEstSalary: 911,
    reviewAvgAge: 36.0,
    reviewSampleCount: 1749,
    reviewSummary:
      'OpenWork 911万（36歳・1,749人）／OpenMoney 937万（31.9歳・1,101件・中央値860万）／ライトハウス 941万（42.0歳・458人）',
    estimationMethodShort: '3媒体計3,308件収束＋OW40歳993万・2025改定考慮',
    estimationMethodDetail:
      '3媒体計3,308件の素の平均は911〜941万円に極めて綺麗に収束。ただし平均年齢非公開・OW40歳推定993万・2025年報酬改定報道・上位バンドの過少申告傾向を踏まえ、旧過大推定（1,140〜1,280万）を是正し900〜1,050万円（代表値975万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '3媒体3,308件と極めて豊富だが、公式平均年齢非公開・職種差（営業1,057万 vs SE838万）により参考幅',
    credibilityDetail:
      'IBM Japan Holdings合同会社100%子会社（非上場・公式年収/平均年齢非公開、IJDSやキンドリルとは別法人）です。Band制・外資報酬のため職種・グレード間の幅が大きい点に留意してください。',
    salaryByAge: {
      age25: 598,
      age30: 724,
      age35: 856,
      age40: 993,
      age45: 1128,
      age50: 1245,
      basisNote: 'OpenWork（1,749人）全年代実測準拠。OM中央値860万（SE平均838万 vs 営業1,057万）。',
    },
    corporateNote:
      '非上場・外資日本法人（2026年4月1日付でRBITS/RBSSをグループ会社IJDSへ統合）。新卒基準年俸：IT/コンサル490.2万・データ/研究600.7万。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-26',
    sources: [
      { label: '日本IBM公式', url: 'https://www.ibm.com/jp-ja' },
      { label: 'OW（1,749人・911万）／OM（1,101件・937万・中央値860万）／LH（458人・941万）' },
    ],
    unconfirmedItems: [
      '公式平均年収・公式全社平均年齢・単体従業員数（非公開）',
      '2026/2027年卒一次募集要項の確定基準年俸',
    ],
  },

  accenture: {
    status: 'estimated',
    primarySalary: 920,
    minSalary: 850,
    maxSalary: 990,
    companyAvgAge: null,
    companyAvgAgeNote: '未確認（外資非上場のため公式非公開・外部推計約29〜33歳・約31,000名）',
    reviewEstSalary: 877,
    reviewAvgAge: 32.0,
    reviewSampleCount: 4163,
    reviewSummary:
      'OpenWork 877万（32歳・4,163人）／OpenMoney 934万（30.9歳・4,738件・中央値800万）／ライトハウス 838万（33.4歳・987人）',
    estimationMethodShort: '3媒体計9,888件収束＋中央値800万・職種差考慮',
    estimationMethodDetail:
      '3媒体計9,888件という国内最大級の口コミ母数が838〜934万円に収束（OM中央値800万）。急拡大（約31,000名）による若手比率増加と職種差（戦略1,450万+ vs エンジニア660〜740万）を踏まえ、850〜990万円（代表値920万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '国内最大級の口コミ9,888件だが、公式平均年齢非公開・職種格差が非常に大きいため参考幅',
    credibilityDetail:
      'アイルランドAccenture plc（NYSE: ACN）の日本法人（非上場・約31,000名［2026/9時点］）。平均値は高い一方、OM中央値は800万円であり、戦略・コンサル vs エンジニア/運用で大きな差があります。',
    salaryByAge: {
      age25: 581,
      age30: 754,
      age35: 938,
      age40: 1098,
      age45: 1211,
      age50: 1294,
      basisNote: 'OpenWork（4,163人）全年代実測準拠。OM中央値800万・職種格差（戦略 vs SE）に留意。',
    },
    corporateNote:
      '非上場日本法人（2026年9月約31,000名）。2025年にゆめみ・オープンストリームHD等、2026年2月にBCJを吸収合併。新卒標準年収663万／戦略・AI754万。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'アクセンチュア公式', url: 'https://www.accenture.com/jp-ja' },
      { label: 'OW（4,163人・877万）／OM（4,738件・934万・中央値800万）／LH（987人・838万）' },
    ],
    unconfirmedItems: [
      '公式平均年収・公式全社平均年齢・平均勤続年数（非公開）',
      'ライトハウス50歳以上データ',
    ],
  },

  'nssol-group': {
    status: 'estimated',
    primarySalary: 770,
    minSalary: 710,
    maxSalary: 830,
    companyAvgAge: null,
    companyAvgAgeNote: 'グループ合算未確認（参考：NSSOL単体は2026/3期有報39.8歳・4,102名）',
    reviewEstSalary: 729,
    reviewAvgAge: 32.0,
    reviewSampleCount: 449,
    reviewSummary:
      '連結平均年収は未開示（参考：単体NSSOL 2026/3期有報936万［4,102名・全体の39.9%］／九州NS OW約524万 等）',
    estimationMethodShort: '連結加重平均検算（単体4,102名×936万＋子会社6,174名）',
    estimationMethodDetail:
      '連結10,276名のうちNSSOL単体4,102名（39.9%）は2026/3期有報936万円。残り子会社6,174名（60.1%：関西/中部/NHS/北海道/九州/インフォコム等）の平均を約600〜700万円と置くと、加重平均は734〜794万円となるため、710〜830万円（代表値770万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '連結全体の公式平均年収・平均年齢は非開示のため加重平均推計の参考幅（単体は936万）',
    credibilityDetail:
      'NSSOLグループ採用（連結10,276名）は各社別採用・各社別給与体系です。中核NSSOL単体（936万円・4,102名）と地域子会社（例：九州NS OW524万）では待遇差が大きい点に留意してください。',
    salaryByAge: {
      age25: 503,
      age30: 716,
      age35: 823,
      age40: 878,
      age45: 938,
      age50: 1018,
      basisNote: '参考として中核単体NSSOLのOpenWork（449人）全年代実測を表示。グループ各社は法人ごとに水準差あり。',
    },
    corporateNote:
      '中核NSSOL（2025年1月名証メイン・福証重複上場）＋地域子会社・インフォコム（2025年完全子会社化）等、連結10,276名（2026/3期）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-26',
    sources: [
      { label: '日鉄ソリューションズ公式', url: 'https://www.nssol.nipponsteel.com/' },
      { label: '2026/3期有報（単体4,102名・936万・連結10,276名）／単体OW（449人・729万）' },
    ],
    unconfirmedItems: [
      '連結（グループ全体）の公式平均年収・平均年齢・平均勤続年数',
      'グループ全子会社別の公式初任給・給与一覧',
    ],
  },

  'dentsu-digital': {
    status: 'estimated',
    primarySalary: 760,
    minSalary: 700,
    maxSalary: 820,
    companyAvgAge: 34.7,
    companyAvgAgeNote: '34.7歳（公式採用サイト公表・2025/12末単体2,596名 ※別記35.1歳あり）',
    reviewEstSalary: 676,
    reviewAvgAge: 31.0,
    reviewSampleCount: 434,
    reviewSummary:
      'OpenWork 676万（31歳・434人）／OpenMoney 711万（30.6歳・434件・中央値675万）／ライトハウス 675万（31.8歳・116人）',
    estimationMethodShort: '公式平均34.7歳×OW補間768万＋3媒体984件収束',
    estimationMethodDetail:
      '公式採用サイト公表の平均年齢34.7歳に対するOW線形補間は約768万円（30歳647万・35歳776万）。3媒体計984件も675〜711万（31歳前後）に綺麗に収束しており、旧過大推定（810〜900万）を是正し700〜820万円（代表値760万円）と推定。',
    credibilityRank: '中',
    credibilitySummary:
      '公式平均年齢34.7歳を発見し、3媒体計984件のOW補間768万と極めて綺麗に整合',
    credibilityDetail:
      '電通グループ75%・セプテーニHD25%出資（非上場・単体2,596名・公式年収非公開、電通本体や電通総研とは別法人）。2026年1月に2社吸収合併済です。',
    salaryByAge: {
      age25: 501,
      age30: 647,
      age35: 776,
      age40: 872,
      age45: 931,
      age50: 960,
      basisNote: 'OpenWork（434人）全年代実測準拠。公式平均年齢34.7歳（OW35歳776万と整合）。',
    },
    corporateNote:
      '電通グループ75%・セプテーニHD25%（2025/12末2,596名）。2026年1月1日にdentsu health Japan・電通サイエンスジャムを吸収合併。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-26',
    sources: [
      { label: '電通デジタル公式（採用サイト平均34.7歳・2,596名・2026/1合併）', url: 'https://www.dentsudigital.co.jp/' },
      { label: 'OW（434人・676万）／OM（434件・711万・中央値675万）／LH（116人・675万）' },
    ],
    unconfirmedItems: [
      '公式平均年収・平均勤続年数・公式モデル年収',
      'ライトハウス45歳以上データ',
    ],
  },

  abeam: {
    status: 'estimated',
    primarySalary: 890,
    minSalary: 830,
    maxSalary: 950,
    companyAvgAge: null,
    companyAvgAgeNote: '未確認（非上場のため公式非公開・外部推計約31〜32歳・連結9,632名［2026/4］）',
    reviewEstSalary: 838,
    reviewAvgAge: 31.0,
    reviewSampleCount: 1203,
    reviewSummary:
      'OpenWork 838万（31歳・1,203人）／OpenMoney 857万（30.3歳・1,150件+・中央値800万）／ライトハウス 787万（33.0歳・262人）',
    estimationMethodShort: '3媒体計2,615件収束＋シニア/上位職補正',
    estimationMethodDetail:
      '3媒体計2,615件超の素の平均が787〜857万円に収束（OM中央値800万）。公式平均年齢非公開かつ売上急伸（2026/3期1,796億円）・職位グレード上昇の大きさを踏まえ、旧過大推定（940〜1,020万）を是正し830〜950万円（代表値890万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '3媒体2,615件超と豊富だが、公式平均年齢非公開・職位差が大きいため参考幅',
    credibilityDetail:
      'NEC 100%完全子会社のコンサル大手（非上場・公式年収/平均年齢非公開、子会社アビームシステムズとは別法人）。アナリスト530〜700万〜マネージャー1,000〜1,500万と職位による差が大きいです。',
    salaryByAge: {
      age25: 625,
      age30: 764,
      age35: 910,
      age40: 1061,
      age45: 1219,
      age50: 1382,
      basisNote: 'OpenWork（1,203人）全年代実測準拠。OM中央値800万（子会社アビームシステムズはOW659万）。',
    },
    corporateNote:
      'NEC 100%完全子会社（2026/3期売上1,796億円・2026/4連結9,632名）。2026年4月アビームパートナーズ設立。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'アビームコンサルティング公式', url: 'https://www.abeam.com/jp/ja' },
      { label: 'OW（1,203人・838万）／OM（1,150件+・857万）／LH（262人・787万）' },
    ],
    unconfirmedItems: [
      '公式平均年収・公式平均年齢・平均勤続年数・単体従業員数（非公開）',
      '戦略/ソリューション職の公式一次募集要項確定月額',
    ],
  },

  ctc: {
    status: 'official',
    officialSourceLabel: '2025年度単体公式公表値（サステナビリティデータブック/採用サイト）',
    primarySalary: 1163,
    minSalary: 1163,
    maxSalary: 1163,
    companyAvgAge: 39.7,
    companyAvgAgeNote: '約39.7歳（2025年度単体・単体6,425名［2026/4/1］・連結12,862名）',
    reviewEstSalary: 779,
    reviewAvgAge: 33.0,
    reviewSampleCount: 599,
    reviewSummary:
      'OpenWork 779万（33歳・599人）／OpenMoney 838万（31.7歳・400件・中央値800万）／ライトハウス 726万（35.1歳・163人）',
    estimationMethodShort: '公式単体公表値（2025年度11,633,384円）を採用',
    estimationMethodDetail:
      '2023年12月1日付の上場廃止後も継続開示されている2025年度単体公式値11,633,384円（約1,163万円）を採用。2024年度は1,090万円、最終有報2023/3期は1,028.8万円。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '2025年度単体公式公表値1,163万円（前年1,090万から伸長・非上場化後も開示継続）',
    credibilityDetail:
      '伊藤忠商事100%子会社（2023/12/1上場廃止）。業績連動賞与比率が高く、公式モデル年収は大卒2年目749万・5年目851万・7年目939万（残業25h込）と高水準です。',
    salaryByAge: {
      age25: 558,
      age30: 706,
      age35: 820,
      age40: 906,
      age45: 981,
      age50: 1068,
      basisNote: 'OpenWork（599人）全年代実測準拠。公式モデルは大卒2年目749万・5年目851万・7年目939万。',
    },
    corporateNote:
      '伊藤忠商事100%子会社（2023/12/1上場廃止・単体6,425名）。2026年4月に「Grow+手当」・家賃補助月3.5万円・自立支援一時金50万円導入。',
    dataYear: '2025年度実績',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'CTC公式（2025年度単体11,633,384円・初任給30.15万/院32.11万）', url: 'https://www.ctc-g.co.jp/' },
      { label: 'OW（599人・779万）／OM（400件・838万）／LH（163人・726万）' },
    ],
    unconfirmedItems: [
      '2025年度単体公表値の管理職含有等の厳密定義原文',
      '公式賞与月数・春闘ベア妥結額',
    ],
  },

  'nttdata-i': {
    status: 'official',
    officialSourceLabel: 'マイナビ公式企業データ（2025年度実績・単体2,373名）',
    primarySalary: 816,
    minSalary: 816,
    maxSalary: 816,
    companyAvgAge: 38.4,
    companyAvgAgeNote: '38.4歳（マイナビ公式・勤続14.0年・2,373名［2025年度/2026/4］）',
    reviewEstSalary: 594,
    reviewAvgAge: 31.0,
    reviewSampleCount: 246,
    reviewSummary:
      'OpenWork 594万（31歳・246人）／OpenMoney 566万（29.3歳・138件・中央値583万）／ライトハウス 647万（32.5歳・71人）',
    estimationMethodShort: 'マイナビ公式公表値（2025年度実績816万円）を採用',
    estimationMethodDetail:
      'マイナビ公式企業データ掲載の2025年度実績「平均給与816万円」（平均年齢38.4歳・単独2,373名）を採用。※別表記として812万円も併存。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: 'マイナビ公式2025年度実績816万円を確認（※非有報・別表記812万併存）',
    credibilityDetail:
      'NTTデータ100%子会社（非上場・単独2,373名）。口コミ回答平均が29〜32歳と若いため、公式平均（38.4歳・816万）より低く見えます。',
    salaryByAge: {
      age25: 466,
      age30: 587,
      age35: 655,
      age40: 716,
      age45: 795,
      age50: 880,
      basisNote: 'OpenWork（246人）全年代実測準拠。',
    },
    corporateNote:
      'NTTデータ100%子会社（単独2,373名）。住宅補助は単身月3.6万・既婚月6.0万（26/27年卒大卒基本27.82万）。',
    dataYear: '2025年度実績',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'NTTデータ・アイ公式（2,373名・勤続14.0年・初任給27.82万）', url: 'https://www.nttd-i.co.jp/' },
      { label: 'マイナビ（2025年度816万・38.4歳）／OW（246人・594万）／OM（138件・566万）／LH（71人・647万）' },
    ],
    unconfirmedItems: [
      '816万円の厳密な算出条件（管理職・時間外含有有無）および別表記812万円との差',
      '単体固有の賞与月数・ライトハウス年代別レンジ',
    ],
  },

  'hitachi-solutions': {
    status: 'official',
    officialSourceLabel: 'マイナビ2028単体企業データ（2026年3月末・単独5,129名）',
    primarySalary: 959,
    minSalary: 959,
    maxSalary: 959,
    companyAvgAge: 44.5,
    companyAvgAgeNote: '44.5歳（マイナビ2028・2026年3月末単独5,129名・勤続20.5〜20.7年）',
    reviewEstSalary: 636,
    reviewAvgAge: 32.0,
    reviewSampleCount: 367,
    reviewSummary:
      'OpenWork 636万（32歳・367人）／OpenMoney 653万（29.8歳・166件・中央値629万）／ライトハウス 616万（35.7歳・120人）',
    estimationMethodShort: 'マイナビ2028単体公表値（959万円）へ更新',
    estimationMethodDetail:
      '旧DB値906万円（マイナビ2027・2025年3月末）から、最新マイナビ2028（2026年3月末基準・単独5,129名・平均44.5歳）の959万円（+53万円）へ更新。日立グループ共通のベア・賞与増・ジョブ型移行を反映。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '最新マイナビ2028（2026/3末・単独5,129名）959万円へ更新（旧906万）',
    credibilityDetail:
      '日立製作所100%子会社（非上場・単独5,129名／連結14,630名）。口コミ回答平均が30〜36歳と全社44.5歳より約9〜15歳若いため、公式値との開きが非常に大きくなっています。',
    salaryByAge: {
      age25: 494,
      age30: 581,
      age35: 668,
      age40: 744,
      age45: 801,
      age50: 836,
      basisNote: 'OpenWork（367人）全年代実測準拠。2026年度初任給理論年収は大卒530万・院卒580万。',
    },
    corporateNote:
      '日立製作所100%子会社（単独5,129名・連結14,630名）。2026年度初任給は大卒28.7万・院卒31.2万（日立本体と同額）。',
    dataYear: '2026年3月末時点（マイナビ2028）',
    auditedAt: '2026-12-26',
    sources: [
      { label: '日立ソリューションズ公式（2026初任給28.7万/31.2万・勤続20.5〜20.7年）', url: 'https://www.hitachi-solutions.co.jp/' },
      { label: 'マイナビ2028（959万・44.5歳・単独5,129名）／OW（367人・636万）／OM（166件・653万）／LH（120人・616万）' },
    ],
    unconfirmedItems: [
      '959万円の厳密な算出条件（管理職含有有無・対象期間原文）',
      '日立ソリューションズ単体の賞与月数・ベア妥結文書',
    ],
  },

  'nec-solution-innovators': {
    status: 'official',
    officialSourceLabel: '人的資本レポート2026最終公表値（2025年度・2026/10 NEC合併消滅）',
    primarySalary: 830,
    minSalary: 830,
    maxSalary: 830,
    companyAvgAge: 42.9,
    companyAvgAgeNote: '約42.9歳（合併前企業データ・勤続約16.6年・約12,210〜12,497名）',
    reviewEstSalary: 602,
    reviewAvgAge: 36.0,
    reviewSampleCount: 260,
    reviewSummary:
      'OW/OMは2026/10/1合併に伴いNEC本体ページへ統合済（ライトハウス旧法人ページ601〜602万・36.0歳）',
    estimationMethodShort: '人的資本レポート2026最終公表値（8,304千円）を採用',
    estimationMethodDetail:
      '旧DB値776万円（2021年度値）から、合併前最終公表の『人的資本レポート2026』2025年度全社平均年間賃金8,304千円（約830万円：給与・賞与含み退職金除く）へ更新。推移：2023年度757万→2024年度795万→2025年度830万。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '2025年度最終公表830万円（※2026年10月1日にNEC本体へ吸収合併・消滅済）',
    credibilityDetail:
      '【重要】2026年4月にSME事業をNECネクサへ移管、7月に大手/官公庁一部をNECへ移管し、2026年10月1日付でNEC本体へ吸収合併・法人消滅しています。現在の採用・検討は存続会社「NEC（日本電気）」をご参照ください。',
    salaryByAge: {
      age25: null,
      age30: null,
      age35: null,
      age40: null,
      age45: null,
      age50: null,
      basisNote: '合併に伴いOW/OM単独ページ閉鎖・NEC本体へ統合済（参考LH旧法人：25〜29歳499万・30〜34歳574万・35〜39歳667万・40〜44歳683万・50〜54歳809万）。',
    },
    corporateNote:
      '【2026年10月1日 吸収合併・消滅】2026年4月SME事業をNECネクサへ移管、7月一部をNECへ移管、10月1日付で親会社NECへ吸収合併（旧サイト9/30閉鎖）。',
    dataYear: '2025年度最終公表（2026/10消滅）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'NEC公式（2026/7/1 吸収合併発表・存続先）', url: 'https://jpn.nec.com/' },
      { label: '旧『人的資本レポート2026』（2025年度8,304千円）／LH旧法人ページ（601〜602万）' },
    ],
    unconfirmedItems: [
      '2026年4月SME事業移管・7月一部移管の人数/売上影響額',
      '合併前最終年度の公式平均年齢・従業員数確定値',
    ],
  },

  nesic: {
    status: 'official',
    officialSourceLabel: '公式採用サイト公表（2026/3/31時点・単体 ※2024/3有報745.2万）',
    primarySalary: 854,
    minSalary: 854,
    maxSalary: 854,
    companyAvgAge: 44.5,
    companyAvgAgeNote: '44.5歳（2025年度末単体・勤続16.7年・単体5,584名／連結7,576名）',
    reviewEstSalary: 635,
    reviewAvgAge: 33.0,
    reviewSampleCount: 363,
    reviewSummary:
      'OpenWork 635万（33歳・363人）／OpenMoney 663万（30.8歳・184件・中央値650万）／ライトハウス 617万（33.3歳・130人）',
    estimationMethodShort: '公式採用サイト2026/3/31公表値（854万円）を採用',
    estimationMethodDetail:
      '公式採用サイト掲載の「平均年収854万円（※2026年3月31日）」を採用（ユーザー提示の公式スクリーンショットでも裏取り済）。なお上場廃止前の最終有報（2024年3月期・第92期）単体実績は745.2万円（+108.8万円の上昇／算出範囲の差異含む可能性あり）。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '公式採用サイト公表854万円（2026/3/31）※最終有報2024/3期745.2万との差に留意',
    credibilityDetail:
      '2025年3月21日付で東証プライム上場廃止（NEC完全子会社化）、2025年7月1日に中間持株会社NESICホールディングス傘下入り。最終有報745.2万円との+108.8万円差は賃上げ・賞与増または算出定義差の可能性があります。',
    salaryByAge: {
      age25: 485,
      age30: 591,
      age35: 670,
      age40: 736,
      age45: 801,
      age50: 876,
      basisNote: 'OpenWork（363人）全年代実測準拠。',
    },
    corporateNote:
      '2025年3月21日上場廃止・2025年7月1日NESIC HD傘下入り。2026年4月初任給は大卒28.57万・院卒30.55万（固定残業なし）。',
    dataYear: '2026年3月31日公表（最終有報2024/3）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'NECネッツエスアイ公式（2026/3/31 854万・初任給28.57万/30.55万）', url: 'https://www.nesic.co.jp/' },
      { label: '第92期最終有報（2024/3期745.2万）／OW（363人・635万）／OM（184件・663万）／LH（130人・617万）' },
    ],
    unconfirmedItems: [
      '採用サイト854万円の厳密算出条件（最終有報745.2万円との+108.8万差の内訳）',
      '単体の公式賞与月数・春闘ベア妥結実績',
    ],
  },

  'canon-its': {
    status: 'official',
    officialSourceLabel: '公式新卒採用サイト・マイナビ公表（2025年実績・単独4,258名）',
    primarySalary: 782,
    minSalary: 782,
    maxSalary: 782,
    companyAvgAge: 42.4,
    companyAvgAgeNote: '42.4歳（2026年1月時点・単独4,258名［2025/12/31］ ※2024年末41.7歳）',
    reviewEstSalary: 575,
    reviewAvgAge: 33.0,
    reviewSampleCount: 316,
    reviewSummary:
      'OpenWork 575万（33歳・316人）／OpenMoney 605万（30.3歳・72人・中央値592万）／ライトハウス 565万（35.1歳・135人）',
    estimationMethodShort: '公式採用サイト公表値（2025年実績782万円）を採用',
    estimationMethodDetail:
      '公式新卒採用サイト（i-note.jp）・マイナビ公表の2025年実績782万円を採用。平均年齢も2024年末41.7歳から最新42.4歳（2026/1時点）へ更新。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '公式採用サイト・マイナビ公表の2025年実績782万円（単独4,258名）',
    credibilityDetail:
      'キヤノンMJ 100%子会社（非上場・単独4,258名）。2025年7月1日にTCS株式会社を吸収合併しており、管理職含有や合併反映範囲の厳密定義は未確認です。',
    salaryByAge: {
      age25: null,
      age30: null,
      age35: null,
      age40: null,
      age45: null,
      age50: null,
      basisNote: 'OWの統計ポイント値未確認（参考LH：25〜29歳472万・30〜34歳536万・35〜39歳654万・40〜44歳680万・45〜49歳628万・50〜54歳688万）。',
    },
    corporateNote:
      'キヤノンMJ 100%子会社（単独4,258名・2025/12/31）。2025年7月1日付でTCS株式会社を吸収合併。2026/4初任給は大卒28.5万・院卒30.9万。',
    dataYear: '2025年実績',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'キヤノンITS公式（単独4,258名・2025/7 TCS合併）', url: 'https://www.canon-its.co.jp/' },
      { label: 'マイナビ・i-note（2025年実績782万・42.4歳）／OW（316人・575万）／OM（72人・605万）／LH（135人・565万）' },
    ],
    unconfirmedItems: [
      '782万円の厳密な対象範囲（管理職・TCS合併反映有無）',
      'OpenWork単一年齢ポイント推定値・公式賞与確定月数',
    ],
  },

  'mri-dcs': {
    status: 'official',
    officialSourceLabel: 'マイナビ2028単体企業データ（41.5歳 ※マイナビ2027は807万）',
    primarySalary: 827,
    minSalary: 827,
    maxSalary: 827,
    companyAvgAge: 41.5,
    companyAvgAgeNote: '41.5歳（マイナビ2028 ※マイナビ2027は40.3歳・勤続13.0年・単体2,573名）',
    reviewEstSalary: 601,
    reviewAvgAge: 32.0,
    reviewSampleCount: 272,
    reviewSummary:
      'OpenWork 601万（32歳・272人）／OpenMoney 621万（28.2歳・90件・中央値590万）／ライトハウス 658万（33.3歳・105人）',
    estimationMethodShort: 'マイナビ2028単体公表値（827万円）へ更新',
    estimationMethodDetail:
      '旧DB値807万円（マイナビ2027・40.3歳）から、最新マイナビ2028掲載の827万円（41.5歳・+20万円）へ更新。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '最新マイナビ2028公表値827万円へ更新（旧マイナビ2027は807万）',
    credibilityDetail:
      '三菱総合研究所80%・MUFG20%出資（非上場・単体2,573名）。2025年6月に本社を港区三田へ移転。非有報の採用媒体公表値であり、厳密な対象決算期の明記は未確認です。',
    salaryByAge: {
      age25: 458,
      age30: 579,
      age35: 655,
      age40: 727,
      age45: 816,
      age50: 897,
      basisNote: 'OpenWork（272人）全年代実測準拠。',
    },
    corporateNote:
      '三菱総研80%・MUFG20%出資（2025/6三田本社移転・単体2,573名）。大卒初任給28.9万・院卒29.7万。',
    dataYear: 'マイナビ2028公表（2025〜2026年相当）',
    auditedAt: '2026-12-26',
    sources: [
      { label: '三菱総研DCS公式（初任給28.9万/29.7万）', url: 'https://www.dcs.co.jp/' },
      { label: 'マイナビ2028（827万・41.5歳）／マイナビ2027（807万・40.3歳）／OW（272人・601万）／OM（90件・621万）／LH（105人・658万）' },
    ],
    unconfirmedItems: [
      '827万円の厳密な対象決算期・管理職含有有無',
      'マイナビ2028の平均勤続年数・公式賞与確定月数',
    ],
  },

  jsol: {
    status: 'official',
    officialSourceLabel: '公式採用サイト・総合職限定（2025年度実績・全社員約85%）',
    primarySalary: 1068,
    minSalary: 1068,
    maxSalary: 1068,
    companyAvgAge: 42.2,
    companyAvgAgeNote: '42.2歳（マイナビ公式：男42.8歳/女40.3歳・勤続15.1年・1,418名［2026/4］）',
    reviewEstSalary: 723,
    reviewAvgAge: 33.0,
    reviewSampleCount: 121,
    reviewSummary:
      'OpenWork 723万（33歳・121人）／OpenMoney 717万（29.7歳・79件・中央値700万）／ライトハウス 669万（34.4歳・70人）',
    estimationMethodShort: '公式公表「総合職平均1,068万（約85%）」を採用',
    estimationMethodDetail:
      '公式採用サイト公表の2025年度実績「総合職平均年収1,068万円」（30歳平均868万円）を採用。なお公式「従業員に関する情報」に明記の通り、総合職は全社員の約85%を占め、残り約15%の特別社員等を除いた数値です（新卒は原則全員総合職）。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '【重要注記】全社員平均ではなく「総合職（約85%）」限定公式値1,068万円（30歳868万）',
    credibilityDetail:
      'NTTデータ50%・日本総研50%出資（非上場・1,418名）。特別社員（約15%）を含む全社員平均は非公開です。またOW（30歳660万・全体723万）との乖離が大きいため近年の大幅賃上げや区分差に留意してください。',
    salaryByAge: {
      age25: 565,
      age30: 660,
      age35: 746,
      age40: 817,
      age45: 872,
      age50: 901,
      basisNote: 'OpenWork（121人）全年代実測準拠。なお公式公表の30歳平均年収（2025年度実績・総合職）は868万円と大幅乖離あり。',
    },
    corporateNote:
      'NTTデータ50%・日本総研50%折半出資（2026年4月1,418名）。新卒は原則全員総合職採用。2025年度総合職平均1,068万・30歳平均868万。',
    dataYear: '2025年度実績（総合職限定）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'JSOL公式（従業員の85%が総合職・1,418名）', url: 'https://www.jsol.co.jp/' },
      { label: 'JSOL採用（総合職平均1,068万・30歳868万）／OW（121人・723万）／OM（79件・717万）／LH（70人・669万）' },
    ],
    unconfirmedItems: [
      '特別社員（約15%）を含む全社員単体平均年収（非公開）',
      '1,068万円の管理職/プロフェッショナル職含有定義・公式賞与確定月数',
    ],
  },

  slc: {
    status: 'official',
    officialSourceLabel: 'マイナビ2028単体企業データ（2026/3/31時点・42.3歳）',
    primarySalary: 712,
    minSalary: 712,
    maxSalary: 712,
    companyAvgAge: 42.3,
    companyAvgAgeNote: '42.3歳（マイナビ2028・2026/3/31時点・勤続18.3年・約1,600名）',
    reviewEstSalary: 572,
    reviewAvgAge: 30.0,
    reviewSampleCount: 102,
    reviewSummary:
      'OpenWork 572万（30歳・102人）／OpenMoney 657万（31.1歳・25件・中央値632万）／ライトハウス 約535万（31.1歳）',
    estimationMethodShort: 'マイナビ2028単体公表値（712万円）へ更新',
    estimationMethodDetail:
      '旧DB値715万円はピンポイント出典が未確認のため、最新マイナビ2028（2026年3月31日時点）の712万円（42.3歳・勤続18.3年）へ更新（マイナビ2027［2025/3末］は718万円・41.9歳）。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '最新マイナビ2028（2026/3末）712万円へ更新（旧715万は出典未確認）',
    credibilityDetail:
      '住友生命グループのユーザー系SIer（非上場・約1,600名）。非有報の採用媒体公表値であり、管理職含有等の厳密な算出範囲は未確認です。',
    salaryByAge: {
      age25: 474,
      age30: 559,
      age35: 669,
      age40: 728,
      age45: null,
      age50: null,
      basisNote: 'OpenWork（102人）25〜40歳実測準拠（45/50歳統計ポイント未確認）。',
    },
    corporateNote: '住友生命グループ（2026年4月約1,600名・大卒初任給26.0万/院27.0万）。',
    dataYear: '2026年3月31日時点（マイナビ2028）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'スミセイ情報システム公式', url: 'https://www.slcs.co.jp/' },
      { label: 'マイナビ2028（712万・42.3歳）／マイナビ2027（718万・41.9歳）／OW（102人・572万）／OM（25件・657万）' },
    ],
    unconfirmedItems: [
      '712万円の厳密な対象範囲（管理職含有有無）',
      'OpenWork 45/50歳値・ライトハウス回答者数および年代別レンジ',
    ],
  },

  muit: {
    status: 'official',
    officialSourceLabel: '公式採用サイト「数字で見るMUIT」（2025年度実績・単体）',
    primarySalary: 913,
    minSalary: 913,
    maxSalary: 913,
    companyAvgAge: 38.9,
    companyAvgAgeNote: '38.9歳（公式採用2026/4時点：男40.0歳/女36.6歳・2,416名・勤続約12.5年）',
    reviewEstSalary: 697,
    reviewAvgAge: 32.0,
    reviewSampleCount: 240,
    reviewSummary:
      'OpenWork 697万（32歳・240人）／OpenMoney 733万（29.9歳・182件・中央値700万）／ライトハウス 680万（33.3歳）',
    estimationMethodShort: '公式採用サイト公表値（2025年度913万円）を採用',
    estimationMethodDetail:
      '公式採用サイト（mufg.jp）「数字で見るMUITでの働き方」公表の2025年度実績913万円を採用。平均年齢は最新2026年4月時点38.9歳（旧38.5歳）。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '公式採用サイト公表2025年度実績913万円（38.9歳・2,416名）を完全確認',
    credibilityDetail:
      '三菱UFJ銀行85.5%・MUFG14.5%出資（非上場）。38.9歳で913万円と銀行系SIerトップ級の高待遇です（OW40歳実測も922万円と完全整合）。',
    salaryByAge: {
      age25: 517,
      age30: 684,
      age35: 817,
      age40: 922,
      age45: 988,
      age50: 976,
      basisNote: 'OpenWork（240人）全年代実測準拠。40歳922万は公式平均913万（38.9歳）と整合。',
    },
    corporateNote:
      '三菱UFJ銀行85.5%・MUFG14.5%（2026/4時点2,416名）。2026年7月に三菱UFJ銀行・Red Hat・日本IBMとAI駆動開発で戦略提携。初任給大卒30.0万/院31.0万。',
    dataYear: '2025年度実績（年齢・人数2026/4）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'MUIT公式採用（2025年度913万・38.9歳・2,416名・残業28.5h）', url: 'https://www.it.mufg.jp/' },
      { label: 'OW（240人・697万）／OM（182件・733万）／LH（680万）' },
    ],
    unconfirmedItems: [
      '913万円の管理職/出向者含有等の厳密定義・公式賞与確定月数',
      'ライトハウス全体回答者数・45歳以上データ',
    ],
  },

  fujitsu: {
    status: 'official',
    officialSourceLabel: '2026年3月期（第126期）有価証券報告書・単体',
    primarySalary: 1012,
    minSalary: 1012,
    maxSalary: 1012,
    companyAvgAge: 42.7,
    companyAvgAgeNote: '42.7歳（2026年3月期有報・単体32,224名・勤続17.6年）',
    reviewEstSalary: 740,
    reviewAvgAge: 35.0,
    reviewSampleCount: 3004,
    reviewSummary:
      'OpenWork 740万（35歳・3,004人）／OpenMoney 791万（31.4歳・1,595件・中央値740万）／ライトハウス 744〜745万（41.0歳・1,128人）',
    estimationMethodShort: '有価証券報告書（第126期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年3月期（第126期・2026/6/26提出）有価証券報告書の単体平均年間給与10,122,665円（約1,012万円・42.7歳・勤続17.6年・32,224名）を採用。前期（2025/3期）929万円から+9.0%大幅伸長。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '東証プライム上場・2026年3月期有報1,012万円（前期929万から+9.0%急伸）',
    credibilityDetail:
      '法定開示の単体公式平均年収です。2025〜2026年春闘（ベア17,000円→18,000円満額）およびジョブ型人事（GGG）移行により、過去蓄積の口コミ（740〜791万）を大きく上回っています。',
    salaryByAge: {
      age25: 488,
      age30: 625,
      age35: 759,
      age40: 862,
      age45: 923,
      age50: 950,
      basisNote: 'OpenWork（3,004人）全年代実測準拠。直近の+9.0%処遇改善前の過去投稿を含む点に留意。',
    },
    corporateNote:
      '東証プライム6702（連結99,203名）。2025年に新光電気工業・富士通ゼネラルを売却。ジョブ型初任給は標準月29.4万〜31.5万。',
    dataYear: '2026年3月期（第126期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: '富士通公式IR（第126期有報・10,122,665円・32,224名）', url: 'https://global.fujitsu/ja-jp' },
      { label: 'OW（3,004人・740万）／OM（1,595件・791万）／LH（1,128人・745万）' },
    ],
    unconfirmedItems: ['一律の賞与支給月数（業績連動算定方式のため未公表）'],
  },

  nec: {
    status: 'official',
    officialSourceLabel: '2026年3月期（第188期）有価証券報告書・単体（算定変更後）',
    primarySalary: 994,
    minSalary: 994,
    maxSalary: 994,
    companyAvgAge: 43.1,
    companyAvgAgeNote: '43.1歳（2026年3月期有報・単体21,934名・勤続17.3年）',
    reviewEstSalary: 697,
    reviewAvgAge: 34.0,
    reviewSampleCount: 2486,
    reviewSummary:
      'OpenWork 697万（34歳・2,486人）／OpenMoney 723万（31.6歳・1,337人・中央値700万）／ライトハウス 717万（39.7歳・512人）',
    estimationMethodShort: '有価証券報告書（第188期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年3月期（第188期・2026/6/18提出）有価証券報告書の単体平均年間給与9,939,349円（約994万円・43.1歳・勤続17.3年・21,934名）を採用。第188期より算定方法変更（出向者双方除外・当期評価分の賞与/株式報酬費用計上額を含む／同基準前期比+6.1%）。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '東証プライム上場・2026年3月期有報994万円（同基準前年比+6.1%）',
    credibilityDetail:
      '法定開示の単体公式平均年収です。2026年春闘ベア18,000円（+5.0%）満額回答および2026年10月1日のNECソリューションイノベータ吸収合併など積極的な処遇・組織改革が進んでいます。',
    salaryByAge: {
      age25: 488,
      age30: 612,
      age35: 725,
      age40: 815,
      age45: 879,
      age50: 923,
      basisNote: 'OpenWork（2,486人）全年代実測準拠。直近の報酬改定・株式報酬算入前の投稿を含む点に留意。',
    },
    corporateNote:
      '東証プライム6701（連結101,800名）。2025年NESIC非公開化・NESIC HD発足、2026年10月NECソリューションイノベータ吸収合併。初任給大卒30.0万/院32.08万。',
    dataYear: '2026年3月期（第188期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'NEC公式IR（第188期有報・9,939,349円・21,934名）', url: 'https://jpn.nec.com/' },
      { label: 'OW（2,486人・697万）／OM（1,337人・723万）／LH（512人・717万）' },
    ],
    unconfirmedItems: ['一律の賞与支給月数（業績連動算定方式）'],
  },

  hitachi: {
    status: 'official',
    officialSourceLabel: '2026年3月期（第157期）有価証券報告書・単体',
    primarySalary: 995,
    minSalary: 995,
    maxSalary: 995,
    companyAvgAge: 42.2,
    companyAvgAgeNote: '42.2歳（2026年3月期有報・単体25,934名・勤続18.1年）',
    reviewEstSalary: 742,
    reviewAvgAge: 33.0,
    reviewSampleCount: 2208,
    reviewSummary:
      'OpenWork 742万（33歳・2,208人）／OpenMoney 757万（31.4歳・1,387人・中央値720万）／ライトハウス 737万（36.2歳・687人）',
    estimationMethodShort: '有価証券報告書（第157期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年3月期（第157期・2026/6/22提出）有価証券報告書の単体平均年間給与9,949,714円（四捨五入995万円 ※切捨表記994万円／前期第156期は961万円）を採用。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '東証プライム上場・2026年3月期有報995万円（前期961万・賞与6.66ヶ月回答）',
    credibilityDetail:
      '法定開示の単体公式平均年収です。2026年春闘は5年連続満額（ベア18,000円・平均昇給6.5%・一時金6.66ヶ月分）。大卒初任給28.7万・院卒31.2万へ大幅引上げ済です。',
    salaryByAge: {
      age25: 528,
      age30: 659,
      age35: 776,
      age40: 881,
      age45: 977,
      age50: 1066,
      basisNote: 'OpenWork（2,208人）全年代実測準拠。',
    },
    corporateNote:
      '東証プライム6501（連結287,901名）。2026年春闘一時金6.66ヶ月分（244.6万円）・初任給大卒28.7万/院31.2万。',
    dataYear: '2026年3月期（第157期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: '日立製作所公式IR（第157期有報・9,949,714円・25,934名）', url: 'https://www.hitachi.com/ja-jp/' },
      { label: 'OW（2,208人・742万）／OM（1,387人・757万）／LH（687人・737万）' },
    ],
    unconfirmedItems: [],
  },

  nttdata: {
    status: 'official',
    officialSourceLabel: '2026/3期 NTT第41期有報「最大人員会社」（事業会社・株式会社NTTデータ単体）',
    primarySalary: 958,
    minSalary: 958,
    maxSalary: 958,
    companyAvgAge: 37.8,
    companyAvgAgeNote: '37.8歳（NTT第41期有報「最大人員会社」開示：株式会社NTTデータ13,189名・勤続13.0年）',
    reviewEstSalary: 780,
    reviewAvgAge: 33.0,
    reviewSampleCount: 1873,
    reviewSummary:
      '事業会社OpenWork 780万（33歳・1,873人）／OpenMoney 804万（30.9歳・1,673件・中央値800万）／ライトハウス 817万（35.3歳）',
    estimationMethodShort: 'NTT第41期有報（事業会社単体9,583,906円）を採用',
    estimationMethodDetail:
      'NTTデータグループは2025年9月26日付で上場廃止・NTT完全子会社化。親会社NTT株式会社の第41期有報（2026/6/16提出）「最大人員会社等の状況」に開示された国内事業会社「株式会社NTTデータ」単体9,583,906円（約958万円・前期比+4.6%・37.8歳・13,189名［臨時1,799名除外］）を採用。※持株会社最終上場有報（2025/3期）は923.4万円・1,592名・39.7歳。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary:
      '2025/9上場廃止→親会社NTT第41期有報開示の事業会社単体958万円（37.8歳・13,189名）を採用',
    credibilityDetail:
      'SIer事業の実態規模・採用母体である国内事業会社「株式会社NTTデータ」の公式法定開示値です。37.8歳で958万円と国内SIer大手トップクラスの高待遇（2026年春闘は平均13,000円改善・特別手当前年+0.23ヶ月過去最高）です。',
    salaryByAge: {
      age25: 551,
      age30: 722,
      age35: 851,
      age40: 954,
      age45: 1042,
      age50: 1105,
      basisNote: '事業会社「株式会社NTTデータ」のOpenWork（1,873人）全年代実測準拠。',
    },
    corporateNote:
      '2025年9月26日付で東証プライム上場廃止（旧9613）・9月30日NTT完全子会社化完了（連結201,140名）。2026/4初任給は大卒30.0万/院31.2万（グレード5は32.25万）。',
    dataYear: '2026年3月期（NTT第41期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'NTTデータ公式', url: 'https://www.nttdata.com/jp/ja/' },
      { label: 'NTT第41期有報（事業会社9,583,906円・37.8歳・13,189名）／旧持株第37期有報（923.4万・1,592名）' },
      { label: 'OW（1,873人・780万）／OM（1,673件・804万）／LH（817万）' },
    ],
    unconfirmedItems: [
      '持株会社NTTデータグループの2026/3期単体平均給与',
      '2026年特別手当（賞与）の絶対年間月数（前年+0.23ヶ月のみ確認）',
    ],
  },

  nri: {
    status: 'official',
    officialSourceLabel: '2026年3月期（第61期）有価証券報告書・単体',
    primarySalary: 1333,
    minSalary: 1333,
    maxSalary: 1333,
    companyAvgAge: 39.7,
    companyAvgAgeNote: '39.7歳（2026年3月期有報・単体7,982名・勤続13.7年）',
    reviewEstSalary: 1025,
    reviewAvgAge: 32.0,
    reviewSampleCount: 1065,
    reviewSummary:
      'OpenWork 1,025万（32歳・1,065人）／OpenMoney 1,074万（31.6歳・1,468人・中央値1,050万）／ライトハウス 1,030万（36.1歳・213人）',
    estimationMethodShort: '有価証券報告書（第61期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年3月期（第61期・2026/6/15提出）有価証券報告書の単体平均年間給与13,326千円（約1,333万円・39.7歳・勤続13.7年・7,982名）を採用。※2026/12/4提出の訂正有報はEYネットワーク監査報酬欄の修正のみで給与欄に変更なし。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary:
      '東証プライム上場・2026年3月期有報1,333万円（12/4訂正有報は監査報酬のみで変更なし）',
    credibilityDetail:
      'SIer業界圧倒的No.1の公式平均年収です。前期1,322万円（39.9歳）から微増。初任給は一律住宅手当6万円込で大卒33.65万・院卒36.45万円です。',
    salaryByAge: {
      age25: 620,
      age30: 933,
      age35: 1179,
      age40: 1358,
      age45: 1496,
      age50: 1595,
      basisNote: 'OpenWork（1,065人）全年代実測準拠。',
    },
    corporateNote:
      '東証プライム4307（連結16,894名）。2026年12月4日訂正有報は監査報酬欄のみの訂正。初任給大卒33.65万・院36.45万（住宅手当6万込）。',
    dataYear: '2026年3月期（第61期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'NRI公式IR（第61期有報・13,326千円・7,982名）', url: 'https://www.nri.com/jp/' },
      { label: 'OW（1,065人・1,025万）／OM（1,468人・1,074万）／LH（213人・1,030万）' },
    ],
    unconfirmedItems: ['公式賞与支給月数・春闘妥結額', 'ライトハウス45歳以上データ'],
  },

  // =========================================================================
  // DEKAPAI補完（Big4総合コンサル4社）：2026-12-26 調査・独立再検証完了
  // =========================================================================

  deloitte: {
    status: 'estimated',
    primarySalary: 975,
    minSalary: 900,
    maxSalary: 1050,
    companyAvgAge: null,
    companyAvgAgeNote: '未確認（非上場合同会社のため公式非公開・DB便宜表記33.0歳）',
    reviewEstSalary: 943,
    reviewAvgAge: 31.0,
    reviewSampleCount: 1714,
    reviewSummary:
      'OpenWork 943万（31歳・1,714人）／OpenMoney 993万（30.4歳・2,648件・中央値909万／コンサル職平均983万・中央値900万）／ライトハウス 943万（33.0歳・333人）',
    estimationMethodShort: '3媒体計4,695件収束＋中央値909万・外れ値抑制',
    estimationMethodDetail:
      '3媒体（OW 943万・LH 943万・OM中央値909万）がいずれも909〜943万円に収束。OM平均993万円は上限14,100万の外れ値（パートナー層等）で中央値より+84万押し上げられているため過大推定を抑制し、900〜1,050万円（代表値975万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '3媒体計4,695件と極めて豊富だが、公式平均年齢非公開・職位間格差が大きいため参考幅',
    credibilityDetail:
      '2025年12月1日付で旧デロイト トーマツ コンサルティング（DTC）・DTFA・DTRAの3法人が合併した「合同会社デロイト トーマツ」（有限責任監査法人トーマツは別法人）です。アナリスト500〜700万〜マネージャー1,300〜1,600万超と職位差が大きい点に留意してください。',
    salaryByAge: {
      age25: 666,
      age30: 872,
      age35: 1090,
      age40: 1263,
      age45: 1357,
      age50: 1390,
      basisNote: 'OpenWork（1,714人）全年代実測準拠。OM中央値909万・固定残業40h込（M以上は対象外）。',
    },
    corporateNote:
      '2025年12月1日、旧DTC・DTFA・DTRA合併により合同会社デロイト トーマツ発足（約12,000名）。FY26グループ業務収入4,196億62百万円（単体非公開）。新卒初任給：学士580.3万／修士600.1万（月40h固定残業込・賞与別）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'デロイト トーマツ公式', url: 'https://www.deloitte.com/jp/ja.html' },
      { label: '新卒採用募集要項（dtlc-new-grad）', url: 'https://www.deloitte.com/jp/ja/careers/dtlc-new-grad.html' },
      { label: 'OW（1,714人・943万）／OM（2,648件・993万・中央値909万）／LH（333人・943万）' },
    ],
    unconfirmedItems: [
      '公式平均年収・公式全社平均年齢・単体売上高（非上場・合同会社のため非公開）',
      '3法人合併後の確定新卒採用人数（旧DTC参考：2024年392名等）',
    ],
  },

  eysc: {
    status: 'estimated',
    primarySalary: 950,
    minSalary: 880,
    maxSalary: 1020,
    companyAvgAge: null,
    companyAvgAgeNote: '未確認（非上場のため公式非公開・DB便宜表記33.0歳）',
    reviewEstSalary: 927,
    reviewAvgAge: 32.0,
    reviewSampleCount: 717,
    reviewSummary:
      'OpenWork 927万（32歳・717人）／OpenMoney 1,002万（30.4歳・1,228人・中央値約900万）／ライトハウス 948万（約32.8歳・125〜140人前後）',
    estimationMethodShort: 'OW・LH・OM中央値約900万収束＋外れ値抑制',
    estimationMethodDetail:
      'OW 927万（717人）・LH 948万・OM中央値約900万が900〜948万円に収束。OM平均1,002万は上限6,000万等の外れ値により中央値比+102万高いため保守的に抑え、アクセンチュア（920万）超・デロイト/IBM（975万）未満の880〜1,020万円（代表値950万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '3媒体約2,070件超と豊富だが、公式平均年齢非公開・職位差が大きいため参考幅',
    credibilityDetail:
      '非上場株式会社（単体売上1,312億円・2026年6月期官報決算公告確認済、4,398名［2026/7/1公式］）。スタッフ500〜800万〜マネージャー1,000〜1,500万と昇格連動のレンジ幅に留意してください。',
    salaryByAge: {
      age25: 633,
      age30: 854,
      age35: 1049,
      age40: 1194,
      age45: 1285,
      age50: 1341,
      basisNote: 'OpenWork（717人）全年代実測準拠。OM中央値約900万（固定残業50h込・M以上対象外）。',
    },
    corporateNote:
      '2025/7 EY-Parthenon体制拡張。2026/6期（第28期官報）売上1,312億3,900万円（+13.6%）・純利益22億100万円。新卒年俸：590.0万（戦略610.0万／月50h固定残業込・賞与別）。2026/11福岡拠点拡張移転。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'EYSC公式', url: 'https://www.eysc.jp/' },
      { label: 'EYSC公式採用サイト', url: 'https://www.eysc.jp/recruit/' },
      { label: '官報決算公告（第28期 2026/6期）・OW（717人・927万）／OM（1,228人・1,002万）／LH（948万）' },
    ],
    unconfirmedItems: [
      '公式平均年収・公式全社平均年齢（非公開）',
      '2026年新卒の年間合計採用人数（4月入社164名＋秋入社枠未公表）',
      'ライトハウスの正確な単一回答者数',
    ],
  },

  'kpmg-consulting': {
    status: 'estimated',
    primarySalary: 1000,
    minSalary: 920,
    maxSalary: 1080,
    companyAvgAge: 37.0,
    companyAvgAgeNote: '37.0歳（公式採用サイト「数字で見るKPMGコンサルティング」公表値）',
    reviewEstSalary: 955,
    reviewAvgAge: 33.0,
    reviewSampleCount: 313,
    reviewSummary:
      'OpenWork 955万（33歳・313人）／OpenMoney 1,026万（32.2歳・744件・中央値約900万）／ライトハウス 951万（34.4歳・件数未確認）',
    estimationMethodShort: 'OW・LH・OM中央値＋公式37.0歳（中途78%）考慮',
    estimationMethodDetail:
      'OW 955万（33歳）を公式平均年齢37.0歳へ線形補間すると約1,017万円だが、中途比率78.1%（非若手中途含む）・OM中央値約900万（平均1,026万との差+126万は外れ値影響）・LH 951万を加味し、920〜1,080万円（代表値1,000万円）に保守抑制。',
    credibilityRank: '中',
    credibilitySummary:
      '公式平均年齢（37.0歳）が確認できた唯一のBig4だが、公式年収非公開・外れ値/職位差ありのため中評価',
    credibilityDetail:
      'KPMGジャパン／KPMGアドバイザリーHD傘下（2025/12設立）。公式採用サイトで2,447名（2026/7/1・中途78.1%）・平均年齢37.0歳を確認。単体売上高・公式平均年収は非公開です。',
    salaryByAge: {
      age25: 692,
      age30: 792,
      age35: 945,
      age40: 1124,
      age45: 1297,
      age50: 1441,
      basisNote: 'OpenWork（313人）全年代実測準拠。OM中央値約900万。',
    },
    corporateNote:
      '2025/12 KPMGアドバイザリーHD発足・2026/8「KPMG AiX」・2026/12「KPMG Cyber」新設。新卒標準年収（理論標準賞与＋月50h固定残業込）：学士644.2万／修士664.2万／戦略745.4万（※賞与別のD/E/Pと月額単純比較不可）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'KPMGジャパン公式', url: 'https://kpmg.com/jp/ja/about.html' },
      { label: 'KPMGコンサルティング公式採用', url: 'https://recruit.kpmg-consulting.jp/' },
      { label: 'KPMGアドバイザリーHD設立リリース', url: 'https://kpmg.com/jp/ja/home/media/press-releases/2025/11/kpmg-kah-establishment.html' },
      { label: 'OW（313人・955万）／OM（744件・1,026万）／LH（951万）' },
    ],
    unconfirmedItems: [
      '単体売上高・公式平均年収（非公開。DB売上1,480億円はあずさ監査法人参考値）',
      '賞与除外の月例初任給単体額（非公開）',
      'ライトハウスの回答者数・残業・有給数値',
    ],
  },

  'pwc-consulting': {
    status: 'estimated',
    primarySalary: 1040,
    minSalary: 960,
    maxSalary: 1120,
    companyAvgAge: null,
    companyAvgAgeNote: '未確認（非上場合同会社のため公式非公開・DB便宜表記33.0歳）',
    reviewEstSalary: 1020,
    reviewAvgAge: 32.0,
    reviewSampleCount: 951,
    reviewSummary:
      'OpenWork 1,020万（32歳・951人）／OpenMoney 1,083万（30.9歳・1,499件・中央値950万）／ライトハウス 980万（32.7歳・160人）',
    estimationMethodShort: '3媒体計2,610件収束＋外れ値インフレ抑制',
    estimationMethodDetail:
      'OW 1,020万・OM中央値950万・LH 980万と全指標でBig4首位。OM平均1,083万は上限6,500万等の外れ値により中央値比+133万高いため上限1,150万超へのインフレを避け、960〜1,120万円（代表値1,040万円）と保守的に推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary:
      '3媒体2,610件と豊富でBig4首位水準は明確だが、公式平均年齢非公開・職位差が大きいため参考幅',
    credibilityDetail:
      'PwC Japanグループの中核コンサル合同会社（戦略部門Strategy&を内包。M&A系のPwCアドバイザリー合同会社は別法人）。Associate平均749万〜Manager平均1,466万と急峻な昇給カーブが特徴です。',
    salaryByAge: {
      age25: 695,
      age30: 882,
      age35: 1090,
      age40: 1294,
      age45: 1465,
      age50: 1577,
      basisNote: 'OpenWork（951人）全年代実測準拠。OM中央値950万（Associate 749万 / SA 1,016万 / M 1,466万）。',
    },
    corporateNote:
      '2026/7/1社長交代（樋崎充氏）。PwC JapanグループFY26業務収益3,579億円（+16.0%・単体非公開）。新卒標準年俸：学士639.1万／修士661.7万（月30h固定残業込・業績賞与別）。単体人員約5,650名（参考：2026/10被保険者6,157人）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'PwCコンサルティング公式概要', url: 'https://www.pwc.com/jp/ja/about-us/member/consulting.html' },
      { label: 'PwC Japan アニュアルレビュー2026', url: 'https://www.pwc.com/jp/ja/about-us/annual-review.html' },
      { label: 'OW（951人・1,020万）／OM（1,499件・1,083万・中央値950万）／LH（160人・980万）' },
    ],
    unconfirmedItems: [
      '合同会社単体の売上高・公式平均年収・公式平均年齢（非公開）',
      '最新の新卒単体確定採用人数（外部推計300名前後）',
      'Strategy&新卒枠の公式固定年俸単体額',
    ],
  },

  // =========================================================================
  // 4軸拡充（国内SIer 6社・外資IT 6社・通信G 6社・金融本体IT 6社＝計24社）
  // 2026-12-26 調査・独立再検証完了
  // =========================================================================

  simplex: {
    status: 'official',
    officialSourceLabel: '2026年3月期有報「重要な子会社」シンプレクス(株)単体',
    primarySalary: 986,
    minSalary: 986,
    maxSalary: 986,
    companyAvgAge: 31.2,
    companyAvgAgeNote: '31.2歳（2026年3月期有報・シンプレクス(株)単体1,269名・勤続4.8年）',
    reviewEstSalary: 731,
    reviewAvgAge: 28.0,
    reviewSampleCount: 379,
    reviewSummary:
      'OpenWork 731万（28歳・379件）／OpenMoney 991〜992万（28.7歳・196件・中央値840〜845万）／ライトハウス 818万（30.4歳・50人）',
    estimationMethodShort: '有報「重要な子会社」シンプレクス(株)単体の公式値を採用',
    estimationMethodDetail:
      '東証プライム上場シンプレクスHDの2026年3月期有報「重要な子会社」欄に開示された事業会社単体9,860,362円（約986万円・31.2歳・1,269名）を採用。HD単体（146名・939万）とは明確に区別（連結参考：約993万）。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '東証プライム有報開示・事業会社単体1,269名・平均31.2歳',
    credibilityDetail:
      '31.2歳の若さで平均986万円という独立系SIer屈指の高報酬です。初任給月42.5万円は固定残業55h・深夜40h・休日20h込（＋賞与目安）。',
    salaryByAge: {
      age25: null,
      age30: 780,
      age35: 980,
      age40: 1180,
      age45: null,
      age50: null,
      basisNote: '公式31.2歳986万円およびOM中央値840万水準を踏まえた参考値。',
    },
    corporateNote:
      '東証プライム4373。2026/3期連結売上収益586.8億円。初任給月42.5万（固定残業55h・深夜40h・休日20h込）。公式全グループ残業33.7h・有給74.1%。',
    dataYear: '2026年3月期（有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'シンプレクスHD公式', url: 'https://www.simplex.holdings/' },
      { label: 'シンプレクス事業会社公式', url: 'https://www.simplex.inc/' },
      { label: 'OW（379件・731万）／OM（196件・992万・中央値845万）／LH（50人・818万）' },
    ],
    unconfirmedItems: ['年齢別公式モデル年収', '公式中央値'],
  },

  terrasky: {
    status: 'official',
    officialSourceLabel: '2026年2月期（第20期）有価証券報告書・単体',
    primarySalary: 660,
    minSalary: 660,
    maxSalary: 660,
    companyAvgAge: 35.3,
    companyAvgAgeNote: '35.3歳（2026年2月期有報・単体816名・勤続4.3年）',
    reviewEstSalary: 552,
    reviewAvgAge: 31.0,
    reviewSampleCount: 101,
    reviewSummary:
      'OpenWork 552万（101人）／OpenMoney 569万（29.0歳・57人・中央値570万）／ライトハウス 536万（31.8歳・39人）',
    estimationMethodShort: '有価証券報告書（第20期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年2月期（第20期）有価証券報告書の単体平均年間給与6,603,751円（約660万円・35.3歳・816名）を採用。前期646万円（35.2歳）から堅調に増加。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '東証プライム上場・2026年2月期有報660万円',
    credibilityDetail:
      '2024年4月にNTTデータと資本業務提携。初任給月33.5万円は「年俸制（定期賞与なし）・月30h固定残業代6.7万円込」である点に注意。',
    salaryByAge: {
      age25: 448,
      age30: 539,
      age35: 583,
      age40: 621,
      age45: null,
      age50: null,
      basisNote: 'OpenWork（101人）実測準拠。',
    },
    corporateNote:
      '東証プライム3915（連結1,608名・売上280.6億円）。2024/4 NTTデータと資本業務提携・2025/10キットアライブ子会社化。',
    dataYear: '2026年2月期（第20期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'テラスカイ公式', url: 'https://www.terrasky.co.jp/' },
      { label: 'OW（101人・552万）／OM（57人・569万・中央値570万）／LH（39人・536万）' },
    ],
    unconfirmedItems: ['公式有給取得率（OW参考79.5%）', '45歳以上の口コミデータ'],
  },

  classmethod: {
    status: 'official',
    officialSourceLabel: 'FY2026公式キャリア採用「待遇実績」（自己開示）',
    primarySalary: 964,
    minSalary: 964,
    maxSalary: 964,
    companyAvgAge: 38.6,
    companyAvgAgeNote: '約38.6歳（公式・主要媒体掲載値／年収集計母集団と同一かは未明記）',
    reviewEstSalary: 756,
    reviewAvgAge: 35.0,
    reviewSampleCount: 40,
    reviewSummary:
      'OpenWork 756万（約35歳）／OpenMoney 724万（32.6歳・40人・中央値750万）／ライトハウス 684万（34.3歳・13人）',
    estimationMethodShort: 'FY2026公式キャリア採用実績（平均964万・中央値929万）を採用',
    estimationMethodDetail:
      '公式サイト「待遇実績」にて公表されたFY2026実績（平均964万円・中央値929万円／前年FY2025：平均941万円・中央値911万円）を採用。除外条件は「試用期間中・在籍1年未満」のみで、職種除外のない賞与・報奨金込み全正社員実績。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '公式キャリア採用公開実績964万（※法定有報でなく自己開示・在籍1年未満除外）',
    credibilityDetail:
      '口コミ平均（684〜756万円）より高い理由は、業績連動の決算賞与拡大および過去投稿バイアスによるもの。法定有報ではない旨と対象除外条件に留意してください。',
    salaryByAge: {
      age25: null,
      age30: 681,
      age35: 800,
      age40: 971,
      age45: null,
      age50: null,
      basisNote: '公式キャリア別平均（アソシエイト34.0歳/681万・スペシャリスト39.7歳/971万等）参考。',
    },
    corporateNote:
      '非上場・自己資本経営。2026/6期売上1,145.5億円（+20.5%）・単体621名。2025年サイバーマトリックス買収。本体新卒初任給は非公開。',
    dataYear: 'FY2026（2026年6月期）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'クラスメソッド公式', url: 'https://classmethod.jp/' },
      { label: 'OW（756万）／OM（40人・724万・中央値750万）／LH（13人・684万）' },
    ],
    unconfirmedItems: ['法定有報値（非上場）', '本体新卒初任給・確定採用数', '964万が単体621名基準かグループ基準か'],
  },

  'ryobi-systems': {
    status: 'estimated',
    primarySalary: 560,
    minSalary: 500,
    maxSalary: 620,
    companyAvgAge: 40.6,
    companyAvgAgeNote: '約40.6歳（採用媒体掲載の企業提供データ・勤続14.9年）',
    reviewEstSalary: 524,
    reviewAvgAge: 32.0,
    reviewSampleCount: 74,
    reviewSummary:
      'OpenWork 524万（32歳・74人）／OpenMoney 570万（28.2歳・12人・中央値561万）／ライトハウス 477万（30.9歳・64人）',
    estimationMethodShort: '3媒体口コミ（477〜570万）＋平均年齢40.6歳差を加味',
    estimationMethodDetail:
      'OW 524万（32歳）・OM 570万（28.2歳・小標本）・LH 477万（30.9歳）に対し企業平均年齢は40.6歳と高いため、年齢構成差を加味し保守的に500〜620万円（代表値560万円）と推定。',
    credibilityRank: '中',
    credibilitySummary: '平均年齢40.6歳は媒体提供値で確認済、公式平均年収は非公開のため推定幅',
    credibilityDetail:
      '非上場・創業以来黒字継続の老舗独立系SIer。自治体・医療パッケージが強み。法定開示（自社HP直接公開）ではないため、厳格基準では参考幅として参照してください。',
    salaryByAge: {
      age25: 442,
      age30: 521,
      age35: 516,
      age40: 517,
      age45: 568,
      age50: null,
      basisNote: 'OpenWork（74人）実測準拠。LHは35〜39歳578万。',
    },
    corporateNote:
      '非上場（両備グループ中核）。2025年度連結売上441.8億円（単体404.6億円）・単体1,741名。2025/1マックスシステム吸収合併・2026/7 APT子会社化。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-26',
    sources: [
      { label: '両備システムズ公式', url: 'https://www.ryobi.co.jp/' },
      { label: 'OW（74人・524万）／OM（12人・570万）／LH（64人・477万）' },
    ],
    unconfirmedItems: ['公式平均年収（非公開）', '50歳以上の口コミデータ', '新卒採用実績確定数'],
  },

  'kobelco-sys': {
    status: 'estimated',
    primarySalary: 660,
    minSalary: 600,
    maxSalary: 740,
    companyAvgAge: 42.2,
    companyAvgAgeNote: '42.2歳（2025年12月末・採用媒体掲載値・勤続14.0年）',
    reviewEstSalary: 616,
    reviewAvgAge: 33.0,
    reviewSampleCount: 125,
    reviewSummary:
      'OpenWork 616万（33歳・125人）／OpenMoney 630万（30.0歳・中央値610万）／ライトハウス 約600万前後',
    estimationMethodShort: 'OW・OM（616〜630万・30〜33歳）＋平均年齢42.2歳差を加味',
    estimationMethodDetail:
      'OW 616万（33歳・125人）・OM 630万（30歳・中央値610万）に対し平均年齢42.2歳（G7〜G1グレード制、課長級G3以上で900万+）を踏まえ、保守的に600〜740万円（代表値660万円）と推定。',
    credibilityRank: '中',
    credibilitySummary: '平均年齢42.2歳は媒体掲載値で確認済・OW125人と母数良好だが公式年収非公開',
    credibilityDetail:
      '日本IBM（51%）×神戸製鋼所（49%）の合弁ユーザー系SIer。非上場のため公式平均年収は非公開です。',
    salaryByAge: {
      age25: 430,
      age30: 560,
      age35: 670,
      age40: 765,
      age45: 855,
      age50: 910,
      basisNote: 'OW/OM口コミ統合目安。課長級（G3以上）で900万円超。',
    },
    corporateNote:
      '非上場合弁。2025年度売上577億円・単体1,341名（2026/4）。2027年卒予定大卒初任給28.5万（東京+2万・固定残業なし）・独身寮/住宅手当あり。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'コベルコシステム公式', url: 'https://www.kobelcosys.co.jp/' },
      { label: 'OW（125人・616万）／OM（630万・中央値610万）／LH（約600万）' },
    ],
    unconfirmedItems: ['公式平均年収（非公開）', '自社HP上での平均年齢42.2歳直接記載', 'OpenMoney・Lighthouse回答者数'],
  },

  iwi: {
    status: 'official',
    officialSourceLabel: '2026年6月期有価証券報告書・単体（TOB進行中）',
    primarySalary: 742,
    minSalary: 742,
    maxSalary: 742,
    companyAvgAge: 38.9,
    companyAvgAgeNote: '38.9歳（2026年6月期有報・単体534名・勤続10.6年）',
    reviewEstSalary: 721,
    reviewAvgAge: 35.0,
    reviewSampleCount: 28,
    reviewSummary:
      'OpenWork 721万（35歳・28人）／OpenMoney 632万（30.3歳・少数）／ライトハウス 550〜730万前後',
    estimationMethodShort: '有価証券報告書（2026年6月期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年6月期有価証券報告書の単体平均年間給与7,417千円（約742万円・38.9歳・534名）を採用（前期2025/6期：7,249千円・39.2歳）。末尾円単位（578円）はEDINET原本照合推奨。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '東証プライム上場・2026年6月期有報742万円（※2026/12/15 TISI TOB発表）',
    credibilityDetail:
      'カード決済・不正検知で国内圧倒的シェア。2026年12月15日にTISI株式会社（旧TIS＋インテック）が完全子会社化TOBを発表（〜2027/2/2）。',
    salaryByAge: {
      age25: 475,
      age30: 650,
      age35: 725,
      age40: 800,
      age45: 925,
      age50: 950,
      basisNote: '口コミおよび公式742万（38.9歳）との整合レンジ目安。',
    },
    corporateNote:
      '東証プライム4847（DNP50.73%）。2026/12/15 TISIによるTOB発表（3,623円・完全子会社化・上場廃止予定）。売上172.5億円。初任給27.7万円（固定残業なし）。',
    dataYear: '2026年6月期（有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'IWI公式', url: 'https://www.iwi.co.jp/' },
      { label: 'TISI公式（TOB買付者）', url: 'https://www.tisi.jp/' },
      { label: 'OW（28人・721万）／OM（632万）' },
    ],
    unconfirmedItems: ['有報の1,000円未満端数原本照合', 'TOB成立後の新処遇・人事制度'],
  },

  'oracle-japan': {
    status: 'official',
    officialSourceLabel: '2026年5月期（第41期）有価証券報告書・単体',
    primarySalary: 1298,
    minSalary: 1298,
    maxSalary: 1298,
    companyAvgAge: 45.3,
    companyAvgAgeNote: '45.3歳（2026年5月期有報・単体2,097名・勤続11.6年）',
    reviewEstSalary: 947,
    reviewAvgAge: 38.0,
    reviewSampleCount: 590,
    reviewSummary:
      'OpenWork 947万（38歳・590人）／OpenMoney 979万（34.0歳・中央値900万）／ライトハウス 910〜950万前後',
    estimationMethodShort: '有価証券報告書（第41期・単体）公式値を採用',
    estimationMethodDetail:
      '東証スタンダード上場の2026年5月期（第41期・2026/8/21提出）有報単体平均年間給与12,982,722円（約1,298万円・45.3歳・2,097名）を採用。前期1,259万円から+39万円。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '東証スタンダード上場・2026年5月期有報1,298万円（1,400万円未満確認済）',
    credibilityDetail:
      '外資系ITでは極めて貴重な上場・有報開示企業。平均年齢45.3歳・営業/コンサルインセンティブ含むため、若手・口コミ平均（947万）とは差があります。',
    salaryByAge: {
      age25: 575,
      age30: 724,
      age35: 833,
      age40: 938,
      age45: 1063,
      age50: 1207,
      basisNote: 'OpenWork（590人）統計推定準拠。上位職/営業インセンティブで大きく上振れ。',
    },
    corporateNote:
      '東証スタンダード4716（2026/5期単体売上2,850.7億円・+8.2%）。2024/4日本へ10年80億ドル投資発表。年俸制（大卒約464万目安・固定残業/裁量労働注意）。',
    dataYear: '2026年5月期（第41期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: '日本オラクル公式', url: 'https://www.oracle.com/jp/' },
      { label: 'OW（590人・947万）／OM（979万・中央値900万）' },
    ],
    unconfirmedItems: ['公式残業時間・有給取得率（OW参考23.6h・66.7%）', '職種別の新卒固定残業適用条件'],
  },

  'sap-japan': {
    status: 'estimated',
    primarySalary: 1100,
    minSalary: 980,
    maxSalary: 1220,
    companyAvgAge: null,
    companyAvgAgeNote: '未確認（外資非上場のため公式非公開・OW回答平均40歳）',
    reviewEstSalary: 1193,
    reviewAvgAge: 40.0,
    reviewSampleCount: 208,
    reviewSummary:
      'OpenWork 1,193万（40歳・208人）／OpenMoney 1,192万（33.6歳・159人・中央値1,100万）／ライトハウス 990〜1,190万',
    estimationMethodShort: 'OM中央値1,100万を軸に営業インセンティブ偏りを補正',
    estimationMethodDetail:
      'OW 1,193万・OM 1,192万はいずれも営業職平均（約1,370万）に引き上げられているため、OM中央値1,100万円を軸に保守的に980〜1,220万円（代表値1,100万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary: 'OW・OMで母数良好（367件）だが、公式平均年齢非公開・営業インセンティブ偏りあり',
    credibilityDetail:
      'ドイツSAP SE 100%子会社（非上場）。平均1,100万台は1,400万円未満ですが、営業職平均は約1,370万円・上位グレードRSU含めレンジは広いです。',
    salaryByAge: {
      age25: 742,
      age30: 949,
      age35: 1042,
      age40: 1148,
      age45: 1209,
      age50: 1295,
      basisNote: 'OpenWork（208人）予測モデル準拠。',
    },
    corporateNote:
      '外資非上場（1,689名［2026/11］）。2025年日本市場総売上15.69億ユーロ（+17%）。2026/4/1社長交代（堀川嘉朗氏）。年俸制（月30h固定残業含む例あり）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'SAPジャパン公式', url: 'https://www.sap.com/japan/' },
      { label: 'OW（208人・1,193万）／OM（159人・1,192万・中央値1,100万）' },
    ],
    unconfirmedItems: ['公式平均年収・公式平均年齢・円建て単体売上（非公開）', '公式新卒初任給確定額'],
  },

  'infosys-japan': {
    status: 'estimated',
    primarySalary: 700,
    minSalary: 620,
    maxSalary: 780,
    companyAvgAge: null,
    companyAvgAgeNote: '未確認（外国会社日本支店のため非公開・OW回答平均35歳）',
    reviewEstSalary: 725,
    reviewAvgAge: 35.0,
    reviewSampleCount: 50,
    reviewSummary:
      'OpenWork 725万（35歳・50人）／OpenMoney 674万（34.4歳・13件）／ライトハウス 明確な集計値未確認',
    estimationMethodShort: 'OW 725万（50人）・OM 674万（13件）収束レンジ',
    estimationMethodDetail:
      'OW 725万（50人）とOM 674万（13件）の中間帯を軸に、日本支店・外資オファー幅を考慮して620〜780万円（代表値700万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary: '公式年収・平均年齢非公開かつ口コミ小標本（計63件）のため参考幅',
    credibilityDetail:
      '「インフォシス・ジャパン株式会社」ではなく、インド本社Infosys Limitedの「外国会社日本支店」です。グローバル売上（約201.6億ドル）と混同しないよう注意。',
    salaryByAge: {
      age25: 475,
      age30: 528,
      age35: 728,
      age40: 941,
      age45: null,
      age50: null,
      basisNote: 'OpenWork（50人）推定準拠。コンサル786万・SE 733万・アソシエイト495万。',
    },
    corporateNote:
      '外国会社日本支店（NYSE: INFY・約1,500名［インド側含む］）。新卒アソシエイト年俸420万＋入社ボーナス30万（一時金別）。OW残業9.3h・有給85.3%。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'インフォシス公式', url: 'https://www.infosys.com/ja-jp/' },
      { label: 'OW（50人・725万）／OM（13件・674万）' },
    ],
    unconfirmedItems: ['日本支店単体の売上・公式年収・平均年齢', '確定新卒採用人数'],
  },

  'wipro-japan': {
    status: 'estimated',
    primarySalary: 740,
    minSalary: 650,
    maxSalary: 830,
    companyAvgAge: null,
    companyAvgAgeNote: '未確認（外資非上場のため非公開・OW回答平均40歳）',
    reviewEstSalary: 769,
    reviewAvgAge: 40.0,
    reviewSampleCount: 21,
    reviewSummary:
      'OpenWork 769万（40歳・21人）／ライトハウス 740万（件数未確認）／OpenMoney 集計未確認',
    estimationMethodShort: 'OW 769万（21人）・LH 740万を軸に小標本補正',
    estimationMethodDetail:
      'OW母数が21人と少ないためLH 740万円寄りに保守化し、中途オファー依存の幅を踏まえ650〜830万円（代表値740万円）と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary: '公式年収・平均年齢非公開かつ口コミ小標本のため参考幅',
    credibilityDetail:
      'インド大手Wipro Limited（NYSE: WIT）の日本法人（別途「ウィプロ・リミテッド日本支店」登記も並存）。中途・バイリンガル個別採用が中心です。',
    salaryByAge: {
      age25: null,
      age30: 650,
      age35: 720,
      age40: 780,
      age45: null,
      age50: null,
      basisNote: '個別事例・OW/LH水準からの参考帯（公式カーブなし）。',
    },
    corporateNote:
      '外資非上場日本法人（横浜本社・グローバルFY26 ITサービス約105億ドル）。単体売上・新卒初任給・採用数は非公開。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'ウィプロ公式', url: 'https://www.wipro.com/ja-JP/' },
      { label: 'OW（21人・769万）／LH（740万）' },
    ],
    unconfirmedItems: ['日本単体売上・公式年収・平均年齢・確定社員数', '公式初任給・新卒枠'],
  },

  'hcl-japan': {
    status: 'estimated',
    primarySalary: 810,
    minSalary: 700,
    maxSalary: 930,
    companyAvgAge: null,
    companyAvgAgeNote: '未確認（外資非上場のため非公開・OW回答平均43歳）',
    reviewEstSalary: 811,
    reviewAvgAge: 43.0,
    reviewSampleCount: 35,
    reviewSummary:
      'OpenWork 811万（43歳・35人）／OpenMoney 1,188万（36.5歳・16件・中央値963万 ※極少上振れ偏り）／LH 未確認',
    estimationMethodShort: 'OW 811万（35人）を主軸（OM極少上振れ除外）',
    estimationMethodDetail:
      'OpenMoney平均1,188万円（16件・中央値963万）は上限3,000万円等の極少標本による右裾偏りが強いため、OW 811万円（35人・43歳）を主軸に700〜930万円（代表値810万円）と保守的に推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary: '公式年収・平均年齢非公開かつ小標本（計51件・OM乖離大）のため参考幅',
    credibilityDetail:
      'インド大手HCLTechの日本法人（約750名・赤坂）。別企業「株式会社エイチ・エル・シー（HLC）」と混同しないよう注意。',
    salaryByAge: {
      age25: null,
      age30: 603,
      age35: 765,
      age40: 819,
      age45: 769,
      age50: 741,
      basisNote: 'OpenWork（35人）推定準拠。小標本のため揺れあり。',
    },
    corporateNote:
      '外資非上場日本法人（約750名・グローバルFY26売上約146.6億ドル）。OW残業11.9h。中途即戦力中心。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'HCLTech公式', url: 'https://www.hcltech.com/ja' },
      { label: 'OW（35人・811万）／OM（16件・1,188万・中央値963万）' },
    ],
    unconfirmedItems: ['日本単体売上・公式年収・平均年齢', '公式初任給・新卒枠'],
  },

  'dell-japan': {
    status: 'estimated',
    primarySalary: 850,
    minSalary: 750,
    maxSalary: 960,
    companyAvgAge: null,
    companyAvgAgeNote: '未確認（外資非上場のため非公開・OW回答平均37歳）',
    reviewEstSalary: 908,
    reviewAvgAge: 37.0,
    reviewSampleCount: 585,
    reviewSummary:
      'OpenWork 908万（37歳・585人）／OpenMoney 868万（32.5歳・中央値750万）／ライトハウス 823万（38.0歳）',
    estimationMethodShort: '3媒体（823〜908万・中央値750万）＋営業上振れ抑制',
    estimationMethodDetail:
      'OW 908万（585人）・OM 868万（中央値750万）・LH 823万から、営業インセンティブによる平均押上げを抑え、750〜960万円（代表値850万円）と保守的に推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary: '口コミ母数は豊富（OW585人）だが、公式平均年齢非公開・職種差ありのため参考幅',
    credibilityDetail:
      '旧デルと旧EMCジャパン統合法人。2026年1月期（第38期官報）日本法人単体売上4,984億円。2025年3月〜原則週5日出社義務化（RTO）へ転換済。',
    salaryByAge: {
      age25: 515,
      age30: 622,
      age35: 762,
      age40: 920,
      age45: 1082,
      age50: 1248,
      basisNote: 'OpenWork（585人）統計推定準拠（OM ITエンジニア735万 vs 企画マーケ1,025万）。',
    },
    corporateNote:
      '外資非上場（官報2026/1期単体売上4,984億2,700万・純利益55.9億）。2025/3〜原則週5出社RTO。新卒約31名（2026年卒）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'デル・テクノロジーズ公式', url: 'https://www.dell.com/ja-jp' },
      { label: '官報決算公告（第38期 2026/1期）・OW（585人・908万）／OM（868万・中央値750万）／LH（823万）' },
    ],
    unconfirmedItems: ['公式平均年収・公式平均年齢（非公開）', 'OM/LHの正確な単一回答者数'],
  },

  'ntt-docomo-business': {
    status: 'estimated',
    primarySalary: 710,
    minSalary: 680,
    maxSalary: 850,
    companyAvgAge: 43.0,
    companyAvgAgeNote: '約42.8〜43.5歳（ntt.com ESGデータ確認済）',
    reviewEstSalary: 706,
    reviewAvgAge: 34.0,
    reviewSampleCount: 692,
    reviewSummary:
      'OpenWork 706万（34歳・692人）／OpenMoney 700〜712万（29.9歳・約410件・中央値688万）／ライトハウス 689万（35.4歳・126人）',
    estimationMethodShort: '3媒体計1,228件（689〜712万）＋公式年齢差（約43歳）考慮',
    estimationMethodDetail:
      '3媒体が689〜712万円に綺麗に収束。二次媒体で過去サステナ報告由来「849万円（42.8歳）」の引用もあるが一次PDF未直確認のため確定公式値とせず、上限850万円の参考幅（680〜850万円・代表710万円）と慎重設定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary: '口コミ1,228件と豊富だが、公式平均年齢43歳と口コミ34歳の差・849万一次未直確認のため参考幅',
    credibilityDetail:
      '2025年7月1日付で旧NTTコミュニケーションズから社名変更。親会社NTT持株単体（1,056万）やNTTドコモ本体とは別法人です。',
    salaryByAge: {
      age25: 487,
      age30: 643,
      age35: 757,
      age40: 845,
      age45: 922,
      age50: 976,
      basisNote: 'OpenWork（692人）統計推定準拠（SE 680万 / 企画・PM 781万）。',
    },
    corporateNote:
      '2025/7/1旧NTT Comから社名変更。2026/3期営業収益約1兆2,495億円・純利益1,121億円・単独9,150名。初任給34.2万（住宅補助4.2万込・固定残業なし）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'NTTドコモビジネス公式', url: 'https://www.ntt.com/' },
      { label: 'OW（692人・706万）／OM（約410件・700〜712万）／LH（126人・689万）' },
    ],
    unconfirmedItems: ['「849万円」の現行公式一次PDF直確認', 'ドコモグループ統合採用における単体新卒人数'],
  },

  'ntt-docomo-business-x': {
    status: 'estimated',
    primarySalary: 675,
    minSalary: 620,
    maxSalary: 740,
    companyAvgAge: 39.0,
    companyAvgAgeNote: '約39.0歳（公式採用・2026/4、別媒体39.9歳）',
    reviewEstSalary: 671,
    reviewAvgAge: 39.0,
    reviewSampleCount: 30,
    reviewSummary:
      'OpenWork 671万（39歳・30人）／OpenMoney 799万（34.4歳・5件極少・中央値733万）／LH 未確認',
    estimationMethodShort: 'OW 671万（回答平均39歳＝公式39歳一致）主軸',
    estimationMethodDetail:
      'OW平均671万円（30人）は回答平均39歳が公式平均年齢（約39歳）と完全一致しているため極めて整合的。OM 799万（5件）は極少上振れとして除外し、620〜740万円（代表値675万円）と推定。',
    credibilityRank: '中',
    credibilitySummary: '公式平均年齢（約39歳）とOW回答年齢が一致するが、母数30件とやや少なめ',
    credibilityDetail:
      '2026年1月1日付で旧NTTコム オンラインから社名変更。NTTドコモビジネス100%子会社（244名・売上178.3億円）。',
    salaryByAge: {
      age25: null,
      age30: 589,
      age35: 603,
      age40: 611,
      age45: 706,
      age50: null,
      basisNote: 'OpenWork（30人）実測準拠（コンサル738万 / 営業690万 / SE 618万）。',
    },
    corporateNote:
      '2026/1/1社名変更。2026/3期売上178.3億円・244名。2026年新卒入社6名・初任給27.4万（固定残業なし）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'NTTドコモビジネスX公式', url: 'https://www.nttcoms.com/' },
      { label: 'OW（30人・671万）／OM（5件・799万）' },
    ],
    unconfirmedItems: ['公式平均年収（非公開）', 'Lighthouse集計データ'],
  },

  lac: {
    status: 'official',
    officialSourceLabel: '2024年3月期（第17期・上場廃止前最終有報）単体',
    primarySalary: 667,
    minSalary: 650,
    maxSalary: 700,
    companyAvgAge: 40.6,
    companyAvgAgeNote: '40.6歳（2024年3月期最終有報・単体1,698名・勤続12.0年）',
    reviewEstSalary: 566,
    reviewAvgAge: 33.0,
    reviewSampleCount: 117,
    reviewSummary:
      'OpenWork 566万（33歳・117人）／OpenMoney 597万（32.1歳・43件）／ライトハウス 542万（36.2歳・65人）',
    estimationMethodShort: '上場廃止前の最終有報（2024年3月期・単体）公式値を採用',
    estimationMethodDetail:
      '2025年2月25日上場廃止（KDDI完全子会社化）前の最終有報（2024年3月期・第17期）単体平均年間給与6,665,005円（約667万円・40.6歳・1,698名）を採用。以降の有報更新なし。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '最終上場有報667万円（2024/3期・※2025/2/25 KDDI完全子会社化で上場廃止済）',
    credibilityDetail:
      'サイバーセキュリティ国内パイオニア。2026年3月期連結売上628億円へ成長中。今後KDDIグループ処遇統合の可能性に留意。',
    salaryByAge: {
      age25: 434,
      age30: 506,
      age35: 596,
      age40: 666,
      age45: 702,
      age50: 732,
      basisNote: 'OpenWork（117人）実測準拠。',
    },
    corporateNote:
      '2025/2/25上場廃止（旧コード3857）・KDDI 100%完全子会社。2026/3期連結売上628億円・連結2,467名。公式残業10.9h。年俸440万（固定残業29h・前払退職金込）。',
    dataYear: '2024年3月期（最終有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'ラック公式', url: 'https://www.lac.co.jp/' },
      { label: 'KDDI公式', url: 'https://www.kddi.com/' },
      { label: 'OW（117人・566万）／OM（43件・597万）／LH（65人・542万）' },
    ],
    unconfirmedItems: ['2025/3期以降の単体公式平均年収（上場廃止により非公開）'],
  },

  'kddi-iret': {
    status: 'estimated',
    primarySalary: 615,
    minSalary: 550,
    maxSalary: 680,
    companyAvgAge: 34.8,
    companyAvgAgeNote: '34.8歳（公式採用データ・マイナビ34.4歳）',
    reviewEstSalary: 550,
    reviewAvgAge: 33.0,
    reviewSampleCount: 73,
    reviewSummary:
      'OpenWork 550万（33歳・73人）／OpenMoney 664万（65〜79人）／ライトハウス 617万（35.4歳）',
    estimationMethodShort: '3媒体（550〜664万）統合・合併直後レンジ',
    estimationMethodDetail:
      'OW 550万（33歳）・OM 664万・LH 617万（35.4歳）はほぼ公式平均年齢（34.8歳）帯。ただし大半が2026年4月合併前の旧アイレット実績のため550〜680万円（代表615万円）と推定。',
    credibilityRank: '中',
    credibilitySummary: '公式平均年齢34.8歳と口コミ年齢が近接するが、2026/4統合直後のため中評価',
    credibilityDetail:
      '2026年4月1日付でKDDH吸収合併・KDDI一部機能統合により「KDDIアイレット」へ商号変更。今後の処遇上振れ可能性があります。',
    salaryByAge: {
      age25: 464,
      age30: 527,
      age35: 567,
      age40: 607,
      age45: null,
      age50: null,
      basisNote: 'OpenWork（73人）実測準拠（合併前の旧アイレット実績含む）。',
    },
    corporateNote:
      '2026/4/1 KDDH吸収合併・商号変更（KDDI 100%）。2026/3期売上707.1億円・1,915名（2026/10末）。リモート率83.4%・有給72.7%。初任給30万（在宅2万＋固定40h等込）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'KDDIアイレット公式', url: 'https://www.iret.co.jp/' },
      { label: 'OW（73人・550万）／OM（65〜79人・664万）／LH（617万）' },
    ],
    unconfirmedItems: ['公式平均年収（非公開）', '2026/4合併・機能統合後の最新給与水準'],
  },

  kag: {
    status: 'estimated',
    primarySalary: 720,
    minSalary: 550,
    maxSalary: 950,
    companyAvgAge: 33.0,
    companyAvgAgeNote: '33.0歳（公式2025/10データ・アカリク33.7歳）',
    reviewEstSalary: null,
    reviewAvgAge: null,
    reviewSampleCount: 0,
    reviewSummary: '設立4年目のためOW・OM・LHともに統計集計データが極少・非表示',
    estimationMethodShort: '公式中途求人レンジ・給与体系構成から広幅参考推定',
    estimationMethodDetail:
      'KDDI出向約33%・中途約50%・新卒約17%で構成され給与体系が混在。公式求人レンジ（一般500〜1,100万 / PM 700〜1,150万 / 管理職1,200〜1,900万）を踏まえ、広い参考幅550〜950万円（代表値720万円）を設定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary: '設立2022年で公式年収非公開・口コミ母数極少のため極めて広い参考幅',
    credibilityDetail:
      '公式略称は「KAG」（KADではない）。KDDIアイレット100%子会社。高輪ゲートウェイシティへ2025年10月移転。',
    salaryByAge: {
      age25: null,
      age30: 680,
      age35: 800,
      age40: 920,
      age45: null,
      age50: null,
      basisNote: '中途求人・初任給30万円〜からの概算参考値（口コミ統計なし）。',
    },
    corporateNote:
      '2022/5設立（公式2025/10：252名・33.0歳／最新採用媒体：318名）。2026/3期官報純利益4.54億円（売上非公開）。フルリモート・副業可。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'KDDIアジャイル開発センター公式', url: 'https://kddi-agile.com/' },
      { label: '官報決算公告（第4期純利益4.54億円）・OW（残業32.9h/有給87.1%）' },
    ],
    unconfirmedItems: ['公式平均年収・単体売上高（非公開）', '口コミ統計平均・年齢別実測データ'],
  },

  qtnet: {
    status: 'estimated',
    primarySalary: 590,
    minSalary: 520,
    maxSalary: 680,
    companyAvgAge: 39.7,
    companyAvgAgeNote: '約39.7歳（公式データ・正社員のみ38.3歳）',
    reviewEstSalary: 514,
    reviewAvgAge: 31.0,
    reviewSampleCount: 26,
    reviewSummary:
      'OpenWork 514万（31歳・26人）／ライトハウス 551万（34.6歳・20人）※OM 658万(5件)は未裏取り参考外',
    estimationMethodShort: 'OW・LH（514〜551万・31〜35歳）＋公式39.7歳差を考慮',
    estimationMethodDetail:
      'OW 514万（31歳・26件）・LH 551万（34.6歳・20件）と公式平均年齢（38.3〜39.7歳）の間に+4〜8歳の年齢差があるため、520〜680万円（代表値590万円）の参考幅と推定。',
    credibilityRank: '低（参考幅）',
    credibilitySummary: '公式平均年齢は確定も、口コミ母数極少（計46件）かつ年齢差大のため参考幅',
    credibilityDetail:
      '親会社・九州電力が2026年10月1日にキューデンHD（642A）へ移行。九州地域インフラの圧倒的安定性と年間休日132日が特徴です。',
    salaryByAge: {
      age25: null,
      age30: 500,
      age35: 560,
      age40: 620,
      age45: null,
      age50: null,
      basisNote: 'OW/LH水準および公式39.7歳からの概算参考値。',
    },
    corporateNote:
      '非上場（キューデンHD傘下）。2026/3期官報売上760.9億円（+4.0%）・営業益65.2億。公式残業18.6h・年間休日132日・福岡独身寮完備。2026/4戦国吸収合併。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'QTnet公式', url: 'https://www.qtnet.co.jp/' },
      { label: '官報決算公告（第39期 2026/3期）・OW（26人・514万）／LH（20人・551万）' },
    ],
    unconfirmedItems: ['公式平均年収（非公開）', 'OpenMoney値の一次裏取り'],
  },

  'mufg-bank': {
    status: 'official',
    officialSourceLabel: '2026年3月期（第21期）銀行単体有価証券報告書',
    primarySalary: 914,
    minSalary: 880,
    maxSalary: 950,
    companyAvgAge: 40.1,
    companyAvgAgeNote: '40.1歳（2026年3月期銀行単体有報・31,691名・勤続15.8年）',
    reviewEstSalary: 801,
    reviewAvgAge: 33.0,
    reviewSampleCount: 1906,
    reviewSummary:
      'OpenWork 801万（33歳・1,906人）／OpenMoney 910万（31.2歳・約1,000件・中央値940〜950万）／ライトハウス 780万（37.2歳・867人）',
    estimationMethodShort: '銀行単体有報（第21期）公式値を採用（持株会社と分離）',
    estimationMethodDetail:
      '事業会社「三菱UFJ銀行」単体の2026年3月期有報平均年間給与9,143千円（約914万円・40.1歳・31,691名）を採用。持株会社MUFG単体（1,170.2万円・3,637名）とは厳密に区別。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '2026年3月期銀行単体有報914.3万円（MUFG持株単体1,170.2万円と区別済）',
    credibilityDetail:
      '前期856.0万円から+58.3万円の大幅上昇。公式健康経営データで残業19.2時間・有給82.6%。',
    salaryByAge: {
      age25: 471,
      age30: 677,
      age35: 829,
      age40: 968,
      age45: 1132,
      age50: null,
      basisNote: 'OpenWork（1,906人）実測準拠。全職種混合のため総合職/IT職は上振れ傾向。',
    },
    corporateNote:
      '単体経常収益7兆7,659億円。2026/4新社屋「MUFG本館」着工。初任給大卒30万/院31万/博33万。',
    dataYear: '2026年3月期（第21期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: '三菱UFJ銀行公式', url: 'https://www.bk.mufg.jp/' },
      { label: 'OW（1,906人・801万）／OM（約1,000件・910万）／LH（867人・780万）' },
    ],
    unconfirmedItems: ['システム・デジタルコース単独の採用人数・職種別公式年収'],
  },

  smbc: {
    status: 'official',
    officialSourceLabel: '2026年3月期（第23期）銀行単体有価証券報告書',
    primarySalary: 934,
    minSalary: 900,
    maxSalary: 970,
    companyAvgAge: 41.2,
    companyAvgAgeNote: '41.2歳（2026年3月期銀行単体有報・28,030名・勤続17.5年）',
    reviewEstSalary: 773,
    reviewAvgAge: 31.0,
    reviewSampleCount: 1992,
    reviewSummary:
      'OpenWork 773万（31歳・1,992人）／OpenMoney 925万（30.7歳・1,100件超・中央値840万）／ライトハウス 704万（34.2歳・847人）',
    estimationMethodShort: '銀行単体有報（第23期）公式値を採用（持株会社と分離）',
    estimationMethodDetail:
      '事業会社「三井住友銀行」単体の2026年3月期有報平均年間給与9,338千円（約934万円・41.2歳・28,030名）を採用。持株会社SMFG単体（1,180.3万円・1,678名）とは厳密に区別。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '2026年3月期銀行単体有報933.8万円（3メガ単体首位・SMFG持株と区別済）',
    credibilityDetail:
      '前期891.6万円から+42.2万円伸長。公式残業13.2〜13.3時間・有給取得率95.5%（平均19.1日）。',
    salaryByAge: {
      age25: 492,
      age30: 711,
      age35: 884,
      age40: 993,
      age45: 1068,
      age50: null,
      basisNote: 'OpenWork（1,992人）実測準拠。',
    },
    corporateNote:
      '単体経常収益7兆3,780億円。Olive・Trunk等デジタル戦略推進。初任給30万円（大卒・院卒共通）。新卒全体658名（2026/4）。',
    dataYear: '2026年3月期（第23期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: '三井住友銀行公式', url: 'https://www.smbc.co.jp/' },
      { label: 'OW（1,992人・773万）／OM（1,100件超・925万・中央値840万）／LH（847人・704万）' },
    ],
    unconfirmedItems: ['IT・デジタルコース単独の確定採用人数・職種別公式年収'],
  },

  'mizuho-bank': {
    status: 'official',
    officialSourceLabel: '2026年3月期（第24期）銀行単体有報（MHRT合併前）',
    primarySalary: 870,
    minSalary: 840,
    maxSalary: 910,
    companyAvgAge: 40.7,
    companyAvgAgeNote: '40.7歳（2026年3月期銀行単体有報・23,356名 ※一部二次記事41.6歳は誤記）',
    reviewEstSalary: 734,
    reviewAvgAge: 32.0,
    reviewSampleCount: 2264,
    reviewSummary:
      'OpenWork 734万（32歳・2,264人）／OpenMoney 861万（30.6歳・1,082人・中央値800万）／ライトハウス 683万（34.7歳）',
    estimationMethodShort: '銀行単体有報（第24期）公式値を採用（持株会社と分離）',
    estimationMethodDetail:
      '事業会社「みずほ銀行」単体の2026年3月期有報平均年間給与8,701千円（約870万円・40.7歳・23,356名）を採用。持株会社みずほFG単体（1,166.5万円・2,867名）とは厳密に区別。※2026/4/1 MHRT吸収合併前の3/31基準値。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '2026年3月期銀行単体有報870.1万円（※4/1 MHRT吸収合併前・FG単体と区別済）',
    credibilityDetail:
      '2026年4月1日付でみずほリサーチ＆テクノロジーズ（MHRT）を吸収合併し、銀行本体で開発・AI研究・金融工学を統合推進。',
    salaryByAge: {
      age25: 455,
      age30: 658,
      age35: 836,
      age40: 980,
      age45: 1090,
      age50: 1161,
      basisNote: 'OpenWork（2,264人）実測準拠。',
    },
    corporateNote:
      '2026/4/1 MHRTを吸収合併。単体経常収益6兆3,795億円。公式残業20.1h・有給90.3%。初任給大卒28万/院30万/博38万。',
    dataYear: '2026年3月期（第24期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'みずほ銀行公式', url: 'https://www.mizuhobank.co.jp/' },
      { label: 'みずほFG公式', url: 'https://www.mizuho-fg.co.jp/' },
      { label: 'OW（2,264人・734万）／OM（1,082人・861万・中央値800万）／LH（683万）' },
    ],
    unconfirmedItems: ['2026/4/1 MHRT吸収合併後の最新平均年収・平均年齢', 'IT/ATコース単独採用数'],
  },

  'tokiomarine-nichido': {
    status: 'official',
    officialSourceLabel: '2026年3月期（第83期）単体有価証券報告書',
    primarySalary: 906,
    minSalary: 870,
    maxSalary: 950,
    companyAvgAge: 42.6,
    companyAvgAgeNote: '42.6歳（2026年3月期単体有報・16,064名・勤続13.1年）',
    reviewEstSalary: 744,
    reviewAvgAge: 31.0,
    reviewSampleCount: 1270,
    reviewSummary:
      'OpenWork 744万（31歳・1,270人）／OpenMoney 930万（30.1歳・573人・中央値900万）／ライトハウス 600〜670万台',
    estimationMethodShort: '事業会社単体有報（第83期）公式値を採用（HD単体と分離）',
    estimationMethodDetail:
      '事業会社「東京海上日動火災保険」単体の2026年3月期有報平均年間給与9,059,913円（約906万円・42.6歳・16,064名）を採用。持株会社東京海上HD単体（1,487万円・1,339名）とは厳密に区別。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '2026年3月期単体有報906.0万円（HD単体1,487万円と厳密に区別済）',
    credibilityDetail:
      '2026年4月人事制度改定で総合職とエリア総合職を一本化し、毎年の同意に基づく転勤制へ移行。公式有給取得率82.7〜86.2%。',
    salaryByAge: {
      age25: 502,
      age30: 689,
      age35: 834,
      age40: 921,
      age45: 968,
      age50: 1012,
      basisNote: 'OpenWork（1,270人）実測準拠。',
    },
    corporateNote:
      '単体正味収入保険料2兆5,964億円。2026/4人事改定（大卒29.4万/院31.2万）。SPEC-IT戦略コースは首都圏本拠地・同意転勤制。',
    dataYear: '2026年3月期（第83期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: '東京海上日動公式', url: 'https://www.tokiomarine-nichido.co.jp/' },
      { label: 'OW（1,270人・744万）／OM（573人・930万・中央値900万）' },
    ],
    unconfirmedItems: ['SPEC-IT戦略コース単独の確定採用数・公式職種別年収'],
  },

  nissay: {
    status: 'estimated',
    primarySalary: 720,
    minSalary: 600,
    maxSalary: 880,
    companyAvgAge: 45.3,
    companyAvgAgeNote: '内勤職員 45.3歳（全体45.9歳・営業46.2歳／2024年度末統合報告書）',
    reviewEstSalary: 788,
    reviewAvgAge: 30.1,
    reviewSampleCount: 524,
    reviewSummary:
      'OpenMoney 788万（30.1歳・524件・中央値680万・総合職寄り）／OW 503万（2,733人・営業混在⚠️）／LH 413万（2,272人・営業混在⚠️）',
    estimationMethodShort: '内勤定例月額36.7万（賞与・残業別）＋OM水準から内勤推計',
    estimationMethodDetail:
      '相互会社で有報なし。OW 503万・LH 413万は営業職員47,755人（約7割）が混在して大幅下振れしているため除外し、公式内勤定例月額36.7万円（×12＝440.4万＋賞与/残業込推計600〜750万）とOM総合職寄り788万を統合して600〜880万円（代表720万円）と推定。総合基幹職・ITは上振れ帯。',
    credibilityRank: '低（参考幅）',
    credibilitySummary: '営業職員7割混在の口コミと総合基幹職の乖離が大きく、公式年間給与非開示のため参考幅',
    credibilityDetail:
      '2026年3月末時点で内勤20,330名 vs 営業47,755名。IT戦略コースの処遇は全社平均ではなく総合基幹職水準（30歳前後800〜900万目安）に近い点に留意。',
    salaryByAge: {
      age25: 500,
      age30: 780,
      age35: 880,
      age40: 960,
      age45: null,
      age50: null,
      basisNote: '総合基幹職・内勤向けの参考レンジ（OW営業混在カーブは不使用）。',
    },
    corporateNote:
      '相互会社（単体保険料等収入5兆4,023億円・基礎利益1兆655億円）。公式残業8.1h・有給79.0%。初任給全国型33.9万/エリア型31.6万（固定残業25h込）。',
    dataYear: '2025〜2026年集計',
    auditedAt: '2026-12-26',
    sources: [
      { label: '日本生命公式', url: 'https://www.nissay.co.jp/' },
      { label: '日本生命新卒採用', url: 'https://www.nissay-saiyo.com/' },
      { label: 'OM（524件・788万・中央値680万）／OW（2,733人・503万 ※営業混在）' },
    ],
    unconfirmedItems: ['公式平均年間給与（相互会社で非開示）', 'IT戦略コース単独の確定採用数・処遇'],
  },

  'jp-bank': {
    status: 'official',
    officialSourceLabel: '2026年3月期（第20期）単体有価証券報告書',
    primarySalary: 730,
    minSalary: 730,
    maxSalary: 730,
    companyAvgAge: 45.8,
    companyAvgAgeNote: '45.8歳（2026年3月期単体有報・10,659名・勤続21.0年）',
    reviewEstSalary: 523,
    reviewAvgAge: 31.0,
    reviewSampleCount: 516,
    reviewSummary:
      'OpenWork 523万（31歳・516人）／OpenMoney 702万（31.8歳・201件・中央値620万）／ライトハウス 512万（33.8歳・291人）',
    estimationMethodShort: '有価証券報告書（第20期・単体）公式値を採用',
    estimationMethodDetail:
      '東証プライム上場の2026年3月期（第20期・2026/6/18提出）単体有報平均年間給与7,295千円（約730万円・45.8歳・10,659名）を採用。1,400万円未満を余裕でクリア。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '東証プライム上場・2026年3月期単体有報729.5万円（残業6.3h・有給96.2%）',
    credibilityDetail:
      '大和証券（総合職1,431.3万円・上限超過）に代わって収録。OW/LH（512〜523万）は店舗・エリア基幹職等を多く含むため総合職デジタルは上振れ傾向。',
    salaryByAge: {
      age25: 385,
      age30: 506,
      age35: 604,
      age40: 678,
      age45: 730,
      age50: 765,
      basisNote: 'OpenWork（516人）推定準拠（店舗・エリア基幹職混在）。',
    },
    corporateNote:
      '東証プライム7182（単体経常収益2兆8,408億円）。2026/11に6次勘定系更改（約2,574億円）NTTデータ落札公示。デジタル専門コースは初期全国配属可能性あり。',
    dataYear: '2026年3月期（第20期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'ゆうちょ銀行公式', url: 'https://www.jp-bank.japanpost.jp/' },
      { label: 'OW（516人・523万）／OM（201件・702万・中央値620万）／LH（291人・512万）' },
    ],
    unconfirmedItems: ['総合職（デジタル）単独の確定採用数・職種別公式年収'],
  },

  // =========================================================================
  // Batch 5（81〜100社・最終バッチ）：2026-12-26 調査・独立再検証完了
  // =========================================================================

  scsk: {
    status: 'official',
    officialSourceLabel: '2026年3月期（第58期）有価証券報告書・単体（上場廃止後提出）',
    primarySalary: 797,
    minSalary: 797,
    maxSalary: 797,
    companyAvgAge: 42.7,
    companyAvgAgeNote: '42.7歳（42歳8ヶ月／2026年3月期有報・単体8,493名・勤続16.7年）',
    reviewEstSalary: 618,
    reviewAvgAge: 33.0,
    reviewSampleCount: 832,
    reviewSummary:
      'OpenWork 618万（33歳・832人）／OpenMoney 635万（29.9歳・326件・中央値600万）／ライトハウス 608万（36.5歳・280人）',
    estimationMethodShort: '有価証券報告書（第58期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年3月期（第58期・2026/6/23提出）有報単体平均年間給与7,969千円（約797万円・42.7歳・8,493名・前期比+1.2%）を採用。2026/3/12に上場廃止済だが同有報はEDINET提出済。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '2026年3月期有報797万円（※2026/3/12住友商事TOBで上場廃止済）',
    credibilityDetail:
      '住友商事による完全子会社化TOB（1株5,700円）で2026年3月12日に上場廃止。2027年4月1日付でネットワンシステムズを吸収合併予定。',
    salaryByAge: {
      age25: 473,
      age30: 568,
      age35: 653,
      age40: 724,
      age45: 781,
      age50: 816,
      basisNote: 'OpenWork（832人）全年代実測準拠。',
    },
    corporateNote:
      '2026/3/12上場廃止（住友商事完全子会社）。連結21,015名。2027/4/1ネットワンシステムズ吸収合併予定。',
    dataYear: '2026年3月期（第58期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'SCSK公式IR（統合報告書・開示）', url: 'https://www.scsk.jp/corp/disclosure/index.html' },
      { label: 'OW（832人・618万）／OM（326件・635万・中央値600万）／LH（280人・608万）' },
    ],
    unconfirmedItems: ['2027/3期以降の有報継続開示有無（上場廃止済）'],
  },

  nssol: {
    status: 'official',
    officialSourceLabel: '2026年3月期（第46期）有価証券報告書・単体',
    primarySalary: 936,
    minSalary: 936,
    maxSalary: 936,
    companyAvgAge: 39.8,
    companyAvgAgeNote: '39.8歳（2026年3月期有報・単体4,102名・勤続12.6年）',
    reviewEstSalary: 729,
    reviewAvgAge: 32.0,
    reviewSampleCount: 449,
    reviewSummary:
      'OpenWork 729万（32歳・449人）／OpenMoney 767万（31.3歳・約300人・中央値760万）／ライトハウス 676〜682万（33.5歳・72人）',
    estimationMethodShort: '有価証券報告書（第46期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年3月期（第46期・2026/6/15提出）有報単体平均年間給与9,357千円（約936万円・39.8歳・4,102名・前期比+3.4%）を採用。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '東証プライム上場・2026年3月期有報935.7万円',
    credibilityDetail:
      '前期905.2万円から+3.4%上昇。2025年7月にインフォコムのITサービス事業を約550億円で子会社化（連結10,276名へ拡大）。',
    salaryByAge: {
      age25: 503,
      age30: 716,
      age35: 823,
      age40: 878,
      age45: 938,
      age50: 1018,
      basisNote: 'OpenWork（449人）全年代実測準拠。',
    },
    corporateNote:
      '東証プライム2327（日本製鉄系・親子上場継続）。2025/7インフォコムIT事業買収・2026/12オーエムネットワーク買収。',
    dataYear: '2026年3月期（第46期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'NSSOL公式IR（有価証券報告書）', url: 'https://www.nssol.nipponsteel.com/ir/library/securities.html' },
      { label: 'OW（449人・729万）／OM（約300人・767万・中央値760万）／LH（72人・679万）' },
    ],
    unconfirmedItems: ['公式年齢別モデル年収'],
  },

  dentsusoken: {
    status: 'official',
    officialSourceLabel: '2025年12月期（第51期）有価証券報告書・単体',
    primarySalary: 1125,
    minSalary: 1125,
    maxSalary: 1125,
    companyAvgAge: 39.9,
    companyAvgAgeNote: '39.9歳（2025年12月期有報・単体2,492名・勤続10.7年）',
    reviewEstSalary: 907,
    reviewAvgAge: 35.0,
    reviewSampleCount: 204,
    reviewSummary:
      'OpenWork 907万（35歳・204人）／OpenMoney 899万（30.9歳・211人・中央値900万）／ライトハウス 868万（36.8歳・76人）',
    estimationMethodShort: '有価証券報告書（第51期・単体）公式値を採用',
    estimationMethodDetail:
      '2025年12月期（第51期・2026/3/18提出）有報単体平均年間給与11,250千円（1,125万円・39.9歳・2,492名・前期比+0.2%）を採用。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '2025年12月期有報1,125万円（※2026/12/3伊藤忠VICによるTOB成立・上場廃止予定）',
    credibilityDetail:
      '2026年12月3日に伊藤忠商事出資「合同会社VIC」によるTOB（1株2,880円）成立公表。電通G（約61.78%）とVIC（31.07%）の合弁会社へ移行・上場廃止予定（CTCとも業務提携）。',
    salaryByAge: {
      age25: 630,
      age30: 788,
      age35: 925,
      age40: 1035,
      age45: 1114,
      age50: 1160,
      basisNote: 'OpenWork（204人）全年代実測準拠。OM中央値900万。',
    },
    corporateNote:
      '2024/1旧ISIDから社名変更。2026/12/3伊藤忠VICのTOB成立・2027年に上場廃止予定（連結4,618名）。',
    dataYear: '2025年12月期（第51期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: '電通総研公式IR', url: 'https://www.dentsusoken.com/ir/library' },
      { label: '伊藤忠商事公式IR', url: 'https://www.itochu.co.jp/ja/ir/index.html' },
      { label: 'OW（204人・907万）／OM（211人・899万・中央値900万）／LH（76人・868万）' },
    ],
    unconfirmedItems: ['具体的な上場廃止日（株式併合手続後2027年予定）', '非公開化後の有報継続開示有無'],
  },

  otsuka: {
    status: 'official',
    officialSourceLabel: '2025年12月期（第65期）有価証券報告書・単体',
    primarySalary: 1028,
    minSalary: 1028,
    maxSalary: 1028,
    companyAvgAge: 42.0,
    companyAvgAgeNote: '42.0歳（2025年12月期有報・単体8,287名・勤続17.6年）',
    reviewEstSalary: 680,
    reviewAvgAge: 30.0,
    reviewSampleCount: 781,
    reviewSummary:
      'OpenWork 680万（30歳・781人）／OpenMoney 727万（28.0歳・147人・中央値666万）／ライトハウス 574万（31.0歳・367人）',
    estimationMethodShort: '有価証券報告書（第65期・単体）公式値を採用',
    estimationMethodDetail:
      '2025年12月期（第65期・2026/3/26提出）有報単体平均年間給与10,276,291円（約1,028万円・42.0歳・8,287名・前期比+3.5%）を採用。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '東証プライム上場・2025年12月期有報1,028万円',
    credibilityDetail:
      '前期992.7万円から1,000万円台を突破。ただし職種差大（OM営業平均814万 vs ITエンジニア平均619万）のため、エンジニア志向は職種別水準にも注意。',
    salaryByAge: {
      age25: 536,
      age30: 707,
      age35: 770,
      age40: 796,
      age45: 843,
      age50: 919,
      basisNote: 'OpenWork（781人）全年代実測準拠（営業インセンティブ込みで高水準）。',
    },
    corporateNote:
      '東証プライム4768（2025/12期連結売上約1.32兆円・連結10,079名）。2026/7 JAPAN AIと資本業務提携。',
    dataYear: '2025年12月期（第65期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: '大塚商会公式IR（有報）', url: 'https://www.otsuka-shokai.co.jp/corp/ir/library/securities.html' },
      { label: 'OW（781人・680万）／OM（147人・727万・中央値666万）／LH（367人・574万）' },
    ],
    unconfirmedItems: ['公式職種別（営業 vs SE）平均年収'],
  },

  tis: {
    status: 'official',
    officialSourceLabel: '2026年3月期（第18期・旧TIS単体）有価証券報告書',
    primarySalary: 829,
    minSalary: 829,
    maxSalary: 829,
    companyAvgAge: 40.7,
    companyAvgAgeNote: '40.7歳（40歳8ヶ月／2026年3月期有報・旧TIS単体6,066名・勤続14.4年）',
    reviewEstSalary: 595,
    reviewAvgAge: 32.0,
    reviewSampleCount: 999,
    reviewSummary:
      'OpenWork 595万（32歳・999人・TISI統合）／OpenMoney 638万（30.7歳・377〜411件・中央値600万）／ライトハウス 585万（35.1歳・269人）',
    estimationMethodShort: '有価証券報告書（第18期・旧TIS単体）公式値を採用',
    estimationMethodDetail:
      '2026年3月期（第18期・2026/6/22提出）有報単体平均年間給与8,289千円（約829万円・40.7歳・6,066名・前期比+2.8%）を採用。※2026/9/29訂正有報は「生産実績」欄の修正のみで給与変更なし。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '東証プライム上場・2026年3月期有報829万円（※2026/7/1合併→TISI株式会社）',
    credibilityDetail:
      '2026年7月1日付で完全子会社インテックを吸収合併し「TISI株式会社」へ商号変更（合併後単体約9,547名）。2026/12/15にはIWIへのTOBを発表。',
    salaryByAge: {
      age25: 451,
      age30: 560,
      age35: 630,
      age40: 690,
      age45: 758,
      age50: 835,
      basisNote: 'OpenWork（TISI統合・999人）全年代実測準拠。',
    },
    corporateNote:
      '東証プライム3626。2026/7/1インテック吸収合併・商号変更「TISI株式会社」。2026/12/15 IWI TOB発表（総額約800億円）。',
    dataYear: '2026年3月期（第18期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'TISI公式IR（有報）', url: 'https://www.tisi.jp/ir/library/securities.html' },
      { label: 'OW（999人・595万）／OM（約400件・638万・中央値600万）／LH（269人・585万）' },
    ],
    unconfirmedItems: ['2026/7合併後TISI単体の公式平均年収（次回2027/3期有報で初開示）'],
  },

  biprogy: {
    status: 'official',
    officialSourceLabel: '2026年3月期（第82期）有価証券報告書・単体',
    primarySalary: 885,
    minSalary: 885,
    maxSalary: 885,
    companyAvgAge: 46.3,
    companyAvgAgeNote: '46.3歳（2026年3月期有報・単体4,359名・勤続20.4年）',
    reviewEstSalary: 660,
    reviewAvgAge: 34.0,
    reviewSampleCount: 391,
    reviewSummary:
      'OpenWork 660万（34歳・391人）／OpenMoney 655万（29.8歳・184件・中央値620万）／ライトハウス 644万（37.2歳・137人）',
    estimationMethodShort: '有価証券報告書（第82期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年3月期（第82期・2026/6/22提出）有報単体平均年間給与8,846,208円（約885万円・46.3歳・4,359名・前期比+4.5%）を採用。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '東証プライム上場・2026年3月期有報885万円',
    credibilityDetail:
      '有報平均年齢46.3歳と高めのため若手中心口コミ（644〜660万）より高いが、OW 50歳904万円と整合的です。',
    salaryByAge: {
      age25: 471,
      age30: 615,
      age35: 713,
      age40: 785,
      age45: 848,
      age50: 904,
      basisNote: 'OpenWork（391人）全年代実測準拠。',
    },
    corporateNote:
      '東証プライム8056（連結8,801名）。2026/1カタリナMJ親会社買収・2026/4 Emellience Partners吸収合併。',
    dataYear: '2026年3月期（第82期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'BIPROGY公式', url: 'https://www.biprogy.com/' },
      { label: 'OW（391人・660万）／OM（184件・655万・中央値620万）／LH（137人・644万）' },
    ],
    unconfirmedItems: ['公式年齢別モデル年収'],
  },

  obic: {
    status: 'official',
    officialSourceLabel: '2026年3月期（第59期）有価証券報告書・単体',
    primarySalary: 1129,
    minSalary: 1129,
    maxSalary: 1129,
    companyAvgAge: 35.8,
    companyAvgAgeNote: '35.8歳（2026年3月期有報・単体2,030名・勤続12.9年）',
    reviewEstSalary: 729,
    reviewAvgAge: 31.0,
    reviewSampleCount: 436,
    reviewSummary:
      'OpenWork 729万（31歳・436人）／OpenMoney 738〜749万（27.9歳・107〜189件・中央値750万）／ライトハウス 668〜670万（33.5歳・115人）',
    estimationMethodShort: '有価証券報告書（第59期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年3月期（第59期・2026/6/23提出）有報単体平均年間給与11,292,000円（約1,129万円・35.8歳・2,030名）を採用（前期1,103.1万円）。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '東証プライム上場・2026年3月期有報1,129万円（※OW35歳774万との乖離注記）',
    credibilityDetail:
      '営業利益率60%超の直販ERPモデルに伴う業績賞与・インセンティブやベテラン営業層等の上振れにより、有報1,129万円（35.8歳）とOpenWork 35歳774万円に約355万円の大幅乖離がある点に留意してください。',
    salaryByAge: {
      age25: 601,
      age30: 729,
      age35: 774,
      age40: 804,
      age45: 854,
      age50: 903,
      basisNote: 'OpenWork（436人）全年代実測準拠（※業績賞与・過去投稿差で有報より大幅低め）。',
    },
    corporateNote:
      '東証プライム4684（連結2,256名）。2024/10/1に1→5株式分割実施（2026年1→2分割の噂は他社OBCとの混同）。',
    dataYear: '2026年3月期（第59期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'オービック公式', url: 'https://www.obic.co.jp/' },
      { label: 'OW（436人・729万）／OM（約150件・745万・中央値750万）／LH（115人・669万）' },
    ],
    unconfirmedItems: ['有報平均と口コミ35歳774万の乖離要因の公式内訳'],
  },

  fsi: {
    status: 'official',
    officialSourceLabel: '2024年12月期（第55期・上場廃止前最終有報）単体',
    primarySalary: 640,
    minSalary: 640,
    maxSalary: 640,
    companyAvgAge: 35.6,
    companyAvgAgeNote: '35.6歳（35歳7ヶ月／2024年12月期最終有報・単体9,806名・勤続10.0年）',
    reviewEstSalary: 524,
    reviewAvgAge: 30.0,
    reviewSampleCount: 1207,
    reviewSummary:
      'OpenWork 524万（30歳・1,207人）／OpenMoney 542万（28.9歳・約275件・中央値520万）／ライトハウス 487万（31.2歳・704人）',
    estimationMethodShort: '最終有報（2024年12月期・単体）公式値を採用',
    estimationMethodDetail:
      '2025年5月16日上場廃止（KKRによる買収）前の最終有報（第55期・2024年12月期・2025/3/17提出）の単体平均年間給与6.4百万円（640万円・35歳7ヶ月・9,806名）を採用。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '最終上場有報640万円（※2025/5/16 KKRにより上場廃止・2025/9法人再編済）',
    credibilityDetail:
      'KKR第2回TOB（1株9,850円）を経て2025年5月16日上場廃止。2025年9月1日付で旧富士ソフトは「Ｆマネジメント」、FK(株)が新「富士ソフト」へ商号変更・事業承継。',
    salaryByAge: {
      age25: 431,
      age30: 518,
      age35: 575,
      age40: 639,
      age45: 728,
      age50: 817,
      basisNote: 'OpenWork（1,207人）全年代実測準拠。',
    },
    corporateNote:
      '2025/5/16上場廃止（KKR完全子会社）・2025/9/1法人再編（新・富士ソフト）。2025/12期以降の公式平均年収開示なし。',
    dataYear: '2024年12月期（最終有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: '富士ソフト公式', url: 'https://www.fsi.co.jp/' },
      { label: 'OW（1,207人・524万）／OM（約275件・542万・中央値520万）／LH（704人・487万）' },
    ],
    unconfirmedItems: ['2025/12期以降の最新単体平均年収（非公開化済）'],
  },

  future: {
    status: 'official',
    officialSourceLabel: '2025年12月期（第37期）有報「フューチャーアーキテクト」単体',
    primarySalary: 843,
    minSalary: 843,
    maxSalary: 843,
    companyAvgAge: 33.8,
    companyAvgAgeNote: '33.8歳（2025年12月期有報・フューチャーアーキテクト単体1,445名・勤続6.2年）',
    reviewEstSalary: 711,
    reviewAvgAge: 30.0,
    reviewSampleCount: 221,
    reviewSummary:
      'OpenWork 711万（30歳・221人）／OpenMoney 734万（29.1歳・135件・中央値660万）／ライトハウス 693万（34.3歳・54人）',
    estimationMethodShort: '主要事業会社（FA）単体843万へ切替（※HD単体795万と分離）',
    estimationMethodDetail:
      '第37期（2025/12期・2026/3/25提出）有報にて、純粋持株会社HD単体（7,945,188円・377名・36.5歳）ではなく実態・採用母集団である中核事業会社フューチャーアーキテクト（FA：8,431,802円・1,445名・33.8歳）へ切替（+48.7万円）。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '事業会社FA 843万円（※2026/12/23 MBOで上場廃止済！）',
    credibilityDetail:
      '創業者資産管理会社によるMBO（1株2,451円）を経て、2026年12月23日付で東証プライム市場を上場廃止。2025/12期有報が最終公表となる見込みです。',
    salaryByAge: {
      age25: 546,
      age30: 667,
      age35: 781,
      age40: 899,
      age45: 1058,
      age50: null,
      basisNote: 'OpenWork（FA・221人）実測準拠。OM中央値660万。',
    },
    corporateNote:
      '2026/12/23 MBOにより上場廃止（旧コード4722・1株2,451円）。連結3,624名。HD単体794.5万（377名）よりFA単体843.2万（1,445名）が実態に即する。',
    dataYear: '2025年12月期（第37期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'フューチャー公式', url: 'https://www.future.co.jp/' },
      { label: 'OW（221人・711万）／OM（135件・734万・中央値660万）／LH（54人・693万）' },
    ],
    unconfirmedItems: ['非公開化（2026/12/23上場廃止）後の今後の公式給与開示有無', '50歳以上のOWデータ'],
  },

  netone: {
    status: 'official',
    officialSourceLabel: '2024年3月期（第37期・上場廃止前最終有報）単体',
    primarySalary: 830,
    minSalary: 830,
    maxSalary: 830,
    companyAvgAge: 40.1,
    companyAvgAgeNote: '40.1歳（40.08歳／2024年3月期最終有報・単体2,285名・勤続9.75年）',
    reviewEstSalary: 710,
    reviewAvgAge: 34.0,
    reviewSampleCount: 408,
    reviewSummary:
      'OpenWork 710万（34歳・408人）／OpenMoney 708〜709万（31.8歳・約125件・中央値655万）／ライトハウス 662万（35.0歳）',
    estimationMethodShort: '最終有報（2024年3月期・単体）公式値を採用',
    estimationMethodDetail:
      '2025年3月18日上場廃止（SCSK完全子会社化）前の最終有報（第37期・2024年3月期・2024/6/27提出）単体平均年間給与8,302,710円（約830万円・40.08歳・2,285名）を採用。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '最終上場有報830万円（※2025/3/18上場廃止・2027/4/1 SCSKへ吸収合併予定）',
    credibilityDetail:
      'SCSKによるTOBで2025年3月18日上場廃止。2027年4月1日付でSCSKを存続会社として吸収合併（法人消滅）予定です。',
    salaryByAge: {
      age25: 506,
      age30: 643,
      age35: 726,
      age40: 790,
      age45: 862,
      age50: 941,
      basisNote: 'OpenWork（408人）全年代実測準拠。',
    },
    corporateNote:
      '2025/3/18上場廃止（旧コード7518・SCSK完全子会社）・2027/4/1 SCSK吸収合併予定（存続会社SCSKは2026/3期797万）。',
    dataYear: '2024年3月期（最終有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'ネットワンシステムズ公式', url: 'https://www.netone.co.jp/' },
      { label: 'SCSK公式開示', url: 'https://www.scsk.jp/corp/disclosure/index.html' },
      { label: 'OW（408人・710万）／OM（約125件・709万・中央値655万）／LH（662万）' },
    ],
    unconfirmedItems: ['2025/3期以降の単体公式平均年収（上場廃止済）', '2027/4合併後の新処遇水準'],
  },

  'jfe-systems': {
    status: 'official',
    officialSourceLabel: '2026年3月期（第43期）有価証券報告書・単体',
    primarySalary: 861,
    minSalary: 861,
    maxSalary: 861,
    companyAvgAge: 44.1,
    companyAvgAgeNote: '44.1歳（2026年3月期有報・単体1,600名・勤続19.0年）',
    reviewEstSalary: 612,
    reviewAvgAge: 32.0,
    reviewSampleCount: 70,
    reviewSummary:
      'OpenWork 612万（32歳・70人）／OpenMoney 603万（28.5歳・36件・中央値555万）／ライトハウス 565万（35.0歳・67人）',
    estimationMethodShort: '有価証券報告書（第43期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年3月期（第43期・2026/6/17提出）有報単体平均年間給与8,610,129円（約861万円・44.1歳・1,600名・前期838万円から+2.74%）を採用。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '東証スタンダード上場・2026年3月期有報861万円',
    credibilityDetail:
      'JFEスチール傘下の優良鉄鋼ユーザー系SIer。勤続19.0年と定着率が高く、有報44.1歳と口コミ平均（29〜35歳）の年齢差により表面乖離が出ています。',
    salaryByAge: {
      age25: 474,
      age30: 591,
      age35: 675,
      age40: 725,
      age45: 749,
      age50: null,
      basisNote: 'OpenWork（70人）実測準拠。',
    },
    corporateNote:
      '東証スタンダード4832（連結1,960名）。JFEスチール全製鉄所の基幹システムオープン化支援を2025/12完工。',
    dataYear: '2026年3月期（第43期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'JFEシステムズ公式IR（有報）', url: 'https://www.jfe-systems.com/ir/ir_library/yuho.html' },
      { label: 'OW（70人・612万）／OM（36件・603万・中央値555万）／LH（67人・565万）' },
    ],
    unconfirmedItems: ['50歳以上のOW推定データ'],
  },

  'softcreate-hd': {
    status: 'official',
    officialSourceLabel: '2026年3月期（第59期）有報・HD単体（※25名）',
    primarySalary: 689,
    minSalary: 689,
    maxSalary: 689,
    companyAvgAge: 35.6,
    companyAvgAgeNote: '35.6歳（2026年3月期有報・HD単体25名・勤続7.0年）',
    reviewEstSalary: 542,
    reviewAvgAge: 32.0,
    reviewSampleCount: 33,
    reviewSummary:
      'HD本体は少数で統計なし。主要子会社ソフトクリエイト OW 542万（33人・32歳）／ecbeing OW 562万（40人・29歳）',
    estimationMethodShort: '有報HD単体689万（※25名）を維持＋子会社3社を併記',
    estimationMethodDetail:
      '2026年3月期（第59期・2026/6/19提出）有報の提出会社HD単体6,894千円（約689万円・25名）をランキング基準値として維持しつつ、実態把握のため主要子会社3社（ecbeing 667万・496名／ソフトクリエイト 637万・329名／エイトレッド 578万・89名）を明示併記。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '東証プライム上場・HD単体689万円（※純粋持株会社25名・子会社併記）',
    credibilityDetail:
      '連結1,230名に対しHD単体はわずか25名（約2%）のため、実際の配属先となる事業会社3社（ecbeing 667万／ソフトクリエイト 637万／エイトレッド 578万）の水準を参照してください。',
    salaryByAge: {
      age25: 484,
      age30: 510,
      age35: 528,
      age40: 554,
      age45: null,
      age50: null,
      basisNote: '事業会社ソフトクリエイト（OW 33人）参考値。ecbeingは25歳491万・30歳575万。',
    },
    corporateNote:
      '東証プライム3371（連結1,230名）。子会社有報等：ecbeing 667万（496名・32.6歳）、ソフトクリエイト 637万（329名・35.0歳）、エイトレッド 578万（89名・31.6歳）。2026/2メグリ子会社化。',
    dataYear: '2026年3月期（第59期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'ソフトクリエイトHD公式', url: 'https://www.softcreate-holdings.co.jp/' },
      { label: '子会社OW：ソフトクリエイト（33人・542万）／ecbeing（40人・562万）' },
    ],
    unconfirmedItems: ['HD本体の口コミ統計データ（25名規模のため非表示）'],
  },

  cec: {
    status: 'official',
    officialSourceLabel: '2026年1月期（第58期）有価証券報告書・単体',
    primarySalary: 640,
    minSalary: 640,
    maxSalary: 640,
    companyAvgAge: 38.7,
    companyAvgAgeNote: '38.7歳（2026年1月期有報・単体1,659名・勤続12.7年）',
    reviewEstSalary: 535,
    reviewAvgAge: 33.0,
    reviewSampleCount: 189,
    reviewSummary:
      'OpenWork 535万（33歳・189人）／OpenMoney 569万（32.0歳・33件・中央値540万）／ライトハウス 494万（34.3歳・87人）',
    estimationMethodShort: '有価証券報告書（第58期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年1月期（第58期・2026/4/21提出）有報単体平均年間給与640万円（38.7歳・1,659名・前期比±0万円）を採用。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '東証プライム上場・2026年1月期有報640万円',
    credibilityDetail:
      '製造業・自動車・DXソリューションに強い独立系SIer。2026年11月にサイファーを完全子会社化。',
    salaryByAge: {
      age25: 417,
      age30: 510,
      age35: 564,
      age40: 609,
      age45: 668,
      age50: 749,
      basisNote: 'OpenWork（189人）全年代実測準拠。',
    },
    corporateNote:
      '東証プライム9692（連結2,401名）。2026/11サイファー完全子会社化・AI Librarium資本業務提携。',
    dataYear: '2026年1月期（第58期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'CEC公式IR', url: 'https://www.cec-ltd.co.jp/ir/' },
      { label: 'OW（189人・535万）／OM（33件・569万・中央値540万）／LH（87人・494万）' },
    ],
    unconfirmedItems: ['有報原本の千円未満端数表記確認'],
  },

  jast: {
    status: 'official',
    officialSourceLabel: '2026年3月期（第54期）有価証券報告書・単体',
    primarySalary: 670,
    minSalary: 670,
    maxSalary: 670,
    companyAvgAge: 35.1,
    companyAvgAgeNote: '35.1歳（2026年3月期有報・単体1,202名・勤続9.0年）',
    reviewEstSalary: 538,
    reviewAvgAge: 31.0,
    reviewSampleCount: 111,
    reviewSummary:
      'OpenWork 538万（31歳・111人）／OpenMoney 611万（30.6歳・21件・中央値580万）／ライトハウス 483〜524万（39〜41人）',
    estimationMethodShort: '有価証券報告書（第54期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年3月期（第54期・2026/6/24提出）有報単体平均年間給与6,698千円（約670万円・35.1歳・1,202名）を採用。前期6,201千円から+8.0%の大幅増。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '東証プライム上場・2026年3月期有報669.8万円（前年比+8.0%大幅増）',
    credibilityDetail:
      '2026年3月期に+49.7万円（+8.0%）と大幅に上昇したため、口コミ平均（483〜611万）には反映遅れが生じている可能性があります。',
    salaryByAge: {
      age25: 425,
      age30: 517,
      age35: 618,
      age40: 699,
      age45: 730,
      age50: null,
      basisNote: 'OpenWork（111人）実測準拠。',
    },
    corporateNote:
      '東証プライム4323（連結1,683名）。2026/7/3に第54期訂正有報提出（訂正箇所は原本確認推奨）。2026/12タイ子会社株式譲渡発表。',
    dataYear: '2026年3月期（第54期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'JAST公式IR（有報）', url: 'https://www.jast.jp/cms/ir/library/securities-report/' },
      { label: 'OW（111人・538万）／OM（21件・611万・中央値580万）／LH（40人・504万）' },
    ],
    unconfirmedItems: ['2026/7/3提出の訂正有報の該当箇所原本照合', '50歳以上のOWデータ'],
  },

  cresco: {
    status: 'official',
    officialSourceLabel: '2026年3月期（第38期）有価証券報告書・単体',
    primarySalary: 671,
    minSalary: 671,
    maxSalary: 671,
    companyAvgAge: 37.2,
    companyAvgAgeNote: '37.2歳（2026年3月期有報・単体1,498名・勤続11.9年）',
    reviewEstSalary: 531,
    reviewAvgAge: 31.0,
    reviewSampleCount: 151,
    reviewSummary:
      'OpenWork 531万（31歳・151人）／OpenMoney 531万（28.0歳・24件・中央値495万）／ライトハウス 487万（32.7歳・60人）',
    estimationMethodShort: '有価証券報告書（第38期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年3月期（第38期・2026/6/18提出）有報単体平均年間給与6,713千円（約671万円・37.2歳・1,498名・前期比+1.37%）を採用。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '東証プライム上場・2026年3月期有報671.3万円',
    credibilityDetail:
      'AI・クラウド・組込技術に強みを持つ独立系SIer。連続M&Aにより連結3,188名まで拡大中。',
    salaryByAge: {
      age25: 445,
      age30: 510,
      age35: 582,
      age40: 623,
      age45: 625,
      age50: 616,
      basisNote: 'OpenWork（151人）全年代実測準拠。',
    },
    corporateNote:
      '東証プライム4674（連結3,188名）。2025/10〜2026/9にかけてエイプス・アイエステクノポート・オフィスメーション等を連続子会社化。',
    dataYear: '2026年3月期（第38期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'クレスコ公式IR（有報）', url: 'https://www.cresco.co.jp/ja/ir/main/07/' },
      { label: 'OW（151人・531万）／OM（24件・531万・中央値495万）／LH（60人・487万）' },
    ],
    unconfirmedItems: ['公式年齢別モデル年収'],
  },

  dts: {
    status: 'official',
    officialSourceLabel: '2026年3月期（第54期）有報・単体（※新基準）',
    primarySalary: 659,
    minSalary: 659,
    maxSalary: 659,
    companyAvgAge: 39.7,
    companyAvgAgeNote: '39.7歳（2026年3月期有報・単体3,199名・勤続15.1年）',
    reviewEstSalary: 504,
    reviewAvgAge: 32.0,
    reviewSampleCount: 363,
    reviewSummary:
      'OpenWork 504万（32歳・363人）／OpenMoney 521万（29.9歳・69人・中央値500万）／ライトハウス 492万（33.9歳・188人）',
    estimationMethodShort: '有報単体公式値659万円を採用（※2025/3期より新基準）',
    estimationMethodDetail:
      '2026年3月期（第54期・2026/6/17提出）有報単体平均年間給与6,587千円（四捨五入659万円・39.7歳・3,199名・前期6,436千円比+2.3%）を採用。2025/3期より「休業・休職者等を除く正社員」新基準に変更。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '東証プライム上場・2026年3月期有報658.7万円（※新基準・口コミ乖離注記）',
    credibilityDetail:
      '公式値は659万円で正確ですが、①2025/3期からの算定基準変更（休業・休職者除外、旧基準2024/3期は612.5万円）、②口コミ平均（492〜521万・40歳推定577万）との乖離が大きい点に留意してください。',
    salaryByAge: {
      age25: 412,
      age30: 489,
      age35: 530,
      age40: 577,
      age45: 650,
      age50: 730,
      basisNote: 'OpenWork（363人）全年代実測準拠。LH企画/管理673万 vs ITエンジニア476万。',
    },
    corporateNote:
      '東証プライム9682（連結6,135名）。公式非財務データで2025/3期より新基準（男女別：男6,799千円／女5,699千円）。中小型M&A継続。',
    dataYear: '2026年3月期（第54期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'DTS公式非財務データ', url: 'https://www.dts.co.jp/sustainability/library/non-financial-data/' },
      { label: 'DTS公式', url: 'https://www.dts.co.jp/' },
      { label: 'OW（363人・504万）／OM（69人・521万・中央値500万）／LH（188人・492万）' },
    ],
    unconfirmedItems: ['有報平均と一般SE口コミ476〜504万円の乖離詳細'],
  },

  baudroie: {
    status: 'official',
    officialSourceLabel: '2026年2月期（第19期）有価証券報告書・単体',
    primarySalary: 413,
    minSalary: 413,
    maxSalary: 413,
    companyAvgAge: 28.0,
    companyAvgAgeNote: '28.0歳（2026年2月期有報・単体1,315名・勤続3.3年）',
    reviewEstSalary: 317,
    reviewAvgAge: 27.0,
    reviewSampleCount: 260,
    reviewSummary:
      'OpenWork 317万（27歳・260人）／OpenMoney 349万（26.7歳・34件・中央値320万）／ライトハウス 321万（27.1歳・204人）',
    estimationMethodShort: '有価証券報告書（第19期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年2月期（第19期・2026/5/27提出）有報単体平均年間給与4,132千円（約413万円・28.0歳・1,315名）を採用。他社より低く見える主因は平均年齢28.0歳・勤続3.3年の若手・未経験採用比率の高さです。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '上場・2026年2月期有報413.2万円（※平均28.0歳・勤続3.3年の事業会社単体）',
    credibilityDetail:
      'HDではなくITインフラ事業会社単体の数値。M&A急拡大で連結従業員数は3,704名（2024/2期1,213名から3倍超）へ急増しています。',
    salaryByAge: {
      age25: 283,
      age30: 370,
      age35: 477,
      age40: null,
      age45: null,
      age50: null,
      basisNote: 'OpenWork（260人）実測準拠。若手中心のため40歳以上未掲載。',
    },
    corporateNote:
      '東証4413（連結3,704名）。M&A（SPIN TECHNOLOGY等）により連結規模急拡大。',
    dataYear: '2026年2月期（第19期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'ボードルア公式', url: 'https://www.baudroie.jp/' },
      { label: 'OW（260人・317万）／OM（34件・349万・中央値320万）／LH（204人・321万）' },
    ],
    unconfirmedItems: ['40歳以上の口コミ推定データ'],
  },

  cij: {
    status: 'official',
    officialSourceLabel: '2026年6月期（第51期）有価証券報告書・単体',
    primarySalary: 614,
    minSalary: 614,
    maxSalary: 614,
    companyAvgAge: 38.2,
    companyAvgAgeNote: '38.2歳（2026年6月期有報・単体819名・勤続13.1年）',
    reviewEstSalary: 433,
    reviewAvgAge: 31.0,
    reviewSampleCount: 99,
    reviewSummary:
      'OpenWork 433万（31歳・99人）／OpenMoney 422万（28.3歳・15件・中央値400万）／ライトハウス 415万（30.9歳・57人）',
    estimationMethodShort: '有価証券報告書（第51期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年6月期（第51期・2026/9/16提出）有報単体平均年間給与6,143,916円（約614万円・38.2歳・819名・前期比+21万円）を採用。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '東証プライム上場・2026年6月期有報614万円',
    credibilityDetail:
      '2期連続増収増給中。ただし一般SE投稿中心の口コミ（415〜433万・OW 40歳506万）と有報614万円には100万円超の差があります。',
    salaryByAge: {
      age25: 354,
      age30: 436,
      age35: 483,
      age40: 506,
      age45: 518,
      age50: null,
      basisNote: 'OpenWork（99人）実測準拠。',
    },
    corporateNote:
      '東証プライム4826（連結1,765名）。2025/12インフォテックソリューション子会社化・2026/9トレンドアートグループ化。',
    dataYear: '2026年6月期（第51期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'CIJ公式', url: 'https://www.cij.co.jp/' },
      { label: 'OW（99人・433万）／OM（15件・422万・中央値400万）／LH（57人・415万）' },
    ],
    unconfirmedItems: ['50歳以上のOW推定データ', '有報と一般SE口コミの乖離内訳'],
  },

  nid: {
    status: 'official',
    officialSourceLabel: '2026年3月期（第59期）有価証券報告書・単体',
    primarySalary: 593,
    minSalary: 593,
    maxSalary: 593,
    companyAvgAge: 38.8,
    companyAvgAgeNote: '38.8歳（2026年3月期有報・単体1,088名・勤続14.2年）',
    reviewEstSalary: 452,
    reviewAvgAge: 30.0,
    reviewSampleCount: 83,
    reviewSummary:
      'OpenWork 452万（30歳・83人）／OpenMoney 447万（31.6歳・12人・中央値425万）／ライトハウス 441万（30.6歳・63人）',
    estimationMethodShort: '有価証券報告書（第59期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年3月期（第59期・2026/6/25提出）有報単体平均年間給与5,931千円（約593万円・38.8歳・1,088名・前期578万円比+2.6%）を採用。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '東証スタンダード上場・2026年3月期有報593.1万円',
    credibilityDetail:
      '2022/3期542万→2026/3期593万と堅調に上昇中。口コミ平均年齢が30〜31歳台のため、公式38.8歳値と約140万円差があります。',
    salaryByAge: {
      age25: 392,
      age30: 459,
      age35: 505,
      age40: null,
      age45: null,
      age50: null,
      basisNote: 'OpenWork（83人）実測準拠。LH 40〜44歳平均543万。',
    },
    corporateNote: '東証スタンダード2349（連結1,683名）。大型M&A・社名変更なし。',
    dataYear: '2026年3月期（第59期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'NID公式', url: 'https://www.nid.co.jp/' },
      { label: 'OW（83人・452万）／OM（12人・447万・中央値425万）／LH（63人・441万）' },
    ],
    unconfirmedItems: ['40歳以上のOW個別推定データ'],
  },

  jbs: {
    status: 'official',
    officialSourceLabel: '2026年9月期（第36期）有価証券報告書・単体',
    primarySalary: 665,
    minSalary: 665,
    maxSalary: 665,
    companyAvgAge: 35.7,
    companyAvgAgeNote: '35.7歳（2026年9月期有報・単体2,761名・勤続7.8年）',
    reviewEstSalary: 524,
    reviewAvgAge: 30.0,
    reviewSampleCount: 390,
    reviewSummary:
      'OpenWork 524万（30歳・390人）／OpenMoney 542万（29.1歳・約97件・中央値500万）／ライトハウス 519万（32.2歳・138人）',
    estimationMethodShort: '有価証券報告書（第36期・単体）公式値を採用',
    estimationMethodDetail:
      '2026年9月期（第36期・2026/12/18提出）有報単体平均年間給与6,653,456円（約665万円・35.7歳・2,761名・前期642万円から+3.6%）を採用。',
    credibilityRank: '最高（公式公表）',
    credibilitySummary: '東証プライム上場・2026年9月期有報665万円（2025/9/3プライム昇格）',
    credibilityDetail:
      'Microsoft技術に強みを持つ独立系SIer。2025年9月3日に東証プライム市場へ区分変更済。',
    salaryByAge: {
      age25: 437,
      age30: 512,
      age35: 574,
      age40: 634,
      age45: 699,
      age50: 760,
      basisNote: 'OpenWork（390人）全年代実測準拠。OM中央値500万。',
    },
    corporateNote:
      '東証プライム5036（2025/9/3昇格・連結3,029名）。2025/10 AIexe商号変更・SureBizCloud分社設立。',
    dataYear: '2026年9月期（第36期有報）',
    auditedAt: '2026-12-26',
    sources: [
      { label: 'JBS公式', url: 'https://www.jbs.co.jp/' },
      { label: 'OW（390人・524万）／OM（約97件・542万・中央値500万）／LH（138人・519万）' },
    ],
    unconfirmedItems: ['公式年齢別モデル年収'],
  },
};
