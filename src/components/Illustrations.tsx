import type { IllustrationKey } from '../data/siteConfig';

interface LampProps {
  isDark: boolean;
  onToggle: () => void;
  ariaLabel: string;
}

/**
 * 桌边台灯（致敬 forairaaaaa.github.io 的台灯明暗切换彩蛋）
 * 暗色模式为未点亮状态，点击拉绳切换浅色模式时亮起暖光
 */
export function TableLamp({ isDark, onToggle, ariaLabel }: LampProps) {
  return (
    <button
      type="button"
      className={`table-lamp ${isDark ? 'is-off' : 'is-on'}`}
      onClick={onToggle}
      aria-label={ariaLabel}
      title={ariaLabel}
    >
      <svg viewBox="0 0 88 124" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        {/* 开灯暖色光晕 */}
        <ellipse className="lamp-glow" cx="44" cy="56" rx="36" ry="34" fill="url(#lampGlowGrad)" />
        <defs>
          <radialGradient id="lampGlowGrad" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.34" />
            <stop offset="60%" stopColor="#f5c97a" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#f5c97a" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 灯罩顶盖 */}
        <ellipse cx="44" cy="18" rx="15" ry="5.5" stroke="currentColor" strokeWidth="1.4" />
        {/* 灯罩侧面等轴测线条 */}
        <path
          d="M29 18 L18 52 C18 58 29.5 63 44 63 C58.5 63 70 58 70 52 L59 18"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {/* 灯罩内侧细节折线 */}
        <path
          d="M35 23 L29 59 M44 23.5 L44 62.5 M53 23 L59 59"
          stroke="currentColor"
          strokeWidth="0.7"
          strokeOpacity="0.45"
        />
        <path
          d="M20.5 52 C24.5 47.5 33.5 45 44 45 C54.5 45 63.5 47.5 67.5 52"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeDasharray="2 2.5"
          strokeOpacity="0.5"
        />

        {/* 拉绳开关 */}
        <g className="lamp-cord">
          <path d="M55 61 L55 79" stroke="var(--accent)" strokeWidth="1.35" strokeLinecap="round" />
          <circle cx="55" cy="82" r="2.8" fill="var(--accent)" />
        </g>

        {/* 灯柱 */}
        <path d="M41.5 63 L41.5 102 M46.5 63 L46.5 102" stroke="currentColor" strokeWidth="1.35" />
        <ellipse cx="44" cy="71" rx="4.2" ry="1.8" stroke="currentColor" strokeWidth="1" />

        {/* 底座 */}
        <path
          d="M26 105 C26 101.2 34 99 44 99 C54 99 62 101.2 62 105 L62 110 C62 114 54 117 44 117 C34 117 26 114 26 110 Z"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <ellipse
          cx="44"
          cy="105"
          rx="18"
          ry="5.5"
          stroke="currentColor"
          strokeWidth="1.05"
          strokeOpacity="0.7"
        />
      </svg>
    </button>
  );
}

