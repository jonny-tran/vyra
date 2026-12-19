export interface Player {
  playVideo(): void;
  pauseVideo(): void;
  mute(): void;
  unMute(): void;
  destroy(): void;
  getIframe(): HTMLIFrameElement;
}
type YouTube = {
  Player: new (
    target: HTMLElement,
    options: {
      videoId: string;
      width: number;
      height: number;
      playerVars: Record<string, string | number>;
      events: {
        onReady(event: { target: Player }): void;
        onStateChange(event: { data: number }): void;
        onAutoplayBlocked(): void;
        onError(): void;
      };
    },
  ) => Player;
};

declare global {
  interface Window {
    YT?: YouTube;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let pending: Promise<YouTube> | undefined;

export function loadYouTube() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (pending) return pending;
  pending = new Promise<YouTube>((resolve, reject) => {
    const script = document.createElement("script");
    const previous = window.onYouTubeIframeAPIReady;
    function finish() {
      clearTimeout(timeout);
      window.onYouTubeIframeAPIReady = previous;
      if (window.YT?.Player) resolve(window.YT);
      else {
        pending = undefined;
        script.remove();
        reject(new Error("YouTube player unavailable"));
      }
    }
    const timeout = window.setTimeout(finish, 12000);
    window.onYouTubeIframeAPIReady = () => {
      finish();
      previous?.();
    };
    script.onerror = finish;
    script.src = "https://www.youtube.com/iframe_api";
    document.head.append(script);
  });
  return pending;
}
