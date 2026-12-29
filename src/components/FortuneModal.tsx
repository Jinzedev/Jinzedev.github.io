import { useEffect, useRef, useState } from 'react';
import type { Locale } from '../data/siteConfig';
import { playShakeSticks } from '../utils/ambientAudio';

interface FortuneModalProps {
  open: boolean;
  locale: Locale;
  onClose: () => void;
}

interface FortuneStick {
  id: number;
  rank: { zh: string; en: string };
  title: { zh: string; en: string };
  verse: { zh: string; en: string };
  good: { zh: string; en: string };
  avoid: { zh: string; en: string };
}

const FORTUNES: FortuneStick[] = [
  {
    id: 1,
    rank: { zh: '大吉', en: 'GREAT LUCK' },
    title: { zh: '云开见月签', en: 'Clear Moon' },
    verse: {
      zh: '久悬之事今日渐明，顺手一试往往有意外之喜。',
      en: 'A lingering puzzle clicks into place—try the small thing you kept postponing.',
    },
    good: { zh: '发版、喝冰美式、突然想通一个难题', en: 'Shipping, iced coffee, breakthroughs' },
    avoid: { zh: '反复自我怀疑', en: 'Overthinking' },
  },
  {
    id: 2,
    rank: { zh: '上吉', en: 'LUCKY' },
    title: { zh: '闲云野鹤签', en: 'Drifting Cloud' },
    verse: {
      zh: '不急不躁，慢半拍反而刚好踩中最好的节奏。',
      en: 'Unrushed is unbeaten—taking half a beat lands you right on time.',
    },
    good: { zh: '晒太阳、理清待办、听白噪音发呆', en: 'Sunlight, tidy lists, ambient rain' },
    avoid: { zh: '硬撑着熬夜', en: 'Stubborn all-nighters' },
  },
  {
    id: 3,
    rank: { zh: '中吉', en: 'GOOD FORTUNE' },
    title: { zh: '临渊羡鱼签', en: 'Calm Water' },
    verse: {
      zh: '小火慢炖胜过猛火急烧，把手头一件小事做漂亮就够了。',
      en: 'Slow simmer beats frantic heat—polish just one small craft today.',
    },
    good: { zh: '写十行干净代码、给老友发消息', en: 'Ten clean lines of code, texting a friend' },
    avoid: { zh: '同时开五个新坑', en: 'Starting five side projects at once' },
  },
  {
    id: 4,
    rank: { zh: '大吉', en: 'GREAT LUCK' },
    title: { zh: '顺风扬帆签', en: 'Tailwind' },
    verse: {
      zh: '风向正好，手感在线，连排位和构建都会一遍过。',
      en: 'Favorable winds—green builds and crisp instincts all day.',
    },
    good: { zh: '开一局爽快对局、清理陈年 Bug', en: 'A bold match, squashing an old bug' },
    avoid: { zh: '犹豫不决错过窗口', en: 'Hesitating too long' },
  },
  {
    id: 5,
    rank: { zh: '小吉', en: 'MODEST LUCK' },
    title: { zh: '微雨烹茶签', en: 'Rain & Tea' },
    verse: {
      zh: '宜休养生息，留一点空白给无所事事的快乐。',
      en: 'Leave generous margin on the page for doing delightfully nothing.',
    },
    good: { zh: '点一杯热饮、散步二十分钟', en: 'A warm drink, a twenty-minute walk' },
    avoid: { zh: '在评论区和人抬杠', en: 'Arguing with strangers online' },
  },
  {
    id: 6,
    rank: { zh: '上吉', en: 'LUCKY' },
    title: { zh: '曲径通幽签', en: 'Hidden Path' },
    verse: {
      zh: '正面推不开的门，绕半步换个角度就能轻松推开。',
      en: 'When the front door sticks, a sideways step reveals an open window.',
    },
    good: { zh: '换个思路、画草图、删掉多余代码', en: 'Sketching ideas, deleting dead code' },
    avoid: { zh: '死磕同一行报错超过半小时', en: 'Staring at one error for an hour' },
  },
  {
    id: 7,
    rank: { zh: '中吉', en: 'GOOD FORTUNE' },
    title: { zh: '夜灯独酌签', en: 'Desk Lamp' },
    verse: {
      zh: '安静下来的时候，灵感会自己敲门。',
      en: 'When the noise fades, the best ideas quietly knock on the door.',
    },
    good: {
      zh: '拉亮台灯、记下闪念、敲十下木鱼',
      en: 'Warm lamp light, jotting notes, tapping woodblock',
    },
    avoid: { zh: '漫无目的地刷短视频', en: 'Doomscrolling at midnight' },
  },
  {
    id: 8,
    rank: { zh: '大吉', en: 'GREAT LUCK' },
    title: { zh: '枯木逢春签', en: 'New Sprout' },
    verse: {
      zh: '以为停滞的旧计划正在悄悄积攒势能，很快就会发芽。',
      en: 'An old paused idea is quietly gathering momentum—watch it bloom.',
    },
    good: { zh: '翻看旧笔记、重启尘封小玩具', en: 'Revisiting old drafts, reviving a toy' },
    avoid: { zh: '轻言放弃', en: 'Giving up one inch early' },
  },
  {
    id: 9,
    rank: { zh: '小吉', en: 'MODEST LUCK' },
    title: { zh: '半日偷闲签', en: 'Stolen Afternoon' },
    verse: {
      zh: '合理躺尸也是生产力的一部分，今天允许自己电量只充到 80%。',
      en: 'Strategic idling counts as maintenance—80% battery is plenty today.',
    },
    good: { zh: '午睡、吃顿好的、早点关电脑', en: 'A short nap, a great meal, logging off early' },
    avoid: { zh: '临下班强行重构祖传代码', en: 'Refactoring legacy code at 17:55' },
  },
  {
    id: 10,
    rank: { zh: '上吉', en: 'LUCKY' },
    title: { zh: '星河长明签', en: 'Starlit Sky' },
    verse: {
      zh: '好点子不怕奇怪，做出来让人会心一笑就是顶好的作品。',
      en: 'Weird little ideas age best—if it sparks a smile, it is worth making.',
    },
    good: { zh: '做个没用但好玩的小交互', en: 'Making something delightfully pointless' },
    avoid: { zh: '把标准定得太沉重', en: 'Taking everything too seriously' },
  },
];