/** 手绘弯箭头，用于杂志风手写感注释 */
export function HandArrow({
  variant = 'down-left',
  className = '',
}: {
  variant?: 'down-left' | 'up-right' | 'down-right' | 'left-up';
  className?: string;
}) {
  const paths: Record<typeof variant, { body: string; head: string; viewBox: string }> = {
    'down-left': {
      viewBox: '0 0 42 28',
      body: 'M38 4 C26 4 14 10 8 22',
      head: 'M4 16 L7.5 23 L14.5 20',
    },
    'up-right': {
      viewBox: '0 0 40 26',
      body: 'M5 22 C14 19 25 14 34 5',
      head: 'M27 4.5 L34.5 4.5 L34 12',
    },
    'down-right': {
      viewBox: '0 0 40 28',
      body: 'M5 5 C17 6 27 12 33 22',
      head: 'M26 20 L33.5 23 L36 15.5',
    },
    'left-up': {
      viewBox: '0 0 42 26',
      body: 'M37 21 C26 20 14 14 7 5',
      head: 'M6 12 L6.5 4.5 L14 6',
    },
  };
  const cfg = paths[variant];
  return (
    <svg
      className={`hand-arrow ${className}`}
      viewBox={cfg.viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d={cfg.body} stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      <path
        d={cfg.head}
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** 社交极简图标 */
export function GithubIcon() {
  return (
    <svg viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
      <path d="M9 1.5a7.5 7.5 0 0 0-2.37 14.62c.38.07.52-.16.52-.36v-1.28c-2.1.46-2.55-.9-2.55-.9-.34-.87-.84-1.1-.84-1.1-.69-.47.05-.46.05-.46.76.05 1.16.78 1.16.78.68 1.16 1.77.82 2.2.63.07-.49.26-.82.48-1.01-1.68-.19-3.44-.84-3.44-3.73 0-.82.3-1.5.78-2.02-.08-.19-.34-.96.07-2 0 0 .64-.2 2.08.77a7.2 7.2 0 0 1 3.78 0c1.44-.97 2.08-.77 2.08-.77.41 1.04.15 1.81.07 2 .49.52.78 1.2.78 2.02 0 2.9-1.76 3.54-3.45 3.72.27.23.51.7.51 1.4v2.08c0 .2.14.43.52.36A7.5 7.5 0 0 0 9 1.5Z" />
    </svg>
  );
}

export function MailIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="3.5" width="14" height="11" rx="2" />
      <path d="m3.2 5.2 5.2 4a1 1 0 0 0 1.2 0l5.2-4" />
    </svg>
  );
}

export function QqIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 2.2c-2.5 0-4.2 1.8-4.2 4.6 0 .4.04.8.1 1.1-.95 1.1-1.6 2.5-1.5 3.4.08.6.55.7 1.15.3.28.9.85 1.65 1.6 2.15-.65.4-1.05.9-.9 1.35.15.45 1.25.55 2.45.25.4.1.85.15 1.3.15s.9-.05 1.3-.15c1.2.3 2.3.2 2.45-.25.15-.45-.25-.95-.9-1.35.75-.5 1.32-1.25 1.6-2.15.6.4 1.07.3 1.15-.3.1-.9-.55-2.3-1.5-3.4.06-.3.1-.7.1-1.1 0-2.8-1.7-4.6-4.2-4.6Z" />
      <circle cx="7.4" cy="6.6" r="0.65" fill="currentColor" stroke="none" />
      <circle cx="10.6" cy="6.6" r="0.65" fill="currentColor" stroke="none" />
      <path d="M7.6 8.6c.75.45 2.05.45 2.8 0" />
    </svg>
  );
}

/**
 * 6 套量身绘制的等轴测 / 版画风单色线稿插画
 * 全部基于 currentColor + 细微 --accent 点缀，明暗模式自动契合纸面
 */
