import { useCallback, useEffect, useRef, useState } from 'react';
import { TableLamp } from '../components/Illustrations';
import { siteConfig, type Locale } from '../data/siteConfig';

interface MuyuPageProps {
  isDark: boolean;
  onToggleTheme: () => void;
  locale: Locale;
  onNavigate: (path: string) => void;
}

interface FloatingWord {
  id: number;
  text: string;
  offsetX: number;
}

type AutoSpeed = 0 | 1200 | 700 | 360;

const MERIT_STORAGE_KEY = 'jinze-muyu-merit';
const WISH_STORAGE_KEY = 'jinze-muyu-wish';

export function MuyuPage({ isDark, onToggleTheme, locale, onNavigate }: MuyuPageProps) {
  const isZh = locale === 'zh';

  const [counter, setCounter] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(MERIT_STORAGE_KEY);
      const parsed = saved ? Number.parseInt(saved, 10) : 0;
      return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
    } catch {
      return 0;
    }
  });

  const [wishText, setWishText] = useState<string>(() => {
    try {
      return localStorage.getItem(WISH_STORAGE_KEY) || siteConfig.muyuWishes[0];
    } catch {
      return siteConfig.muyuWishes[0];
    }
  });

  const [selectedWish, setSelectedWish] = useState<string>(
    siteConfig.muyuWishes.includes(wishText) ? wishText : 'custom',
  );
  const [customWish, setCustomWish] = useState<string>(
    siteConfig.muyuWishes.includes(wishText) ? '' : wishText,
  );

  const [isHitting, setIsHitting] = useState(false);
  const [rippleKey, setRippleKey] = useState(0);
  const [floatingWords, setFloatingWords] = useState<FloatingWord[]>([]);

  const [soundEnabled, setSoundEnabled] = useState(true);
  const [immersiveMode, setImmersiveMode] = useState(false);
  const [autoSpeed, setAutoSpeed] = useState<AutoSpeed>(0);
  const [wishDialogVisible, setWishDialogVisible] = useState(false);
  const [autoDialogVisible, setAutoDialogVisible] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const bgMusicRef = useRef<HTMLAudioElement | null>(null);
  const muyuSoundRef = useRef<HTMLAudioElement | null>(null);
  const hitTimerRef = useRef<number | null>(null);
  const wordIdRef = useRef(0);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(MERIT_STORAGE_KEY, String(counter));
    } catch {
      // ignore storage errors
    }
  }, [counter]);

  useEffect(() => {
    try {
      localStorage.setItem(WISH_STORAGE_KEY, wishText);
    } catch {
      // ignore storage errors
    }
  }, [wishText]);

  const knockMuyu = useCallback(() => {
    setCounter((prev) => prev + 1);
    setRippleKey((prev) => prev + 1);

    const id = ++wordIdRef.current;
    const offsetX = Math.round((Math.random() - 0.5) * 44);
    setFloatingWords((prev) => [...prev.slice(-10), { id, text: wishText, offsetX }]);
    window.setTimeout(() => {
      setFloatingWords((prev) => prev.filter((item) => item.id !== id));
    }, 1150);

    if (soundEnabled && muyuSoundRef.current) {
      muyuSoundRef.current.currentTime = 0;
      muyuSoundRef.current.play().catch(() => {
        // Autoplay restriction before user gesture
      });
    }

    setIsHitting(true);
    if (hitTimerRef.current) window.clearTimeout(hitTimerRef.current);
    hitTimerRef.current = window.setTimeout(() => setIsHitting(false), 120);
  }, [soundEnabled, wishText]);

  // 空格键敲击（弹窗输入时不触发）
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.code === 'Escape') {
        setWishDialogVisible(false);
        setAutoDialogVisible(false);
        return;
      }
      if (wishDialogVisible || autoDialogVisible) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return;
      }
      if (event.code === 'Space') {
        event.preventDefault();
        knockMuyu();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [knockMuyu, wishDialogVisible, autoDialogVisible]);

  // 自动敲定时器
  useEffect(() => {
    if (autoSpeed === 0) return;
    const interval = window.setInterval(knockMuyu, autoSpeed);
    return () => window.clearInterval(interval);
  }, [autoSpeed, knockMuyu]);

  // 沉浸模式背景音
  useEffect(() => {
    const audio = bgMusicRef.current;
    if (!audio) return;
    if (immersiveMode) {
      audio.play().catch(() => {
        // ignore play failure
      });
    } else {
      audio.pause();
    }
  }, [immersiveMode]);

  useEffect(() => {
    const bgAudio = bgMusicRef.current;
    return () => {
      if (hitTimerRef.current) window.clearTimeout(hitTimerRef.current);
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
      if (bgAudio) bgAudio.pause();
    };
  }, []);

  const handleSaveWish = () => {
    const trimmed = customWish.trim();
    const next = selectedWish === 'custom' ? trimmed || siteConfig.muyuWishes[0] : selectedWish;
    setWishText(next);
    setWishDialogVisible(false);
  };

  const handleResetClick = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = window.setTimeout(() => setConfirmReset(false), 3000);
      return;
    }
    setCounter(0);
    setConfirmReset(false);
  };

  return (
    <div className="muyu-page">
      <header className="muyu-topbar">
        <button type="button" className="muyu-back" onClick={() => onNavigate('/')}>
          ← {isZh ? '返回主页' : 'Back Home'}
        </button>

        <div className="muyu-topbar-right">
          <button
            type="button"
            className="muyu-pill-btn"
            onClick={() => setSoundEnabled((prev) => !prev)}
            aria-pressed={soundEnabled}
          >
            {soundEnabled ? (isZh ? '音效：开' : 'SFX: On') : isZh ? '音效：静' : 'SFX: Mute'}
          </button>

          <div className="muyu-lamp-mini">
            <TableLamp
              isDark={isDark}
              onToggle={onToggleTheme}
              ariaLabel={isZh ? '切换明暗模式' : 'Toggle theme'}
            />
          </div>
        </div>
      </header>

      <main className="muyu-stage">
        <div className="muyu-counter-block">
          <span className={`muyu-counter ${isHitting ? 'is-bumping' : ''}`} aria-live="polite">
            {counter.toLocaleString()}
          </span>
          <span className="muyu-counter-label">{isZh ? '功德 · MERIT' : 'MERIT · 功德'}</span>
        </div>

        <div className="muyu-interactive-area">
          {/* 声波纹 */}
          {rippleKey > 0 && <span key={rippleKey} className="muyu-ripple" aria-hidden="true" />}

          {/* 独立飘字心愿 */}
          <div className="muyu-float-layer" aria-hidden="true">
            {floatingWords.map((word) => (
              <span
                key={word.id}
                className="muyu-floating-word"
                style={{ marginLeft: `${word.offsetX}px` }}
              >
                {word.text}
              </span>
            ))}
          </div>

          <button
            type="button"
            className="muyu-hit-button"
            onClick={knockMuyu}
            aria-label={isZh ? '敲击电子木鱼' : 'Tap digital woodblock'}
          >
            <img
              src="/assets/muyu-stick.png"
              alt=""
              className={`muyu-stick ${isHitting ? 'is-hitting' : ''}`}
              draggable={false}
            />
            <img
              src="/assets/muyu.png"
              alt={isZh ? '电子木鱼' : 'Woodblock'}
              className={`muyu-body ${isHitting ? 'is-hitting' : ''}`}
              draggable={false}
            />
          </button>
        </div>

        <p className="muyu-hint">
          {isZh ? '点击木鱼或按 Space 空格键积攒功德' : 'Click the woodblock or press Space'}
        </p>

        <div className="muyu-controls">
          <label className="muyu-switch-wrap">
            <span className="muyu-switch">
              <input
                type="checkbox"
                checked={immersiveMode}
                onChange={(e) => setImmersiveMode(e.target.checked)}
              />
              <span className="muyu-slider" />
            </span>
            <span>{isZh ? '沉浸佛乐' : 'Ambient'}</span>
          </label>

          <button
            type="button"
            className="muyu-control-link"
            onClick={() => setWishDialogVisible(true)}
          >
            {isZh ? '心愿 DIY' : 'Custom Wish'}
          </button>

          <button
            type="button"
            className={`muyu-control-link ${autoSpeed > 0 ? 'is-active' : ''}`}
            onClick={() => setAutoDialogVisible(true)}
          >
            {autoSpeed > 0 && <span className="live-dot" aria-hidden="true" />}
            {isZh ? '自动敲' : 'Auto Tap'}
          </button>

          {counter > 0 && (
            <button
              type="button"
              className={`muyu-control-link is-muted ${confirmReset ? 'is-danger' : ''}`}
              onClick={handleResetClick}
            >
              {confirmReset ? (isZh ? '再点一次清零' : 'Confirm Reset') : isZh ? '清零' : 'Reset'}
            </button>
          )}
        </div>
      </main>

      {/* 心愿 DIY 弹窗 */}
      {wishDialogVisible && (
        <div
          className="sheet-backdrop"
          role="presentation"
          onClick={() => setWishDialogVisible(false)}
        >
          <div
            className="muyu-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="wish-dialog-title"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="wish-dialog-title">{isZh ? '心愿 DIY' : 'Customize Floating Wish'}</h3>
            <div className="muyu-radio-list">
              {siteConfig.muyuWishes.map((preset) => (
                <label key={preset} className="muyu-radio-row">
                  <input
                    type="radio"
                    name="muyu-wish"
                    checked={selectedWish === preset}
                    onChange={() => setSelectedWish(preset)}
                  />
                  <span>{preset}</span>
                </label>
              ))}
              <label className="muyu-radio-row">
                <input
                  type="radio"
                  name="muyu-wish"
                  checked={selectedWish === 'custom'}
                  onChange={() => setSelectedWish('custom')}
                />
                <span>{isZh ? '自定义文字' : 'Custom text'}</span>
              </label>
              {selectedWish === 'custom' && (
                <input
                  type="text"
                  className="muyu-text-input"
                  value={customWish}
                  onChange={(e) => setCustomWish(e.target.value)}
                  maxLength={24}
                  placeholder={isZh ? '写下你的赛博心愿…' : 'Write your wish…'}
                  autoFocus
                />
              )}
            </div>
            <div className="muyu-dialog-actions">
              <button
                type="button"
                className="sheet-secondary"
                onClick={() => setWishDialogVisible(false)}
              >
                {isZh ? '取消' : 'Cancel'}
              </button>
              <button type="button" className="sheet-cta" onClick={handleSaveWish}>
                {isZh ? '保存心愿' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 自动敲设置弹窗 */}
      {autoDialogVisible && (
        <div
          className="sheet-backdrop"
          role="presentation"
          onClick={() => setAutoDialogVisible(false)}
        >
          <div
            className="muyu-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="auto-dialog-title"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="auto-dialog-title">{isZh ? '自动敲木鱼' : 'Auto Tap Rhythm'}</h3>
            <p className="muyu-dialog-desc">
              {isZh
                ? '选择一个节奏，让木鱼帮你默默积攒功德：'
                : 'Pick a tempo for automatic tapping:'}
            </p>
            <div className="muyu-speed-grid">
              {[
                { speed: 0 as AutoSpeed, zh: '关闭', en: 'Off' },
                { speed: 1200 as AutoSpeed, zh: '舒缓 · 1.2s', en: 'Calm · 1.2s' },
                { speed: 700 as AutoSpeed, zh: '常速 · 0.7s', en: 'Steady · 0.7s' },
                { speed: 360 as AutoSpeed, zh: '疾风 · 0.36s', en: 'Swift · 0.36s' },
              ].map((option) => (
                <button
                  key={option.speed}
                  type="button"
                  className={`muyu-speed-btn ${autoSpeed === option.speed ? 'is-selected' : ''}`}
                  onClick={() => {
                    setAutoSpeed(option.speed);
                    setAutoDialogVisible(false);
                  }}
                >
                  {isZh ? option.zh : option.en}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <audio ref={bgMusicRef} loop preload="none">
        <source src="/assets/background-music.mp3" type="audio/mpeg" />
      </audio>
      <audio ref={muyuSoundRef} preload="auto">
        <source src="/assets/muyu-sound.mp3" type="audio/mpeg" />
      </audio>
    </div>
  );
}
