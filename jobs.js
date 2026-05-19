// サンプル求人データ(架空)
window.JOBS = [
  {
    id: 1,
    title: "シニアフロントエンドエンジニア(React/Next.js)",
    company: "ノヴァテック株式会社",
    companyShort: "NV",
    color: "#2563eb",
    category: "フロントエンド",
    location: "東京",
    employment: "正社員",
    salaryMin: 700,
    salaryMax: 1100,
    tags: ["React", "TypeScript", "Next.js", "リモート可"],
    isRemote: true,
    isNew: true,
    postedAt: "2026-05-15",
    summary: "BtoB SaaS のフロントエンド設計・実装をリードしていただきます。デザインシステムの整備からパフォーマンス改善まで、技術的意思決定を一緒に担っていただける方を歓迎します。",
    requirements: [
      "React / TypeScript での実務経験 4 年以上",
      "Next.js を用いた SSR/SSG の設計経験",
      "Web パフォーマンス改善・アクセシビリティへの理解"
    ],
    preferred: [
      "デザインシステム構築の経験",
      "GraphQL / tRPC などのスキーマ駆動開発経験"
    ],
    benefits: ["フルフレックス", "リモート可", "書籍購入支援", "副業 OK"]
  },
  {
    id: 2,
    title: "Go バックエンドエンジニア(決済基盤)",
    company: "Paywave Inc.",
    companyShort: "PW",
    color: "#10b981",
    category: "バックエンド",
    location: "東京",
    employment: "正社員",
    salaryMin: 800,
    salaryMax: 1300,
    tags: ["Go", "AWS", "Kubernetes", "決済"],
    isRemote: true,
    isNew: true,
    postedAt: "2026-05-16",
    summary: "国内最大級の決済 API の設計・開発。マイクロサービス、可観測性、SRE プラクティスを駆使し、止まらないシステムを一緒に作りませんか。",
    requirements: [
      "Go での Web API 開発経験 3 年以上",
      "クラウド(AWS / GCP)上での運用経験",
      "ミッションクリティカルなシステムへの理解"
    ],
    preferred: [
      "決済・金融ドメインの経験",
      "Kubernetes 運用経験"
    ],
    benefits: ["ストックオプション", "リモート可", "学習支援 月3万円"]
  },
  {
    id: 3,
    title: "UI/UX デザイナー(プロダクト)",
    company: "Studio Mori",
    companyShort: "SM",
    color: "#f97316",
    category: "デザイナー",
    location: "大阪",
    employment: "正社員",
    salaryMin: 500,
    salaryMax: 800,
    tags: ["Figma", "デザインシステム", "リサーチ"],
    isRemote: false,
    isNew: false,
    postedAt: "2026-05-10",
    summary: "BtoC アプリのプロダクトデザインを担当。ユーザーリサーチから情報設計、UI 制作まで一気通貫で関わっていただきます。",
    requirements: [
      "プロダクトデザインの実務経験 3 年以上",
      "Figma を用いたデザイン制作",
      "定量・定性リサーチの経験"
    ],
    preferred: [
      "デザインシステム設計の経験",
      "モーションデザインのスキル"
    ],
    benefits: ["週1日リモート", "デザイン書籍購入支援"]
  },
  {
    id: 4,
    title: "iOS エンジニア(Swift)",
    company: "ナナホシ株式会社",
    companyShort: "77",
    color: "#7c3aed",
    category: "モバイル",
    location: "リモート",
    employment: "業務委託",
    salaryMin: 0,
    salaryMax: 0,
    hourlyRate: "時給 8,000円〜",
    tags: ["Swift", "SwiftUI", "業務委託"],
    isRemote: true,
    isNew: false,
    postedAt: "2026-05-08",
    summary: "ヘルスケアアプリの iOS 開発をお任せします。SwiftUI / Combine をフル活用したモダンな構成です。週 2〜3 日からご相談可能。",
    requirements: [
      "Swift / SwiftUI での開発経験 2 年以上",
      "App Store へのリリース経験"
    ],
    preferred: [
      "ヘルスケアドメインの経験",
      "テスト自動化の知見"
    ],
    benefits: ["フルリモート", "週2日〜OK"]
  },
  {
    id: 5,
    title: "データエンジニア",
    company: "Kawasemi Analytics",
    companyShort: "KA",
    color: "#06b6d4",
    category: "データ",
    location: "東京",
    employment: "正社員",
    salaryMin: 700,
    salaryMax: 1200,
    tags: ["Python", "BigQuery", "dbt", "Airflow"],
    isRemote: true,
    isNew: true,
    postedAt: "2026-05-17",
    summary: "急成長中の D2C 企業のデータ基盤を構築。ELT パイプラインの整備、データガバナンスの設計、分析チームのサポートまで幅広く担当します。",
    requirements: [
      "SQL / Python での実務経験",
      "DWH(BigQuery など)を用いた基盤設計の経験"
    ],
    preferred: [
      "dbt の運用経験",
      "データガバナンスや個人情報保護に関する知見"
    ],
    benefits: ["フルリモート", "副業 OK", "書籍購入支援"]
  },
  {
    id: 6,
    title: "プロダクトマネージャー(SaaS)",
    company: "ノヴァテック株式会社",
    companyShort: "NV",
    color: "#2563eb",
    category: "PM",
    location: "東京",
    employment: "正社員",
    salaryMin: 900,
    salaryMax: 1500,
    tags: ["SaaS", "PM", "BtoB"],
    isRemote: true,
    isNew: false,
    postedAt: "2026-05-05",
    summary: "BtoB SaaS のプロダクトロードマップを推進。ユーザーインタビューから KPI 設計、開発チームとの連携まで担っていただきます。",
    requirements: [
      "SaaS プロダクトの PM 経験 3 年以上",
      "数値分析・KPI 設計の経験"
    ],
    preferred: [
      "エンジニアバックグラウンド",
      "BtoB プロダクトの立ち上げ経験"
    ],
    benefits: ["フルフレックス", "リモート可"]
  },
  {
    id: 7,
    title: "SRE / プラットフォームエンジニア",
    company: "Paywave Inc.",
    companyShort: "PW",
    color: "#10b981",
    category: "インフラ / SRE",
    location: "東京",
    employment: "正社員",
    salaryMin: 850,
    salaryMax: 1400,
    tags: ["Kubernetes", "Terraform", "AWS", "SRE"],
    isRemote: true,
    isNew: false,
    postedAt: "2026-05-04",
    summary: "決済 API のインフラ運用 / 信頼性向上を担当。SLO 設計、可観測性改善、コスト最適化など、技術的負債と向き合うミッションです。",
    requirements: [
      "Kubernetes 本番運用経験",
      "IaC(Terraform など)の経験"
    ],
    preferred: [
      "ChatOps / インシデント対応の知見",
      "Go / Python での自動化経験"
    ],
    benefits: ["オンコール手当", "リモート可", "書籍購入支援"]
  },
  {
    id: 8,
    title: "Web デザイナー(副業 / 業務委託)",
    company: "Studio Mori",
    companyShort: "SM",
    color: "#f97316",
    category: "デザイナー",
    location: "リモート",
    employment: "副業",
    salaryMin: 0,
    salaryMax: 0,
    hourlyRate: "時給 5,000円〜",
    tags: ["Figma", "ランディングページ", "副業"],
    isRemote: true,
    isNew: true,
    postedAt: "2026-05-18",
    summary: "週 5〜10 時間で取り組める LP デザイン案件。マーケチームと連携しながら短いサイクルで制作いただきます。",
    requirements: [
      "Figma での LP デザイン経験",
      "週 5 時間以上稼働可能な方"
    ],
    preferred: [
      "コンバージョン改善の経験",
      "簡単な HTML/CSS が読める方"
    ],
    benefits: ["フルリモート", "稼働時間自由"]
  },
  {
    id: 9,
    title: "QA エンジニア",
    company: "ナナホシ株式会社",
    companyShort: "77",
    color: "#7c3aed",
    category: "QA",
    location: "福岡",
    employment: "正社員",
    salaryMin: 500,
    salaryMax: 850,
    tags: ["E2E", "Playwright", "自動化"],
    isRemote: true,
    isNew: false,
    postedAt: "2026-05-02",
    summary: "ヘルスケアアプリの品質保証を担当。テスト設計から E2E 自動化、リリースプロセス改善まで関わっていただきます。",
    requirements: [
      "Web / モバイルの QA 経験 2 年以上",
      "テスト設計のスキル"
    ],
    preferred: [
      "Playwright / Cypress などの自動化経験",
      "アジャイル開発の経験"
    ],
    benefits: ["フルリモート", "週1出社"]
  },
  {
    id: 10,
    title: "機械学習エンジニア(レコメンド)",
    company: "Kawasemi Analytics",
    companyShort: "KA",
    color: "#06b6d4",
    category: "機械学習",
    location: "東京",
    employment: "正社員",
    salaryMin: 800,
    salaryMax: 1500,
    tags: ["Python", "PyTorch", "レコメンド"],
    isRemote: true,
    isNew: true,
    postedAt: "2026-05-14",
    summary: "EC サイトのレコメンドエンジン開発。オフライン評価からオンライン A/B テスト、MLOps まで一気通貫で担当いただけます。",
    requirements: [
      "機械学習を用いたプロダクト開発の経験",
      "Python / SQL の実務経験"
    ],
    preferred: [
      "レコメンドシステムの開発経験",
      "BigQuery などの DWH 経験"
    ],
    benefits: ["フルリモート", "学会参加支援", "GPU 環境完備"]
  },
  {
    id: 11,
    title: "Android エンジニア(Kotlin)",
    company: "ナナホシ株式会社",
    companyShort: "77",
    color: "#7c3aed",
    category: "モバイル",
    location: "札幌",
    employment: "正社員",
    salaryMin: 550,
    salaryMax: 950,
    tags: ["Kotlin", "Jetpack Compose"],
    isRemote: false,
    isNew: false,
    postedAt: "2026-05-01",
    summary: "ヘルスケアアプリの Android 版を開発。Jetpack Compose を用いたモダンな設計です。",
    requirements: [
      "Kotlin での Android 開発経験 2 年以上"
    ],
    preferred: [
      "Jetpack Compose の経験",
      "Kotlin Multiplatform の知見"
    ],
    benefits: ["札幌オフィス勤務", "リモート週2"]
  },
  {
    id: 12,
    title: "エンジニア(インターン)",
    company: "Paywave Inc.",
    companyShort: "PW",
    color: "#10b981",
    category: "バックエンド",
    location: "東京",
    employment: "インターン",
    salaryMin: 0,
    salaryMax: 0,
    hourlyRate: "時給 2,500円〜",
    tags: ["Go", "TypeScript", "学生歓迎"],
    isRemote: true,
    isNew: true,
    postedAt: "2026-05-18",
    summary: "学生向けの長期インターン。Go バックエンドまたは TypeScript フロントエンドのどちらかを選択可能。週 2 日〜 OK。",
    requirements: [
      "プログラミング経験(言語不問)",
      "週 2 日以上稼働可能な学生の方"
    ],
    preferred: [
      "Web 開発の個人プロダクト経験"
    ],
    benefits: ["週2日〜OK", "リモート可", "メンターつき"]
  }
];