export function ProjectIllustration({
  kind,
  customImage,
  alt = '',
  className = '',
}: {
  kind: IllustrationKey;
  customImage?: string;
  alt?: string;
  className?: string;
}) {
  if (customImage) {
    return (
      <img
        src={customImage}
        alt={alt}
        className={`project-custom-img ${className}`}
        draggable={false}
      />
    );
  }

  switch (kind) {
    case 'aoe4':
      return (
        <svg
          className={`line-art ${className}`}
          viewBox="0 0 220 190"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* 底部战略沙盘地图菱形 */}
          <path
            d="M26 132 L110 92 L194 132 L110 172 Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="3 3.5"
            strokeOpacity="0.55"
          />
          {/* 等轴测城堡哨塔 */}
          <path
            d="M52 126 L52 66 L78 54 L104 66 L104 126 L78 138 Z"
            fill="var(--paper)"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <path d="M78 78 L78 138 M52 66 L78 78 L104 66" stroke="currentColor" strokeWidth="1.15" />
          {/* 城垛锯齿 */}
          <path
            d="M52 66 L52 56 L60 52 L60 59 L69 55 L69 48 L78 44 L87 48 L87 55 L96 59 L96 52 L104 56 L104 66"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          {/* 哨塔旗帜 */}
          <path d="M78 44 L78 20" stroke="var(--accent)" strokeWidth="1.35" strokeLinecap="round" />
          <path
            d="M78 21 L100 26 L78 33 Z"
            stroke="var(--accent)"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          {/* 箭孔与城门 */}
          <path
            d="M64 88 L64 98 M90 88 L90 98 M64 110 L64 120"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          {/* 右侧悬浮战绩仪表盘卡片（ELO 折线） */}
          <path
            d="M112 52 L192 34 L192 104 L112 122 Z"
            fill="var(--paper)"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M112 67 L192 49" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.55" />
          <text
            x="120"
            y="61"
            fill="currentColor"
            fontSize="8.5"
            fontFamily="var(--font-mono)"
            transform="skewY(-12.5) translate(0, 27)"
          >
            ELO · AOE4
          </text>
          {/* 胜率/ELO 上升折线 */}
          <path
            d="M122 106 L138 94 L152 98 L168 78 L182 68"
            stroke="var(--accent)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="182" cy="68" r="2.8" fill="var(--accent)" />
          <circle
            cx="152"
            cy="98"
            r="2.2"
            stroke="var(--accent)"
            strokeWidth="1.2"
            fill="var(--paper)"
          />
        </svg>
      );

    case 'muyu':
      return (
        <svg
          className={`line-art ${className}`}
          viewBox="0 0 220 190"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* 底部投影椭圆 */}
          <ellipse
            cx="112"
            cy="158"
            rx="68"
            ry="14"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="3 4"
            strokeOpacity="0.45"
          />
          {/* 声波涟漪 */}
          <path
            d="M150 42 C164 49 172 60 174 73"
            stroke="var(--accent)"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <path
            d="M158 32 C176 41 187 56 189 74"
            stroke="var(--accent)"
            strokeWidth="1"
            strokeLinecap="round"
            strokeOpacity="0.6"
          />
          <text x="146" y="28" fill="var(--accent)" fontSize="12" fontFamily="var(--font-mono)">
            +1
          </text>

          {/* 敲击木槌 */}
          <g transform="rotate(-18 68 58)">
            <path
              d="M28 52 L106 58 L106 65 L28 62 Z"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <ellipse cx="112" cy="61.5" rx="13" ry="11" stroke="currentColor" strokeWidth="1.45" />
            <path
              d="M106 54 C112 52 118 55 120 60"
              stroke="currentColor"
              strokeWidth="0.85"
              strokeOpacity="0.55"
            />
          </g>

          {/* 木鱼主体等轴测线稿 */}
          <path
            d="M48 122 C44 92 72 68 114 68 C154 68 180 86 182 110 C183 118 179 124 172 126 L112 122 C102 121 96 127 97 134 C98 140 106 144 118 142 L175 134 C172 149 148 159 112 159 C76 159 50 144 48 122 Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M172 126 L160 120 L108 117 C96 116 89 124 91 133"
            stroke="currentColor"
            strokeWidth="0.95"
            strokeOpacity="0.65"
          />
          <path
            d="M66 96 C82 80 112 76 142 82 C156 85 166 92 172 100"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeOpacity="0.55"
          />
          <path
            d="M78 104 C92 94 114 91 136 96"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeDasharray="2.5 3"
            strokeOpacity="0.5"
          />
          <circle cx="71" cy="108" r="3.2" stroke="currentColor" strokeWidth="1.1" />
        </svg>
      );

    case 'christmas':
      return (
        <svg
          className={`line-art ${className}`}
          viewBox="0 0 220 190"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* 手势捕捉取景四角框 */}
          <path
            d="M28 44 L28 28 L44 28 M176 28 L192 28 L192 44 M28 146 L28 162 L44 162 M176 162 L192 162 L192 146"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeOpacity="0.55"
            strokeLinecap="round"
          />
          {/* 顶部星芒 */}
          <path
            d="M110 22 L113 33 L124 36 L113 39 L110 50 L107 39 L96 36 L107 33 Z"
            stroke="var(--accent)"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          {/* 螺旋线框圣诞树 */}
          <path
            d="M110 52 C126 56 128 69 102 74 C80 79 84 95 118 98 C146 101 144 119 96 124 C66 127 72 145 128 148 C152 149 162 142 154 134"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          {/* 锥体结构虚线骨架 */}
          <path
            d="M110 50 L62 148 L158 148 Z"
            stroke="currentColor"
            strokeWidth="0.85"
            strokeDasharray="3 4"
            strokeOpacity="0.42"
          />
          {/* 树干底座 */}
          <path d="M103 148 L103 164 L117 164 L117 148" stroke="currentColor" strokeWidth="1.35" />
          {/* 漂浮魔法粒子 */}
          <circle cx="72" cy="70" r="2.2" fill="var(--accent)" />
          <circle cx="152" cy="82" r="2" stroke="var(--accent)" strokeWidth="1.2" />
          <circle cx="58" cy="112" r="1.8" fill="currentColor" fillOpacity="0.7" />
          <circle cx="164" cy="116" r="2.4" fill="var(--accent)" />
          <circle cx="140" cy="54" r="1.6" fill="currentColor" fillOpacity="0.6" />
        </svg>
      );

    case 'mdtool':
      return (
        <svg
          className={`line-art ${className}`}
          viewBox="0 0 220 190"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* 左侧 Markdown 文件等轴测卡片 */}
          <path
            d="M26 42 L106 24 L106 126 L26 144 Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <text
            x="38"
            y="62"
            fill="var(--accent)"
            fontSize="12"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            transform="skewY(-12) translate(0, 10)"
          >
            .md
          </text>
          <path
            d="M38 82 L92 70 M38 94 L84 84 M38 106 L94 94 M38 118 L76 110"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            strokeOpacity="0.65"
          />

          {/* 映射重命名连接虚线箭头 */}
          <path
            d="M106 78 C118 76 124 80 132 86"
            stroke="var(--accent)"
            strokeWidth="1.35"
            strokeDasharray="3 2.5"
            strokeLinecap="round"
          />
          <path
            d="M126 88 L134 87 L131 80"
            stroke="var(--accent)"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* 右侧重叠图片文件卡片 */}
          <path
            d="M134 62 L198 48 L198 134 L134 148 Z"
            fill="var(--paper)"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* 图片里的山峰与太阳 */}
          <path
            d="M142 114 L158 92 L170 105 L180 90 L190 104"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <circle cx="179" cy="73" r="4.2" stroke="var(--accent)" strokeWidth="1.25" />
          {/* 底部新文件名标签 */}
          <path
            d="M132 158 L196 144"
            stroke="var(--accent)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M142 166 L184 157"
            stroke="currentColor"
            strokeWidth="0.95"
            strokeOpacity="0.55"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'opensource':
    default:
      return (
        <svg
          className={`line-art ${className}`}
          viewBox="0 0 220 185"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* 等轴测 CRT 小终端机 + Git PR 合并图 */}
          <path
            d="M34 44 L136 24 L186 52 L186 130 L92 156 L34 124 Z"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <path
            d="M34 44 L92 74 L186 52 M92 74 L92 156"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          {/* 屏幕框 */}
          <path
            d="M102 81 L174 64 L174 118 L102 138 Z"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          {/* 屏幕里的 Git PR 分支合入线 */}
          <path
            d="M122 92 L122 124"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M150 86 C150 100 132 104 122 110"
            stroke="var(--accent)"
            strokeWidth="1.45"
            strokeLinecap="round"
          />
          <circle
            cx="122"
            cy="92"
            r="3.2"
            stroke="currentColor"
            strokeWidth="1.25"
            fill="var(--paper)"
          />
          <circle
            cx="122"
            cy="122"
            r="3.2"
            stroke="currentColor"
            strokeWidth="1.25"
            fill="var(--paper)"
          />
          <circle cx="150" cy="86" r="3.5" fill="var(--accent)" />
          {/* 侧面散热栅格 */}
          <path
            d="M46 70 L76 85 M46 79 L76 94 M46 88 L76 103 M46 97 L76 112"
            stroke="currentColor"
            strokeWidth="0.95"
            strokeLinecap="round"
            strokeOpacity="0.5"
          />
          {/* 底部小键盘 */}
          <path
            d="M92 164 L172 142 L194 156 L114 178 Z"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
