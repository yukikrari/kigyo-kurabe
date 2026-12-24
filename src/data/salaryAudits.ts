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
};
