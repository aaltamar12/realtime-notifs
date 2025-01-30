"use client";

import { useCallback, useRef } from "react";

type SoundType = "soft" | "chime" | "ping";

const FREQUENCIES: Record<SoundType, number[]> = {
  soft: [440, 550],
  chime: [523, 659, 784],
  ping: [880],
};

export function useNotificationSound(type: SoundType = "soft") {
  const ctxRef = useRef<AudioContext | null>(null);

  const play = useCallback(() => {
    if (typeof window === "undefined") return;

    try {
      if (!ctxRef.current) {
        ctxRef.current = new AudioContext();
      }
      const ctx = ctxRef.current;
      const freqs = FREQUENCIES[type];

      freqs.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.frequency.value = freq;
        osc.type = "sine";
        gain.gain.setValueAtTime(0.15, ctx.currentTime + i * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.1 + 0.3);

        osc.start(ctx.currentTime + i * 0.1);
        osc.stop(ctx.currentTime + i * 0.1 + 0.3);
      });
    } catch {
      // AudioContext may be blocked before user gesture; silently ignore
    }
  }, [type]);

  return { play };
}
