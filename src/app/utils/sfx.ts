
let audioCtx: AudioContext | null = null;

const getAudioCtx = () => {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  return audioCtx;
};

export type SFXType = "pop" | "rustle" | "click" | "swoosh" | "sparkle" | "correct" | "wrong";

export const playSFX = (type: SFXType, volume = 0.5) => {
  try {
    const ctx = getAudioCtx();
    if (ctx.state === "suspended") {
      ctx.resume();
    }
    const now = ctx.currentTime;
    const gain = ctx.createGain();
    gain.connect(ctx.destination);
    gain.gain.setValueAtTime(0, now);

    if (type === "pop") {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(400, now);
      osc.frequency.exponentialRampToValueAtTime(800, now + 0.05);
      osc.frequency.exponentialRampToValueAtTime(100, now + 0.15);
      
      gain.gain.linearRampToValueAtTime(volume * 0.8, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
      
      osc.connect(gain);
      osc.start(now);
      osc.stop(now + 0.15);
    } 
    else if (type === "rustle") {
      const duration = 1.0;
      const bufferSize = ctx.sampleRate * duration;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1500, now);
      filter.Q.setValueAtTime(0.5, now);
      
      noise.connect(filter);
      filter.connect(gain);
      
      gain.gain.linearRampToValueAtTime(volume * 0.6, now + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.01, now + duration);
      
      noise.start(now);
      noise.stop(now + duration);
    }
    else if (type === "click") {
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(1200, now);
      osc.frequency.linearRampToValueAtTime(800, now + 0.05);
      
      gain.gain.setValueAtTime(volume * 0.5, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
      
      osc.connect(gain);
      osc.start(now);
      osc.stop(now + 0.05);
    }
    else if (type === "swoosh") {
      const bufferSize = ctx.sampleRate * 0.4;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(500, now);
      filter.frequency.exponentialRampToValueAtTime(3000, now + 0.2);
      filter.frequency.exponentialRampToValueAtTime(500, now + 0.4);
      
      noise.connect(filter);
      filter.connect(gain);
      
      gain.gain.linearRampToValueAtTime(volume * 0.3, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
      
      noise.start(now);
      noise.stop(now + 0.4);
    }
    else if (type === "sparkle") {
      const freqs = [1500, 2200, 3100];
      freqs.forEach((f, i) => {
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, now + i * 0.05);
        const g = ctx.createGain();
        g.connect(gain);
        g.gain.setValueAtTime(0, now + i * 0.05);
        g.gain.linearRampToValueAtTime(volume * 0.3, now + i * 0.05 + 0.01);
        g.gain.exponentialRampToValueAtTime(0.01, now + i * 0.05 + 0.2);
        osc.connect(g);
        osc.start(now + i * 0.05);
        osc.stop(now + i * 0.05 + 0.2);
      });
    }
    else if (type === "correct") {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(1046.5, now + 0.3);
      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
      osc.connect(gain);
      osc.start(now);
      osc.stop(now + 0.5);
    }
    else if (type === "wrong") {
      const osc = ctx.createOscillator();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.setValueAtTime(100, now + 0.1);
      gain.gain.setValueAtTime(volume * 0.6, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.4);
      osc.connect(gain);
      osc.start(now);
      osc.stop(now + 0.4);
    }

  } catch (e) {
    console.warn("SFX failed:", e);
  }
};