function getTodaySeed(): number {
  const now = new Date();
  const key = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
  return key % FORTUNES.length;
}

export function FortuneModal({ open, locale, onClose }: FortuneModalProps) {
  const isZh = locale === 'zh';
  const [shaking, setShaking] = useState(false);
  const [stick, setStick] = useState<FortuneStick | null>(() => FORTUNES[getTodaySeed()]);
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  if (!open) return null;

  const drawFortune = () => {
    if (shaking) return;
    setShaking(true);
    setCopied(false);
    playShakeSticks();

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setStick((prev) => {
        let nextIndex = Math.floor(Math.random() * FORTUNES.length);
        if (prev && FORTUNES[nextIndex].id === prev.id) {
          nextIndex = (nextIndex + 1) % FORTUNES.length;
        }
        return FORTUNES[nextIndex];
      });
      setShaking(false);
    }, 520);
  };

  const handleCopy = async () => {
    if (!stick) return;
    const text = isZh
      ? `【今日赛博灵签 · ${stick.rank.zh}】${stick.title.zh}：${stick.verse.zh}（宜：${stick.good.zh}｜忌：${stick.avoid.zh}）`
      : `[Cyber Fortune · ${stick.rank.en}] ${stick.title.en}: ${stick.verse.en} (Do: ${stick.good.en} | Avoid: ${stick.avoid.en})`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="sheet-backdrop" role="presentation" onClick={onClose}>
      <div
        className="fortune-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="fortune-dialog-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sheet-header">
          <div className="sheet-meta-line">
            <span className="sheet-kicker" id="fortune-dialog-title">
              {isZh ? '赛博灵签 · CYBER OMIKUJI' : 'CYBER OMIKUJI'}
            </span>
          </div>
          <button
            type="button"
            className="sheet-close-pill"
            onClick={onClose}
            aria-label={isZh ? '关闭灵签弹窗' : 'Close fortune modal'}
          >
            <span>ESC</span>
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="fortune-stage">
          {/* 左侧：等轴测线稿签筒 */}
          <div className="fortune-tube-wrap">
            <button
              type="button"
              className={`fortune-tube-btn ${shaking ? 'is-shaking' : ''}`}
              onClick={drawFortune}
              aria-label={isZh ? '点击摇签筒抽一签' : 'Shake fortune tube'}
            >
              <svg viewBox="0 0 130 170" fill="none" aria-hidden="true">
                {/* 伸出筒口的竹签 */}
                <g className="tube-sticks">
                  <path
                    d="M44 58 L35 16 L43 14 L52 56"
                    stroke="currentColor"
                    strokeWidth="1.35"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M62 55 L64 8 L72 9 L70 55"
                    stroke="var(--accent)"
                    strokeWidth="1.45"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M80 58 L92 18 L99 21 L88 60"
                    stroke="currentColor"
                    strokeWidth="1.35"
                    strokeLinejoin="round"
                  />
                </g>

                {/* 竹筒本体 */}
                <ellipse
                  cx="65"
                  cy="62"
                  rx="30"
                  ry="9"
                  fill="var(--paper)"
                  stroke="currentColor"
                  strokeWidth="1.45"
                />
                <path
                  d="M35 62 L39 144 C39 150 50.6 154 65 154 C79.4 154 91 150 91 144 L95 62"
                  stroke="currentColor"
                  strokeWidth="1.45"
                  strokeLinejoin="round"
                />
                {/* 竹节环线 */}
                <path
                  d="M37 104 C44 109 86 109 93 104"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                  strokeOpacity="0.6"
                />
                {/* 竖牌「签」框 */}
                <rect
                  x="55"
                  y="78"
                  width="20"
                  height="52"
                  rx="3"
                  stroke="var(--accent)"
                  strokeWidth="1.2"
                />
                <text
                  x="65"
                  y="108"
                  textAnchor="middle"
                  fill="var(--accent)"
                  fontSize="13"
                  fontFamily="var(--font-reading)"
                >
                  签
                </text>
              </svg>
            </button>
            <span className="fortune-tube-hint">
              {shaking
                ? isZh
                  ? '正在摇签…'
                  : 'Shaking…'
                : isZh
                  ? '点签筒摇一摇'
                  : 'Click tube to shake'}
            </span>
          </div>

          {/* 右侧：宣纸签文卡 */}
          {stick && (
            <article className={`fortune-slip ${shaking ? 'is-fading' : ''}`}>
              <div className="fortune-slip-top">
                <span className="fortune-stamp">{stick.rank[locale]}</span>
                <span className="fortune-no">№ {String(stick.id).padStart(2, '0')}</span>
              </div>

              <h3 className="fortune-slip-title">{stick.title[locale]}</h3>
              <p className="fortune-slip-verse">{stick.verse[locale]}</p>

              <div className="fortune-do-dont">
                <div className="fortune-rule-row">
                  <span className="rule-badge is-good">{isZh ? '宜' : 'DO'}</span>
                  <span>{stick.good[locale]}</span>
                </div>
                <div className="fortune-rule-row">
                  <span className="rule-badge is-avoid">{isZh ? '忌' : 'NO'}</span>
                  <span>{stick.avoid[locale]}</span>
                </div>
              </div>
            </article>
          )}
        </div>

        <div className="fortune-actions">
          <button type="button" className="sheet-secondary" onClick={handleCopy}>
            {copied ? (isZh ? '已复制签文 ✓' : 'Copied ✓') : isZh ? '复制签文' : 'Copy Slip'}
          </button>
          <button type="button" className="sheet-cta" onClick={drawFortune} disabled={shaking}>
            {isZh ? '再摇一签 ↻' : 'Draw Again ↻'}
          </button>
        </div>
      </div>
    </div>
  );
}
