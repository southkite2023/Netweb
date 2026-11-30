import { quotaRelease } from './quotaHub.js'

export const projects = [
  {
    id: '001',
    title: {
      zh: '星账 Astracct',
      en: 'Astracct',
      ja: 'Astracct',
    },
    summary: {
      zh: '所有余额，一眼看清。集中查看 API 与云账户余额，Android、Windows、macOS、Linux 测试版开放下载，iOS 提供网页应用。',
      en: 'Every balance. One clear view. A dashboard for API and cloud balances, available as Android, Windows, macOS and Linux test releases, with an iOS web app.',
      ja: 'すべての残高をひと目で。APIとクラウドの残高をまとめるAndroid・Windows・macOS・Linuxのテスト版とiOS Webアプリを公開中。',
    },
    description: {
      zh: 'Astracct 将分散在不同服务中的余额与用量集中展示，支持按 AI 订阅、云服务器和节点订阅分类管理账户。项目采用 MIT 许可；当前 Android 版本为公开测试版，服务商支持范围与配置说明请参阅 GitHub 仓库。',
      en: 'Astracct brings balances and usage from different services into one dashboard, with accounts grouped into AI subscriptions, cloud servers and node subscriptions. The project is MIT licensed. The current Android release is a public test version; see GitHub for supported providers and setup instructions.',
      ja: 'Astracctは各サービスの残高と使用量をまとめ、AIサブスクリプション・クラウドサーバー・ノードサブスクリプションに分類してアカウントを管理できます。MITライセンスで公開しています。Android版は公開テスト版です。対応プロバイダーと設定方法はGitHubをご覧ください。',
    },
    status: { zh: '公开测试', en: 'Public testing', ja: '公開テスト中' },
    type: { zh: '开源 / 余额与用量管理', en: 'Open source / Usage management', ja: 'オープンソース / 残高・使用量管理' },
    get version() { return quotaRelease.latestVersion },
    repository: 'https://github.com/southkite2023/quota-hub',
    year: '2026',
    image: new URL('../assets/projects/project-001-cover.webp', import.meta.url).href,
    imageWidth: 1200, imageHeight: 675,
  },
  {
    id: '002',
    title: {
      zh: '星垣 ASTERION SMP',
      en: '星垣 ASTERION SMP',
      ja: '星垣 ASTERION SMP',
    },
    summary: {
      zh: '我的世界服务器 Beyond the Stars, Build Our World.',
      en: 'Minecraft server. Beyond the Stars, Build Our World.',
      ja: 'Minecraftサーバー Beyond the Stars, Build Our World.',
    },
    description: {
      zh: '一个专注原版玩法的纯净生存服务器。服务器地址：mc.yuashie.cn，版本：26.3。',
      en: 'A vanilla survival server focused on the original Minecraft experience. Server: mc.yuashie.cn. Version: 26.3.',
      ja: 'Minecraft本来の体験を楽しむバニラサバイバルサーバーです。サーバー：mc.yuashie.cn、バージョン：26.3。',
    },
    status: { zh: '纯净生存', en: 'Vanilla Survival', ja: 'バニラサバイバル' },
    type: { zh: '游戏服务器', en: 'Game server', ja: 'ゲームサーバー' },
    version: '26.3',
    year: '2026',
    image: new URL('../assets/projects/project-002-night.webp', import.meta.url).href,
    imageLight: new URL('../assets/projects/project-002-day.webp', import.meta.url).href,
    imageWidth: 1600, imageHeight: 900,
  },
  {
    id: '003',
    title: {
      zh: '电离层情书',
      en: 'Yuashie Radio',
      ja: 'Yuashie Radio',
    },
    summary: {
      zh: '业余无线电通联日志与电子 QSL 平台，支持 ADIF 日志导入导出。',
      en: 'Amateur radio logbook and electronic QSL platform with ADIF import and export.',
      ja: 'ADIF入出力に対応するアマチュア無線のQSOログ・電子QSLプラットフォーム。',
    },
    description: {
      zh: '绑定自己的呼号与 A / B / C 操作技术能力类别，建立 📻 无线电身份，保存完整 QSO 通联记录，上传自己的 QSL 设计，并与本站其他无线电爱好者交换电子 QSL 卡片。',
      en: 'Bind your callsign and A/B/C operator class, establish a 📻 radio identity, keep complete QSO records, upload your own QSL artwork, and exchange electronic QSL cards with other operators on Yuashie.',
      ja: 'コールサインとA/B/C操作クラスを登録して📻無線IDを作成し、QSO記録を保存、自作QSLをアップロードし、Yuashie内の他の無線家と電子QSLを交換できます。',
    },
    status: { zh: 'Beta 上线', en: 'Beta live', ja: 'Beta公開中' },
    type: { zh: '业余无线电 / Web 应用', en: 'Amateur Radio / Web App', ja: 'アマチュア無線 / Webアプリ' },
    version: '0.4.0',
    year: '2026',
    image: new URL('../assets/projects/project-003-night.webp', import.meta.url).href,
    imageLight: new URL('../assets/projects/project-003-day.webp', import.meta.url).href,
    imageWidth: 1600, imageHeight: 900,
  },
  {
    id: '004',
    title: { zh: 'ACG Calendar', en: 'ACG Calendar', ja: 'ACG Calendar' },
    summary: {
      zh: '自选游戏日程与动漫排期，订阅到你的日历。',
      en: 'Choose game schedules and anime airings for your calendar.',
      ja: 'ゲームの予定とアニメの放送日を選んで購読。',
    },
    description: {
      zh: '选择关注的游戏与当季动漫，通过固定链接订阅版本更新、卡池与播出日程。',
      en: 'Select games and seasonal anime, then subscribe to updates, banners and airings with a stable calendar URL.',
      ja: 'ゲームと今期アニメを選び、更新・ガチャ・放送予定を固定URLで購読できます。',
    },
    status: { zh: '已上线', en: 'Live', ja: '公開中' },
    type: { zh: '游戏 / 动漫 / 订阅日历', en: 'Games / Anime / Subscription calendar', ja: 'ゲーム / アニメ / 購読カレンダー' },
    repository: 'https://github.com/southkite2023/yuashie-calendar',
    repositoryLabel: { zh: '在 GitHub 查看日历企划', en: 'View the calendar on GitHub', ja: 'GitHubでカレンダー企画を見る' },
    note: { zh: '开发进度与实施路线以 GitHub 仓库为准。', en: 'Follow the GitHub repository for progress and the roadmap.', ja: '開発状況とロードマップはGitHubをご覧ください。' },
    year: '2026',
    image: new URL('../assets/projects/project-004-night.webp', import.meta.url).href,
    imageLight: new URL('../assets/projects/project-004-day.webp', import.meta.url).href,
    imageWidth: 1600, imageHeight: 900,
  },
  {
    "id": "005",
    "title": {
        "zh": "雀镜 QueLens",
        "en": "QueLens",
        "ja": "雀鏡 QueLens"
    },
    "summary": {
        "zh": "面向微信小程序的成都血战到底与泸州鬼麻将牌型学习工具。",
        "en": "A hand-learning tool for Chengdu Blood Battle and Luzhou ghost mahjong on WeChat Mini Programs.",
        "ja": "成都「血戦到底」と瀘州鬼麻雀の牌形を学ぶWeChatミニプログラム。"
    },
    "description": {
        "zh": "开发版已支持手动录牌、成都算番与泸州鬼牌替代说明，完成开发工具模拟器验证。尚未正式发布；真机验收及小程序审核仍待完成。",
        "en": "The development build supports manual tile entry, Chengdu scoring and Luzhou ghost-tile explanations, verified in the developer-tools simulator. Physical-device acceptance and Mini Program review remain before release.",
        "ja": "開発版は手入力、成都の得点計算、瀘州の鬼牌置換説明に対応し、開発ツールで検証済みです。正式公開前の実機確認とミニプログラム審査は未完了です。"
    },
    "status": {
        "zh": "开发中 · 尚未发布",
        "en": "In development · Unreleased",
        "ja": "開発中・未公開"
    },
    "type": {
        "zh": "微信小程序 / 麻将学习",
        "en": "WeChat Mini Program / Mahjong learning",
        "ja": "WeChat / 麻雀学習"
    },
    "repository": "https://github.com/southkite2023/QueLens",
    "repositoryLabel": {
        "zh": "在 GitHub 查看项目",
        "en": "View project on GitHub",
        "ja": "GitHubでプロジェクトを見る"
    },
    "note": {
        "zh": "目前先展示项目介绍，尚未接入本站功能。开发进度以 GitHub 仓库为准。",
        "en": "Introduction only; functionality is not integrated into this site. Follow GitHub for progress.",
        "ja": "現在は紹介のみで、機能は本サイトに未接続です。進捗はGitHubをご覧ください。"
    },
    "year": "2026",
    "imageWidth": 1600,
    "imageHeight": 900,
    image: new URL('../assets/projects/project-005-night.webp', import.meta.url).href,
    imageLight: new URL('../assets/projects/project-005-day.webp', import.meta.url).href,
  },
  {
    "id": "006",
    "title": {
        "zh": "Minecraft Mod",
        "en": "Minecraft Mod",
        "ja": "Minecraft Mod"
    },
    "summary": {
        "zh": "Minecraft Java 版 Fabric 模组集合，从 Yuashie Core 基础工程起步。",
        "en": "A collection of Minecraft Java Fabric mods, starting with the Yuashie Core foundation.",
        "ja": "Yuashie Coreを起点とするMinecraft Java版Fabric MOD集。"
    },
    "description": {
        "zh": "Yuashie Core 面向 Minecraft 26.2。开发候选已加入状态查询、管理员配置重载及无效配置保留，并通过独立服务器验证。客户端交互与普通玩家权限仍待验收；本站暂不提供正式安装包。原创代码采用 MIT 许可。",
        "en": "Yuashie Core targets Minecraft 26.2. The development candidate adds status queries, admin configuration reload and preservation of valid settings on invalid input, verified on an isolated server. Client interaction and ordinary-player permissions still need acceptance; no official package is offered here. Original code is MIT licensed.",
        "ja": "Yuashie CoreはMinecraft 26.2向けです。開発候補版に状態表示、管理者の設定再読込、不正な設定時の旧値保持を追加し、独立サーバーで検証しました。画面操作と一般プレイヤー権限は未検証で、正式パッケージは未配布です。独自コードはMITライセンスです。"
    },
    "status": {
        "zh": "开发中 · 尚未发布",
        "en": "In development · Unreleased",
        "ja": "開発中・未公開"
    },
    "type": {
        "zh": "Minecraft / Fabric 模组",
        "en": "Minecraft / Fabric mods",
        "ja": "Minecraft / Fabric MOD"
    },
    "repository": "https://github.com/southkite2023/Minecraft-Mods",
    "repositoryLabel": {
        "zh": "在 GitHub 查看项目",
        "en": "View project on GitHub",
        "ja": "GitHubでプロジェクトを見る"
    },
    "note": {
        "zh": "目前先展示项目介绍，尚未接入本站功能。开发进度以 GitHub 仓库为准。",
        "en": "Introduction only; functionality is not integrated into this site. Follow GitHub for progress.",
        "ja": "現在は紹介のみで、機能は本サイトに未接続です。進捗はGitHubをご覧ください。"
    },
    "year": "2026",
    "imageWidth": 1600,
    "imageHeight": 900,
    image: new URL('../assets/projects/project-006-night.webp', import.meta.url).href,
    imageLight: new URL('../assets/projects/project-006-day.webp', import.meta.url).href,
  },
  {
    "id": "007",
    "title": {
        "zh": "GamePulse",
        "en": "GamePulse",
        "ja": "GamePulse"
    },
    "summary": {
        "zh": "开源的跨设备游戏匹配检测与通知项目，正在验证英雄联盟与微信通知原型。",
        "en": "Open-source cross-device matchmaking notifications, with a League of Legends and WeChat prototype under validation.",
        "ja": "ゲームのマッチング検出と端末間通知を目指すオープンソース企画。LoL・WeChat通知の試作を検証中。"
    },
    "description": {
        "zh": "原型通过本地画面识别检测英雄联盟匹配提示，并连接微信测试号通知；已补充重启后的绑定保存与重复通知保护。Windows 11 实战、正式微信权限和安装包仍待验证，尚未正式发布。项目采用 MIT 许可。",
        "en": "The prototype detects League of Legends match prompts from local screen images and connects to WeChat test-account notifications, with persistent pairing and duplicate protection across restarts. Windows 11 live matches, production WeChat access and installers remain unverified. It is unreleased and MIT licensed.",
        "ja": "試作版はローカル画面からLoLのマッチング通知を検出し、WeChatテストアカウントに接続します。再起動後のペアリング保存と重複通知防止を追加しました。Windows 11実戦、正式WeChat権限、インストーラーは未検証です。未公開・MITライセンスです。"
    },
    "status": {
        "zh": "开发中 · 尚未发布",
        "en": "In development · Unreleased",
        "ja": "開発中・未公開"
    },
    "type": {
        "zh": "游戏 / 跨设备通知",
        "en": "Games / Cross-device notifications",
        "ja": "ゲーム / 端末間通知"
    },
    "repository": "https://github.com/southkite2023/gamepulse",
    "repositoryLabel": {
        "zh": "在 GitHub 查看项目",
        "en": "View project on GitHub",
        "ja": "GitHubでプロジェクトを見る"
    },
    "note": {
        "zh": "目前先展示项目介绍，尚未接入本站功能。开发进度以 GitHub 仓库为准。",
        "en": "Introduction only; functionality is not integrated into this site. Follow GitHub for progress.",
        "ja": "現在は紹介のみで、機能は本サイトに未接続です。進捗はGitHubをご覧ください。"
    },
    "year": "2026",
    "imageWidth": 1600,
    "imageHeight": 900,
    image: new URL('../assets/projects/project-007-night.webp', import.meta.url).href,
    imageLight: new URL('../assets/projects/project-007-day.webp', import.meta.url).href,
  },
]

export function localizedField(project, field, locale) {
  return project[field]?.[locale] ?? project[field]?.en ?? project[field]
}
