import { useEffect, useRef } from "react";

const PREVIEW_URLS = [
  "https://p.scdn.co/mp3-preview/42ce34b4a637450ebb57f56c27b76b5afef52799",
  "https://p.scdn.co/mp3-preview/ffe78645209bbd98b686645335f85a37b15d739f",
  "https://p.scdn.co/mp3-preview/715636adbd78e7e2c6271675a40063974e2f3cd6",
  "https://p.scdn.co/mp3-preview/3fd612e8976c57e87ccf2f313e194f7a0fb0758f",
  "https://p.scdn.co/mp3-preview/1009dfa345397b16650599c666466309c37d836c",
  "https://p.scdn.co/mp3-preview/136687167c7fcc89dc9013274ae641d2c38d81ae",
  "https://p.scdn.co/mp3-preview/325b7b9b5c9493f48eb68a7f3040d76cfedd58e0",
  "https://p.scdn.co/mp3-preview/82fed7d4767448abcc1a6051d76da49363116c4e",
  "https://p.scdn.co/mp3-preview/89f888ca0783430a74f98de32d72c4dcbf4ccd1c",
  "https://p.scdn.co/mp3-preview/309bd865d4ca3e2e0900539e57f528279bf1e165",
  "https://p.scdn.co/mp3-preview/f9a6d4493d9a2612f34a1e3ecd83cbd46c6f144a",
  "https://p.scdn.co/mp3-preview/0ad06e57267a94c0f7c6e6df903d1d2db4c5b825",
  "https://p.scdn.co/mp3-preview/e1287d33b89a57d9a1ba0981f9f9953aec597b21",
  "https://p.scdn.co/mp3-preview/ffd3154c9840ddbd8e9fbdfd9188b24d854d4db8",
  "https://p.scdn.co/mp3-preview/fc9c2222d68780a6e89939779fed34f32263138c",
  "https://p.scdn.co/mp3-preview/7d3458ea2b544a6e73ebfa7f7f1fec5d4e2f74aa",
  "https://p.scdn.co/mp3-preview/60fd90ca4e3b31b0c4df366daac2dac0af5d7511",
  "https://p.scdn.co/mp3-preview/575a007d992656ed1c2013d6abe3beefaff00f93",
];

const MAX_VOL = 0.4;
const FADE_DURATION = 3000; // 3 second crossfade
const FADE_STEP = 50; // ms between volume steps

interface BackgroundAudioProps {
  playing: boolean;
}

function fadeOut(audio: HTMLAudioElement): Promise<void> {
  return new Promise((resolve) => {
    const steps = FADE_DURATION / FADE_STEP;
    const decrement = audio.volume / steps;
    const interval = setInterval(() => {
      const next = audio.volume - decrement;
      if (next <= 0) {
        audio.volume = 0;
        clearInterval(interval);
        resolve();
      } else {
        audio.volume = next;
      }
    }, FADE_STEP);
  });
}

function fadeIn(audio: HTMLAudioElement, target: number): void {
  audio.volume = 0;
  const steps = FADE_DURATION / FADE_STEP;
  const increment = target / steps;
  const interval = setInterval(() => {
    const next = audio.volume + increment;
    if (next >= target) {
      audio.volume = target;
      clearInterval(interval);
    } else {
      audio.volume = next;
    }
  }, FADE_STEP);
}

export function BackgroundAudio({ playing }: BackgroundAudioProps) {
  const currentAudio = useRef<HTMLAudioElement | null>(null);
  const nextAudio = useRef<HTMLAudioElement | null>(null);
  const trackIndex = useRef(0);
  const crossfadeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cleanedUp = useRef(false);

  useEffect(() => {
    if (!playing) return;
    cleanedUp.current = false;

    function startTrack(index: number) {
      if (cleanedUp.current) return;

      const audio = new Audio();
      audio.crossOrigin = "anonymous";
      audio.src = PREVIEW_URLS[index];
      audio.volume = 0;
      currentAudio.current = audio;

      audio.addEventListener("canplaythrough", function onReady() {
        audio.removeEventListener("canplaythrough", onReady);
        if (cleanedUp.current) return;

        audio.play().catch(() => {});
        fadeIn(audio, MAX_VOL);

        // Schedule crossfade — start fading out 3s before the track ends
        audio.addEventListener("durationchange", function onDuration() {
          audio.removeEventListener("durationchange", onDuration);
          scheduleCrossfade(audio, index);
        });

        // Fallback: if duration is already known
        if (audio.duration && isFinite(audio.duration)) {
          scheduleCrossfade(audio, index);
        }
      });

      // Fallback if track ends without crossfade triggering
      audio.addEventListener("ended", () => {
        if (cleanedUp.current) return;
        const nextIdx = (index + 1) % PREVIEW_URLS.length;
        trackIndex.current = nextIdx;
        startTrack(nextIdx);
      });
    }

    function scheduleCrossfade(audio: HTMLAudioElement, index: number) {
      if (cleanedUp.current) return;
      // Clear any existing timer
      if (crossfadeTimer.current) clearTimeout(crossfadeTimer.current);

      const fadeStart = (audio.duration - FADE_DURATION / 1000) * 1000;
      if (fadeStart <= 0) return; // Track too short for crossfade

      crossfadeTimer.current = setTimeout(() => {
        if (cleanedUp.current) return;

        // Start fading out current
        fadeOut(audio).then(() => {
          audio.pause();
          audio.src = "";
        });

        // Start next track with fade in
        const nextIdx = (index + 1) % PREVIEW_URLS.length;
        trackIndex.current = nextIdx;

        const next = new Audio();
        next.crossOrigin = "anonymous";
        next.src = PREVIEW_URLS[nextIdx];
        next.volume = 0;
        nextAudio.current = next;

        next.addEventListener("canplaythrough", function onReady() {
          next.removeEventListener("canplaythrough", onReady);
          if (cleanedUp.current) return;

          next.play().catch(() => {});
          fadeIn(next, MAX_VOL);
          currentAudio.current = next;

          // Schedule the next crossfade
          next.addEventListener("durationchange", function onDuration() {
            next.removeEventListener("durationchange", onDuration);
            scheduleCrossfade(next, nextIdx);
          });
          if (next.duration && isFinite(next.duration)) {
            scheduleCrossfade(next, nextIdx);
          }

          // Fallback ended handler
          next.addEventListener("ended", () => {
            if (cleanedUp.current) return;
            const nn = (nextIdx + 1) % PREVIEW_URLS.length;
            trackIndex.current = nn;
            startTrack(nn);
          });
        });
      }, fadeStart);
    }

    startTrack(0);

    return () => {
      cleanedUp.current = true;
      if (crossfadeTimer.current) clearTimeout(crossfadeTimer.current);
      if (currentAudio.current) {
        currentAudio.current.pause();
        currentAudio.current.src = "";
      }
      if (nextAudio.current) {
        nextAudio.current.pause();
        nextAudio.current.src = "";
      }
    };
  }, [playing]);

  return null;
}
