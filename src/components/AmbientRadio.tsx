import { useEffect, useRef, useState } from 'react';
import type { Locale } from '../data/siteConfig';
import { ambientEngine, type AmbientChannel } from '../utils/ambientAudio';

interface AmbientRadioProps {
  locale: Locale;
  open: boolean;
  onToggleOpen: () => void;
  onClose: () => void;
}

type MixState = Record<AmbientChannel, number>;

const EMPTY_MIX: MixState = { rain: 0, fire: 0, wind: 0, vinyl: 0 };

const PRESETS: { id: string; zh: string; en: string; mix: MixState }[] = [
  {
    id: 'rainy-desk',
    zh: '雨夜书桌',
    en: 'Rainy Desk',
    mix: { rain: 0.62, fire: 0, wind: 0.18, vinyl: 0.26 },
  },
  {
    id: 'hearth',
    zh: '壁炉发呆',
    en: 'Cozy Hearth',
    mix: { rain: 0.2, fire: 0.68, wind: 0.14, vinyl: 0 },
  },
  {
    id: 'late-vinyl',
    zh: '黑胶午夜',
    en: 'Late Vinyl',
    mix: { rain: 0, fire: 0.16, wind: 0.22, vinyl: 0.58 },
  },
];

const CHANNELS: { key: AmbientChannel; zh: string; en: string; symbol: string }[] = [
  { key: 'rain', zh: '窗外细雨', en: 'Soft Rain', symbol: '⋮' },
  { key: 'fire', zh: '壁炉微火', en: 'Hearth', symbol: '△' },
  { key: 'wind', zh: '夜半清风', en: 'Night Wind', symbol: '≈' },
  { key: 'vinyl', zh: '黑胶底噪', en: 'Vinyl Crackle', symbol: '◎' },
];

export function AmbientRadio({ locale, open, onToggleOpen, onClose }: AmbientRadioProps) {
  const isZh = locale === 'zh';
  const [mix, setMix] = useState<MixState>(EMPTY_MIX);
  const [activePreset, setActivePreset] = useState<string | null>(null);
  const dockRef = useRef<HTMLDivElement>(null);

  const isPlaying = Object.values(mix).some((v) => v > 0.01);

  useEffect(() => {
    if (!open) return;
    const onOutside = (event: MouseEvent) => {
      if (dockRef.current && !dockRef.current.contains(event.target as Node)) {
        onClose();
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const applyChannel = (key: AmbientChannel, value: number) => {
    setActivePreset(null);
    setMix((prev) => ({ ...prev, [key]: value }));
    ambientEngine.setChannelVolume(key, value);
  };

  const applyPreset = (presetId: string, nextMix: MixState) => {
    if (activePreset === presetId) {
      setActivePreset(null);
      setMix(EMPTY_MIX);
      ambientEngine.stopAll();
      return;
    }
    setActivePreset(presetId);
    setMix(nextMix);
    (Object.keys(nextMix) as AmbientChannel[]).forEach((ch) => {
      ambientEngine.setChannelVolume(ch, nextMix[ch]);
    });
  };

  const handleMuteAll = () => {
    setActivePreset(null);
    setMix(EMPTY_MIX);
    ambientEngine.stopAll();
  };

  return (
    <div className="ambient-dock" ref={dockRef}>
      {open && (
        <section
          className="ambient-panel"
          role="region"
          aria-label={isZh ? '纸感白噪音电台' : 'Ambient Sound Mixer'}
        >
          <div className="ambient-head">
            <div className="ambient-title-group">
              <span className="ambient-kicker">AMBIENT RADIO</span>
              <span className="ambient-sub">
                {isPlaying
                  ? isZh
                    ? '播放中 · 跨页不断流'
                    : 'Playing · persists across pages'
                  : isZh
                    ? '纯合成环境音 · 摸鱼伴侣'
                    : 'Synthesized noise · zero audio files'}
              </span>
            </div>
            {isPlaying && (
              <button type="button" className="ambient-stop-btn" onClick={handleMuteAll}>
                {isZh ? '静音' : 'Mute'}
              </button>
            )}
          </div>

          {/* 一键场景预设 */}
          <div className="ambient-presets">
            {PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className={`ambient-preset-btn ${activePreset === preset.id ? 'is-active' : ''}`}
                onClick={() => applyPreset(preset.id, preset.mix)}
              >
                {isZh ? preset.zh : preset.en}
              </button>
            ))}
          </div>

          {/* 4 轨复古推子滑块 */}
          <div className="ambient-sliders">
            {CHANNELS.map((ch) => {
              const val = mix[ch.key];
              return (
                <div key={ch.key} className={`ambient-row ${val > 0.01 ? 'is-on' : ''}`}>
                  <button
                    type="button"
                    className="ambient-channel-label"
                    onClick={() => applyChannel(ch.key, val > 0.01 ? 0 : 0.55)}
                  >
                    <span className="ambient-symbol" aria-hidden="true">
                      {ch.symbol}
                    </span>
                    <span>{isZh ? ch.zh : ch.en}</span>
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={Math.round(val * 100)}
                    onChange={(e) => applyChannel(ch.key, Number(e.target.value) / 100)}
                    aria-label={isZh ? ch.zh : ch.en}
                    className="ambient-range"
                  />
                  <span className="ambient-pct">{Math.round(val * 100)}%</span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <button
        type="button"
        className={`ambient-fab ${isPlaying ? 'is-playing' : ''} ${open ? 'is-open' : ''}`}
        onClick={onToggleOpen}
        aria-expanded={open}
        aria-label={isZh ? '打开白噪音电台 (快捷键 A)' : 'Ambient Radio (Key A)'}
        title={isZh ? '白噪音电台 (A)' : 'Ambient Radio (A)'}
      >
        <span className="eq-bars" aria-hidden="true">
          <span className="eq-bar b1" />
          <span className="eq-bar b2" />
          <span className="eq-bar b3" />
        </span>
      </button>
    </div>
  );
}
