export type Locale = 'zh' | 'en';

export type IllustrationKey = 'aoe4' | 'muyu' | 'christmas' | 'mdtool' | 'opensource';

export interface LocalizedText {
  zh: string;
  en: string;
}

export interface ProjectItem {
  /** 唯一标识，用于目录定位与弹窗 */
  id: string;
  /** 作品/折腾项目名称（以珊瑚红斜体高亮） */
  title: string;
  /** 年份或阶段标注 */
  year: string;
  /** 内置线稿插画类型 */
  illustration: IllustrationKey;
  /** 可选：如果你有自己的图片，填入 /img/xxx.png 或 svg 路径即可替换内置线稿 */
  customImage?: string;
  /** 杂志拼贴中插画靠左还是靠右 */
  side: 'left' | 'right';
  /** 是否作为跨栏封面主打故事展示 */
  featured?: boolean;
  /** 可选：项目演进历程节点（如 移动端 → 小程序 → PC 端 → 网页端 → kuforaoe & Hub） */
  milestones?: {
    zh: string[];
    en: string[];
  };
  /** 首页图文环绕的正文（像杂志碎碎念一样，2~4 句效果最好） */
  summary: LocalizedText;
  /** 点击打开详情抽屉后的补充说明 */
  details: LocalizedText;
  /** 技术栈或关键词标签 */
  tags: string[];
  /** 站内路由（例如 '/muyu'），点击按钮可直接进入 */
  internalRoute?: string;
  /** 主外部链接（优先放在线演示 / 发布页 / 仓库） */
  externalUrl?: string;
  /** 可选第二个链接（例如 GitHub 源码仓库或历史网页版） */
  repoUrl?: string;
  /** 详情页主操作按钮文案 */
  actionLabel?: LocalizedText;
  /** 详情页副操作按钮文案 */
  repoLabel?: LocalizedText;
}

export interface FriendLink {
  name: string;
  url: string;
  note?: LocalizedText;
}

export interface FavoriteItem {
  label: string;
  /** 真实图标路径（放在 public/icons/ 下），优先显示 */
  icon?: string;
  /** 备用符号点缀（无 icon 时显示） */
  mark?: string;
  url?: string;
}

export interface SiteConfig {
  profile: {
    name: string;
    cnName: string;
    avatar: string;
    greeting: string;
    statusBadge: LocalizedText;
    tagline: LocalizedText;
    aboutNote: LocalizedText;
    avatarTips: {
      zh: string[];
      en: string[];
    };
    contacts: {
      github: string;
      githubHandle: string;
      email: string;
      qq: string;
    };
  };
  /** 首页杂志拼贴展示的作品/小玩意，按顺序排布，随时增删 */
  projects: ProjectItem[];
  /** 好友链接 */
  friends: FriendLink[];
  /** 底部 Special Thanks / 致谢与关注清单 */
  favorites: FavoriteItem[];
  /** 电子木鱼默认预设心愿 */
  muyuWishes: string[];
}

/**
 * ============================================================
 *  站点总配置文件 — 以后更新个人信息、项目、友链、致谢墙只需改这里
 * ============================================================
 */
