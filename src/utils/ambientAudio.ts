export type AmbientChannel = 'rain' | 'fire' | 'wind' | 'vinyl';

interface ChannelNodes {
  gain: GainNode;
  stop: () => void;
}

/**
 * 纯 Web Audio API 实时程序化白噪音混音器
 * 零外部音频文件，支持细雨、篝火、夜风、黑胶四轨独立混音
 */
class AmbientEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private channels = new Map<AmbientChannel, ChannelNodes>();
  private volumes: Record<AmbientChannel, number> = {
    rain: 0,
    fire: 0,
    wind: 0,
    vinyl: 0,
  };

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.85;
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private createNoiseBuffer(ctx: AudioContext, seconds: number, color: 'pink' | 'brown' | 'white') {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const out = buffer.getChannelData(0);

    if (color === 'white') {
      for (let i = 0; i < length; i++) {
        out[i] = Math.random() * 2 - 1;
      }
      return buffer;
    }

    if (color === 'pink') {
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      let b3 = 0;
      let b4 = 0;
      let b5 = 0;
      let b6 = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.969 * b2 + white * 0.153852;
        b3 = 0.8665 * b3 + white * 0.3104856;
        b4 = 0.55 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.016898;
        out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.05;
        b6 = white * 0.115926;
      }
      return buffer;
    }

    // brown noise
    let last = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      out[i] = last * 3.1;
    }
    return buffer;
  }

  private startChannel(channel: AmbientChannel): ChannelNodes | null {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return null;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.connect(this.masterGain);

    if (channel === 'rain') {
      const src = ctx.createBufferSource();
      src.buffer = this.createNoiseBuffer(ctx, 4, 'pink');
      src.loop = true;

      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 320;

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 2600;

      src.connect(hp);
      hp.connect(lp);
      lp.connect(gain);
      src.start();

      return {
        gain,
        stop: () => {
          try {
            src.stop();
            src.disconnect();
            gain.disconnect();
          } catch {
            // ignore
          }
        },
      };
    }

    if (channel === 'fire') {
      // 低沉篝火底噪 + 轻柔火星噼啪
      const rumble = ctx.createBufferSource();
      rumble.buffer = this.createNoiseBuffer(ctx, 4, 'brown');
      rumble.loop = true;

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 340;

      const rumbleGain = ctx.createGain();
      rumbleGain.gain.value = 0.72;

      rumble.connect(lp);
      lp.connect(rumbleGain);
      rumbleGain.connect(gain);
      rumble.start();

      // 火星噼啪脉冲buffer
      const crackleBuf = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
      const data = crackleBuf.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        if (Math.random() < 0.00055) {
          const burst = (Math.random() * 0.7 + 0.3) * (Math.random() > 0.5 ? 1 : -1);
          for (let j = 0; j < 26 && i + j < data.length; j++) {
            data[i + j] += burst * Math.exp(-j / 5);
          }
        }
      }
      const crackle = ctx.createBufferSource();
      crackle.buffer = crackleBuf;
      crackle.loop = true;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 2400;
      bp.Q.value = 1.4;

      const crackleGain = ctx.createGain();
      crackleGain.gain.value = 0.38;

      crackle.connect(bp);
      bp.connect(crackleGain);
      crackleGain.connect(gain);
      crackle.start();

      return {
        gain,
        stop: () => {
          try {
            rumble.stop();
            crackle.stop();
            gain.disconnect();
          } catch {
            // ignore
          }
        },
      };
    }

    if (channel === 'wind') {
      const src = ctx.createBufferSource();
      src.buffer = this.createNoiseBuffer(ctx, 5, 'pink');
      src.loop = true;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 460;
      bp.Q.value = 3.2;

      // 缓慢呼吸起伏的 LFO
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.14;

      const lfoDepth = ctx.createGain();
      lfoDepth.gain.value = 220;

      lfo.connect(lfoDepth);
      lfoDepth.connect(bp.frequency);

      src.connect(bp);
      bp.connect(gain);
      src.start();
      lfo.start();

      return {
        gain,
        stop: () => {
          try {
            src.stop();
            lfo.stop();
            gain.disconnect();
          } catch {
            // ignore
          }
        },
      };
    }

    // vinyl：复古黑胶温暖底噪 + 轻微唱针炒豆声
    const len = ctx.sampleRate * 5;
    const vBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const vData = vBuf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      last = (last + 0.05 * w) / 1.05;
      let sample = last * 0.25;
      if (Math.random() < 0.00028) {
        sample += (Math.random() * 0.65 + 0.2) * (Math.random() > 0.5 ? 1 : -1);
      }
      vData[i] = sample;
    }

    const src = ctx.createBufferSource();
    src.buffer = vBuf;
    src.loop = true;

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 600;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 4400;

    src.connect(hp);
    hp.connect(lp);
    lp.connect(gain);
    src.start();

    return {
      gain,
      stop: () => {
        try {
          src.stop();
          gain.disconnect();
        } catch {
          // ignore
        }
      },
    };
  }

  setChannelVolume(channel: AmbientChannel, volume: number): void {
    const clamped = Math.max(0, Math.min(1, volume));
    this.volumes[channel] = clamped;

    const existing = this.channels.get(channel);
    if (clamped <= 0.005) {
      if (existing && this.ctx) {
        const now = this.ctx.currentTime;
        existing.gain.gain.cancelScheduledValues(now);
        existing.gain.gain.setTargetAtTime(0.0001, now, 0.06);
        window.setTimeout(() => {
          if (this.volumes[channel] <= 0.005) {
            existing.stop();
            this.channels.delete(channel);
          }
        }, 280);
      }
      return;
    }

    const ctx = this.ensureContext();
    if (!ctx) return;

    let nodes = existing;
    if (!nodes) {
      const created = this.startChannel(channel);
      if (!created) return;
      this.channels.set(channel, created);
      nodes = created;
    }

    // 按各轨道响度做平衡系数，听起来温润不刺耳
    const scale: Record<AmbientChannel, number> = {
      rain: 0.42,
      fire: 0.48,
      wind: 0.34,
      vinyl: 0.36,
    };
    const now = ctx.currentTime;
    nodes.gain.gain.cancelScheduledValues(now);
    nodes.gain.gain.setTargetAtTime(clamped * scale[channel], now, 0.08);
  }

  stopAll(): void {
    (Object.keys(this.volumes) as AmbientChannel[]).forEach((ch) => {
      this.setChannelVolume(ch, 0);
    });
  }
}

export const ambientEngine = new AmbientEngine();

/** 摇签筒时的清脆竹签沙沙碰撞声 */
export function playShakeSticks(): void {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const clicks = [0, 0.075, 0.145, 0.23, 0.31, 0.41];

    clicks.forEach((delay, idx) => {
      const t = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      const freq = 920 + (idx % 3) * 260 + Math.random() * 140;
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.55, t + 0.032);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.085, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.036);

      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.04);
    });

    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 650);
  } catch {
    // ignore
  }
}
