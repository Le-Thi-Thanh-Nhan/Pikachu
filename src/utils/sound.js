/**
 * Bộ phát âm thanh nhẹ bằng Web Audio API (không cần file âm thanh ngoài).
 */

let audioCtx = null;

function getContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration = 0.08, type = 'sine', volume = 0.08, delay = 0) {
  try {
    const ctx = getContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const startTime = ctx.currentTime + delay;

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(volume, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration);
  } catch {
    // Bỏ qua nếu trình duyệt chặn audio
  }
}

export function playSelectSound(enabled) {
  if (!enabled) return;
  playTone(520, 0.06, 'sine', 0.06);
}

export function playMatchSound(enabled, combo = 1) {
  if (!enabled) return;
  const base = 520 + Math.min(combo, 6) * 35;
  playTone(base, 0.09, 'triangle', 0.09, 0);
  playTone(base * 1.25, 0.12, 'triangle', 0.09, 0.06);
}

export function playMismatchSound(enabled) {
  if (!enabled) return;
  playTone(220, 0.1, 'sawtooth', 0.05, 0);
  playTone(180, 0.12, 'sawtooth', 0.05, 0.07);
}

export function playShuffleSound(enabled) {
  if (!enabled) return;
  playTone(400, 0.06, 'sine', 0.06, 0);
  playTone(500, 0.06, 'sine', 0.06, 0.05);
  playTone(620, 0.08, 'sine', 0.06, 0.1);
}

export function playWinSound(enabled) {
  if (!enabled) return;
  [523, 659, 784, 1046].forEach((freq, i) => {
    playTone(freq, 0.18, 'triangle', 0.09, i * 0.09);
  });
}

export function playGameOverSound(enabled) {
  if (!enabled) return;
  [392, 349, 311, 261].forEach((freq, i) => {
    playTone(freq, 0.18, 'sawtooth', 0.05, i * 0.11);
  });
}
