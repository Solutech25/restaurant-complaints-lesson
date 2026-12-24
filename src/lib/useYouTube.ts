import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';

/** The part of the YouTube IFrame API used here. */
interface Player {
  playVideo(): void;
  pauseVideo(): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  setPlaybackRate(rate: number): void;
  getCurrentTime(): number;
  unloadModule?(name: string): void;
  destroy(): void;
}
interface YouTubeApi {
  Player: new (element: HTMLElement, options: object) => Player;
}
declare global {
  interface Window {
    YT?: YouTubeApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<YouTubeApi> | undefined;

function loadApi(): Promise<YouTubeApi> {
  apiPromise ??= new Promise((resolve, reject) => {
    const fail = () => {
      apiPromise = undefined;
      reject(new Error('The YouTube player could not be loaded.'));
    };
    window.onYouTubeIframeAPIReady = () => resolve(window.YT!);
    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.onerror = fail;
    document.head.append(script);
    setTimeout(() => !window.YT?.Player && fail(), 12000);
  });
  return apiPromise;
}

const PLAYING = 1;
const BUFFERING = 3;

/** Plays a YouTube video in `hostRef` and reports its time about ten times a second. */
export function useYouTube(hostRef: RefObject<HTMLElement | null>, videoId: string) {
  const player = useRef<Player | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading');
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const host = hostRef.current;
    loadApi()
      .then((YT) => {
        if (cancelled || !host) return;
        const element = document.createElement('div');
        host.replaceChildren(element);
        player.current = new YT.Player(element, {
          videoId,
          host: 'https://www.youtube-nocookie.com',
          width: '100%',
          height: '100%',
          playerVars: { controls: 0, rel: 0, playsinline: 1, disablekb: 1, fs: 0, iv_load_policy: 3, cc_load_policy: 0 },
          events: {
            onReady: () => !cancelled && setStatus('ready'),
            onError: () => !cancelled && setStatus('failed'),
            onStateChange: ({ data }: { data: number }) => {
              if (cancelled) return;
              setPlaying(data === PLAYING || data === BUFFERING);
              // The clip has its own subtitles: YouTube's would cover them.
              if (data === PLAYING) player.current?.unloadModule?.('captions');
            },
          },
        });
      })
      .catch(() => !cancelled && setStatus('failed'));
    return () => {
      cancelled = true;
      player.current?.destroy();
      player.current = null;
    };
  }, [hostRef, videoId]);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setTime(player.current?.getCurrentTime() ?? 0), 100);
    return () => clearInterval(id);
  }, [playing]);

  const play = useCallback(() => player.current?.playVideo?.(), []);
  const pause = useCallback(() => player.current?.pauseVideo?.(), []);
  const setRate = useCallback((rate: number) => player.current?.setPlaybackRate?.(rate), []);
  const seek = useCallback((seconds: number) => {
    player.current?.seekTo?.(seconds, true);
    setTime(seconds);
  }, []);

  return { status, playing, time, play, pause, seek, setRate };
}