export const siteConfig: SiteConfig = {
  profile: {
    name: 'Jinze',
    cnName: '槿泽',
    avatar: '/img/jinze.jpg',
    greeting: 'Hello.',
    statusBadge: {
      zh: '日常躺尸 · 偶尔手痒写点东西',
      en: 'AFK most days · shipping random builds',
    },
    tagline: {
      zh: 'GitHub 签名写着「躺尸」，但一打起《帝国时代 4》或看到不顺手的工具就会忍不住动手写个助手、搓个网页小玩具，顺便给喜欢的开源项目修修 Windows 兼容。',
      en: 'Bio says AFK, yet somehow still building Age of Empires IV companions, playful web toys, and Windows fixes for open-source repos.',
    },
    aboutNote: {
      zh: '不写正经长篇博客了，这里只留自己折腾过的东西、电子木鱼和几位老朋友的传送门。',
      en: 'No formal blog here—just builds I enjoyed making, a digital woodblock, and portals to friends.',
    },
    avatarTips: {
      zh: [
        '躺尸中，勿cue 💤',
        '功德 +1 ✨',
        '别晃了，农民要闲置了！',
        '点右上角台灯可以开关灯！',
        '你好呀，随便逛逛～',
      ],
      en: [
        'Currently AFK 💤',
        'Merit +1 ✨',
        'Idle villagers alert!',
        'Click the table lamp to toggle light!',
        'Welcome, feel free to poke around~',
      ],
    },
    contacts: {
      github: 'https://github.com/Jinzedev',
      githubHandle: 'Jinzedev',
      email: '1791209985@qq.com',
      qq: '1791209985',
    },
  },

  projects: [
    {
      id: 'kuforaoe',
      title: 'kuforaoe',
      year: '2025 — NOW',
      illustration: 'aoe4',
      side: 'left',
      featured: true,
      milestones: {
        zh: ['移动端', '微信小程序', 'PC 客户端', '网页端', 'kuforaoe & Hub'],
        en: ['Mobile App', 'WeChat Mini', 'PC Client', 'Web App', 'kuforaoe & Hub'],
      },
      summary: {
        zh: '是我们为《帝国时代 4》一路折腾出来的项目演进线。最开始只是自己搓了个移动端查战绩小助手（帝国侦察兵），接着顺手做出微信小程序、迭代了三十多版的 PC 客户端和网页端，直到如今演变成更完整的 kuforaoe 与 Hub——从查战绩、看对局，一步步走向录像解析、宏观战术推荐与社区中心。',
        en: 'traces our ongoing journey building tools for Age of Empires IV. What began as a solo mobile match-lookup helper grew into a WeChat Mini Program, 35+ PC desktop releases, and a web app—evolving into today’s kuforaoe and Hub for replay analysis, macro strategy coaching, and community tools.',
      },
      details: {
        zh: '回头看这条路线还挺梦幻的：从最初单打独斗写 Expo 移动端、补微信小程序、折腾 PC 桌面发版与 Next.js 网页版，到现在和伙伴一起做 kuforaoe（高分局录像同步、战术分类与对局顾问）与 Hub。每一代形态都在解决打帝国时最真实的痛点。',
        en: 'From an Expo mobile prototype to WeChat Mini Program, PC desktop builds, Next.js web edition, and now co-building kuforaoe (high-Elo replay pipelines & macro strategy advisor) alongside Hub—every iteration grew directly out of real matches.',
      },
      tags: ['AoE4', 'kuforaoe', 'Hub', 'TypeScript', 'Python'],
      externalUrl: 'https://github.com/GameKalani/kuforaoe',
      repoUrl: 'https://aoe4-scout.vercel.app',
      actionLabel: {
        zh: '查看 kuforaoe 仓库 ↗',
        en: 'View kuforaoe Repo ↗',
      },
      repoLabel: {
        zh: '帝国侦察兵网页版 ↗',
        en: 'Scout Web Edition ↗',
      },
    },
    {
      id: 'muyu',
      title: '电子木鱼',
      year: '2024 — 2026',
      illustration: 'muyu',
      side: 'right',
      summary: {
        zh: '是一个随时可以敲两下的赛博减压小玩具。支持空格连击、自定义飘字心愿、三档自动敲木鱼，还有打开就会莫名平静下来的沉浸佛乐。排位连跪或者改 Bug 改到怀疑人生的时候敲一敲，胜率不一定涨，但心气会顺很多。',
        en: 'is a tiny cyber woodblock you can tap whenever debugging or ranked matches get existential. Hit Space to chain strikes, customize floating wishes, set an auto-tap tempo, or switch on ambient mode.',
      },
      details: {
        zh: '最初随手做在老博客里，现在彻底翻新成了纸感风格。支持本地保存功德计数、连续敲击多条飘字互不吞字、三档自动敲节奏，右上角同样支持台灯昼夜切换。',
        en: 'Rebuilt in the same paper-and-ink aesthetic with localStorage merit persistence, multi-strike floating text, adjustable auto-knock speed, and synced lamp theming.',
      },
      tags: ['Interactive Toy', 'Web Audio', 'React'],
      internalRoute: '/muyu',
      actionLabel: {
        zh: '立即去敲两下 →',
        en: 'Tap the Woodblock →',
      },
    },
    {
      id: 'gesture-christmas',
      title: '手势圣诞魔法',
      year: '2025',
      illustration: 'christmas',
      side: 'left',
      summary: {
        zh: '（Gesture Christmas Magic）是一个调用摄像头做实时手势识别的圣诞粒子互动网页。对着屏幕挥挥手就能操控光影与粒子散聚，当时还专门折腾了一版移动端竖屏适配，算是送给冬夜的一点赛博仪式感。',
        en: '(Gesture Christmas Magic) is a camera-driven hand-gesture interactive canvas filled with winter particle magic. Wave at the screen to control the scene—complete with mobile portrait fixes for a touch of cyber holiday spirit.',
      },
      details: {
        zh: '纯前端实时视频流镜像捕捉叠加全屏 Canvas 粒子舞台，支持桌面与移动端体验（需授予摄像头权限）。点下面可以直接打开线上版本试试。',
        en: 'Combines mirrored webcam hand tracking with a full-viewport interactive particle canvas. Works on both desktop and mobile browsers (camera permission required).',
      },
      tags: ['Canvas', 'Hand Tracking', 'Web Toy'],
      externalUrl: 'https://gesture-christmas-magic-nu.vercel.app',
      repoUrl: 'https://github.com/Jinzedev/gesture-christmas-magic',
      actionLabel: {
        zh: '在线体验魔法 ↗',
        en: 'Try Live Demo ↗',
      },
      repoLabel: {
        zh: 'GitHub 源码',
        en: 'Source Code',
      },
    },
    {
      id: 'markdown-rename',
      title: 'Markdown 图片重命名',
      year: '2025',
      illustration: 'mdtool',
      side: 'right',
      summary: {
        zh: '起因是写 Markdown 文档时强迫症犯了——实在受不了满文件夹的 image-20250428.png，想把图片按文档里的描述批量重命名并自动更新引用路径。懒得手动改，干脆用 Python 写了个带拖放、进度反馈、中英切换和深浅主题的桌面小工具。',
        en: 'was born from Markdown perfectionism—tired of folders full of timestamped screenshots, I built a Python desktop utility that renames referenced images from their alt descriptions and updates links across entire directories.',
      },
      details: {
        zh: '支持单文件或整个文件夹批量拖放处理，自动保持 Markdown 图片路径引用一致，并自带进度条、中英文界面与明暗主题切换。',
        en: 'Supports drag-and-drop for single files or nested folders, keeps all Markdown image references in sync, and includes progress feedback, bilingual UI, and light/dark themes.',
      },
      tags: ['Python', 'Desktop Utility', 'Markdown'],
      externalUrl: 'https://github.com/Jinzedev/markdown_rename_tool',
      actionLabel: {
        zh: '查看 GitHub 仓库 ↗',
        en: 'View on GitHub ↗',
      },
    },
    {
      id: 'open-source-prs',
      title: '开源修修补补录',
      year: '2024 — 2026',
      illustration: 'opensource',
      side: 'left',
      summary: {
        zh: '记录了平时闲逛 GitHub 时顺手提过的一堆 PR：给 Rust 框架 Salvo 补示例注释和 Skill 文档，给 RAYLINE 与 Viso 修 Windows 兼容和桌面标题栏，也帮一些开源项目同步过中文文档与跨平台脚本。',
        en: 'collects the pull requests I casually drop while roaming GitHub—example docs for Rust’s Salvo, Windows fixes & desktop chrome for RAYLINE and Viso, plus localization and cross-platform script patches.',
      },
      details: {
        zh: '不算什么惊天动地的大提交，大多都是自己作为 Windows 用户踩到坑、顺手修好再提回去的小补丁，能帮后来者少踩一次坑就很开心。',
        en: 'Mostly practical patches—fixing Windows paths, build tooling, and docs whenever I bump into a sharp edge so the next person doesn’t have to.',
      },
      tags: ['Rust', 'Salvo', 'Windows', 'Open Source'],
      externalUrl: 'https://github.com/Jinzedev',
      actionLabel: {
        zh: '去 GitHub 主页看看 ↗',
        en: 'Explore GitHub Profile ↗',
      },
    },
  ],

  friends: [
    {
      name: '猫猫的 Blog',
      url: 'https://kira-pgr.github.io',
      note: { zh: 'kira-pgr.github.io', en: 'kira-pgr.github.io' },
    },
    {
      name: '狗狗的 Blog',
      url: 'https://weepingdogel.github.io',
      note: { zh: 'weepingdogel.github.io', en: 'weepingdogel.github.io' },
    },
    {
      name: 'Me0w00f Technology',
      url: 'https://blog.me0w00f.tech/',
      note: { zh: 'blog.me0w00f.tech', en: 'blog.me0w00f.tech' },
    },
    {
      name: '冷少的 Blog',
      url: 'https://doomwatcher2004.github.io/',
      note: { zh: 'doomwatcher2004.github.io', en: 'doomwatcher2004.github.io' },
    },
  ],

  /**
   * Special Thanks — 精选致谢与常用生态（图标全部本地化保存在 public/icons/）
   */
  favorites: [
    {
      label: 'me0w00f',
      icon: '/icons/me0w00f.jpg',
      url: 'https://github.com/me0w00f',
    },
    {
      label: 'RAYLINE',
      icon: '/icons/rayline.svg',
      url: 'https://github.com/EnSue-Laboratories/RAYLINE',
    },
    {
      label: 'Conflux',
      icon: '/icons/conflux.svg',
      url: 'https://github.com/ConfluxAI-Labs/Conflux',
    },
    {
      label: 'Sakura Arena',
      icon: '/icons/sakura-arena.svg',
      url: 'https://github.com/EnSue-Laboratories/sakura-arena',
    },
    {
      label: 'Rust',
      icon: '/icons/rust.svg',
      url: 'https://www.rust-lang.org/',
    },
    {
      label: 'Flutter',
      icon: '/icons/flutter.svg',
      url: 'https://flutter.dev/',
    },
    {
      label: 'Age of Empires IV',
      icon: '/icons/aoe4.jpg',
      url: 'https://www.ageofempires.com/games/age-of-empires-iv/',
    },
    {
      label: 'Salvo',
      icon: '/icons/salvo.svg',
      url: 'https://github.com/salvo-rs/salvo',
    },
    {
      label: 'Vite+',
      icon: '/icons/viteplus.svg',
      url: 'https://viteplus.dev/',
    },
    {
      label: 'Viso',
      icon: '/icons/viso.png',
      url: 'https://github.com/visoui/viso',
    },
    {
      label: 'Godot Engine',
      icon: '/icons/godot.svg',
      url: 'https://godotengine.org/',
    },
    {
      label: 'Expo',
      icon: '/icons/expo.png',
      url: 'https://expo.dev/',
    },
    {
      label: 'awesome-design-md',
      icon: '/icons/designmd.png',
      url: 'https://github.com/VoltAgent/awesome-design-md',
    },
    {
      label: 'Forairaaaaa',
      icon: '/icons/forairaaaaa.jpg',
      url: 'https://forairaaaaa.github.io/',
    },
  ],

  muyuWishes: [
    '功德 +1，诸神保佑',
    '排位连胜，功德 +1',
    'Bug -1，功德 +1',
    '平安喜乐，功德 +1',
    '烦恼 -1，功德 +1',
  ],
};
