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
};
