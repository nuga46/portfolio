// 日本語 (Japanese).

export default {
  label: 'JA',
  name: '日本語',
  htmlLang: 'ja',

  meta: {
    title: 'Fadhil Nugraha · フルスタック開発者',
    description:
      'ジャカルタのフルスタック開発者、Muhamad Fadhil Nugraha のポートフォリオ。Laravel、React、.NET、PostgreSQL、Docker。',
  },

  nav: {
    about: '自己紹介',
    experience: '職歴',
    projects: 'プロジェクト',
    skills: 'スキル',
    contact: '連絡先',
    mainLabel: 'メインナビゲーション',
    openMenu: 'メニューを開く',
    closeMenu: 'メニューを閉じる',
    backToTop: 'トップへ戻る',
    language: '言語',
  },

  hero: {
    intro:
      'API、データベース、画面、デプロイまで、Webアプリを一貫して開発しています。現在はインドネシア労働省(Kemnaker)で労働行政サービスのアプリケーションを開発しています。',
    seeProjects: 'プロジェクトを見る',
    downloadCv: '履歴書をダウンロード',
    currentlyAt: '現在の所属:',
    codeComment: '// ご覧いただきありがとうございます',
    code: {
      role: 'フルスタック開発者',
      location: '南ジャカルタ',
      currently: 'Kemnaker',
      education: '情報システム学 学士',
    },
  },

  about: {
    command: 'cat about.md',
    title: '自己紹介',
    photoAlt: 'Muhamad Fadhil Nugraha の写真',
    photoMissing: 'public/foto.jpg がありません',
    paragraphs: [
      'パムラン大学で情報システムを学びました。JavaとPHPから始め、現在は主にLaravel、React、.NETを使っています。',
      'FPTソフトウェアでのインターンでは、コーディング以外にもプロジェクトマネジメント、ビジネス分析、DevOpsの業務を経験しました。そこでBRDを読み、ユーザーストーリーを書き、開発前にQAと相談する進め方が身につきました。',
      'コード以外では、ビジュアル制作も好きです。Kemnakerでは、SNS向けの3Dアニメーション動画、フライヤー、プレゼン資料、カルーセル投稿の制作にも携わっています。',
    ],
    facts: [
      { label: '学歴', value: 'パムラン大学 情報システム学 学士', note: '2021年 – 2026年' },
      { label: 'GPA', value: '3.58 / 4.00' },
      { label: '所在地', value: 'インドネシア・南ジャカルタ' },
      { label: '言語', value: 'インドネシア語(流暢)、英語(読解レベル)' },
    ],
  },

  experience: {
    command: 'git log --author=fadhil',
    title: '職歴',
    head: '現在',
  },

  experiences: {
    kemnaker: {
      period: '2026年8月 – 現在',
      role: 'システム・IT企画担当',
      org: 'インドネシア共和国 労働省(Kemnaker)',
      unit: '労働監督システム開発局 労働監督・労働安全衛生(K3)サービス',
      points: [
        '労働行政サービスのアプリケーション(KNK、PJKNK、PTSA来訪者受付)の開発と保守を担当。',
        'Laravel、React、PostgreSQLを用いて、バックエンドとフロントエンドの機能、REST API、データベース連携を開発。',
        'DockerとDocker Composeでアプリケーションをデプロイし、デバッグや機能修正に対応。',
        '3Dアニメーション動画、プレゼン資料、フライヤー、カルーセル投稿など、広報・教育用コンテンツを制作。',
      ],
    },
    fpt: {
      period: '2026年4月 – 2026年8月',
      role: 'ITインターン(ローテーションプログラム)',
      org: 'FPT Software Indonesia',
      unit: 'プロジェクトマネジメント、ビジネス分析、DevOps、ソフトウェア開発',
      points: [
        'プロジェクトマネジメント、ビジネス分析、DevOps、ソフトウェア開発の4部門をローテーションで経験。',
        'BRD、ユーザーストーリー、UML図、プロジェクト計画書を作成。',
        'AWSインフラを設計し、Dockerを導入。',
        'アジャイルチームの一員として、Timesheet Submissionアプリの開発に参加。',
      ],
    },
  },

  projectsSection: {
    command: 'ls ~/projects',
    title: 'プロジェクト',
    subtitle: 'Kemnaker、FPTソフトウェア、卒業研究で開発したアプリケーションです。',
    techLabel: '使用技術',
  },

  linkTypes: {
    figma: 'Figmaデザイン',
    demo: 'アプリを見る',
    repo: 'ソースコード',
  },

  projects: {
    knk: {
      title: 'KNK・PJKNK 申請サービス',
      org: 'Kemnaker',
      role: 'フルスタック開発者',
      period: '2026年10月 – 現在',
      summary: '労働監督分野におけるKNK・PJKNKのデータと申請を管理するアプリケーションです。',
      points: [
        '開発タスクリストに沿って、REST APIとバックエンド機能を開発。',
        '申請の下書き、申請一覧・詳細、申請取り消し、担当者(カデル)データの機能を実装。',
        '業務プロセスが要件どおりに動くよう、機能修正、データ検証の追加、デバッグを実施。',
        'データベースの構築、Docker Composeによるデプロイ、Gitによるコード管理を担当。',
      ],
    },
    ptsa: {
      title: 'PTSA 来訪者受付システム',
      org: 'Kemnaker',
      role: 'フルスタック開発者',
      period: '2026年8月 – 2026年10月',
      summary: '紙の来訪者記録を置き換え、窓口の事務サービス管理を支援するデジタル受付簿です。',
      points: [
        'フロントエンドとバックエンドの両方を開発し、REST APIとデータベースを連携。',
        'サービス満足度アンケート、分析ダッシュボード、CSVレポート出力を実装。',
        '証憑ファイルのアップロードとフォーム検証を追加し、利用者の意見をもとに不具合を修正。',
        'Docker Composeでデプロイし、サーバーを設定。',
      ],
    },
    timesheet: {
      title: 'Timesheet Submission System',
      org: 'FPT Software Indonesia',
      role: 'フルスタック開発者',
      period: '2026年4月 – 2026年8月',
      summary: '社員のタイムシートの記録と承認をデジタル化する社内アプリケーションです。',
      points: [
        'Master Data、My Timesheet、Project Assignmentの各モジュールを開発。',
        'ASP.NET Core Web APIのバックエンドと、React・TypeScriptのフロントエンドを連携。',
        'Entity Framework CoreとSQL Serverで、クエリとデータベースマイグレーションを管理。',
        'アジャイルチームでビジネスアナリスト、QA、他の開発者と協力し、UATで見つかった不具合を修正。',
      ],
    },
    skripsi: {
      title: '車両整備予約スケジューリング',
      org: '卒業研究',
      role: '開発者',
      period: '2025年1月 – 2025年8月',
      summary:
        'Microsoft Excelによる手作業の順番待ち管理を置き換える、Webベースの車両整備予約・順番待ちシステムです。',
      points: [
        '優先度スケジューリングと最短ジョブ優先(SJF)アルゴリズムを用い、優先度と作業見込み時間で順番を並べ替え。',
        'オンライン予約、取引管理、自動順番待ち、レポート機能を開発。',
        '要件分析、UML設計、実装、ブラックボックステスト、UATまで、SDLC全体を担当。',
      ],
    },
  },

  skillsSection: {
    command: 'cat skills.json',
    title: 'スキル',
  },

  skills: [
    { key: 'languages', items: ['PHP', 'JavaScript', 'TypeScript', 'C#', 'Java', 'SQL'] },
    { key: 'frameworks', items: ['Laravel', 'React', 'ASP.NET Core', 'Entity Framework Core', 'CodeIgniter', 'Bootstrap'] },
    { key: 'databases', items: ['PostgreSQL', 'SQL Server', 'MySQL', 'Redis'] },
    { key: 'tools', items: ['Docker', 'Docker Compose', 'Nginx', 'Git', 'Azure DevOps', 'AWS', 'VS Code', 'Visual Studio'] },
    { key: 'workflow', items: ['アジャイル', 'BRD', 'ユーザーストーリー', 'UML', 'UAT', 'ブラックボックステスト'] },
    { key: 'visual', items: ['3Dアニメーション', 'フライヤー', 'プレゼン資料', 'カルーセル投稿'] },
  ],

  contact: {
    command: './contact.sh',
    title: 'お気軽にご連絡ください',
    subtitle:
      'プロジェクトや求人のご相談、仕事についてのご質問など、WhatsAppかメールでご連絡いただくのが一番早いです。',
    copy: 'コピー',
    copied: 'コピーしました ✓',
    chatWhatsapp: 'WhatsAppで連絡',
    whatsappMessage: 'Fadhilさん、こんにちは。ポートフォリオを拝見し、ご連絡しました。',
    builtWith: 'React + Vite で制作',
  },
}
