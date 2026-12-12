import { useEffect, useRef, useState } from "react";

export function HeroMedia({ staticBackground = false }: { staticBackground?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    let disposed = false;
    let pending = false;
    let lastError = "";

    // Set properties as well as JSX attributes before requesting playback.
    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute("webkit-playsinline", "");
    video.controls = false;

    const allowed = () => !staticBackground && !motion.matches;

    function attemptPlayback() {
      if (disposed || !allowed() || document.hidden || !visible || pending || !video!.paused) return;
      video!.muted = true;
      pending = true;
      // Call play directly so a normal user gesture can also unlock playback.
      void video!.play().then(() => {
        lastError = "";
        if (!disposed && !allowed()) video!.pause();
      }).catch((error: unknown) => {
        if (disposed) return;
        const name = error instanceof Error ? error.name : String(error);
        if (name !== lastError && name !== "AbortError") {
          console.debug("[WCRN] Background autoplay:", name);
          lastError = name;
        }
      }).finally(() => { pending = false; });
    }

    function syncPreference() {
      video!.autoplay = allowed();
      if (!allowed()) video!.pause();
      else attemptPlayback();
    }

    // Retry when media is ready or the page becomes visible, not on a timer.
    const mediaEvents = ["loadedmetadata", "loadeddata", "canplay"];
    mediaEvents.forEach(event => video.addEventListener(event, attemptPlayback));
    motion.addEventListener("change", syncPreference);
    document.addEventListener("visibilitychange", attemptPlayback);
    window.addEventListener("pageshow", attemptPlayback);
    window.addEventListener("focus", attemptPlayback);
    document.addEventListener("pointerup", attemptPlayback, { passive: true });
    document.addEventListener("keydown", attemptPlayback);

    const observer = typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          if (visible) attemptPlayback();
        })
      : null;
    observer?.observe(video);
    syncPreference();

    return () => {
      disposed = true;
      observer?.disconnect();
      mediaEvents.forEach(event => video.removeEventListener(event, attemptPlayback));
      motion.removeEventListener("change", syncPreference);
      document.removeEventListener("visibilitychange", attemptPlayback);
      window.removeEventListener("pageshow", attemptPlayback);
      window.removeEventListener("focus", attemptPlayback);
      document.removeEventListener("pointerup", attemptPlayback);
      document.removeEventListener("keydown", attemptPlayback);
      video.pause();
    };
  }, [staticBackground]);

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <img
        src="/hero-poster.jpeg"
        alt=""
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <video
        ref={videoRef}
        src="/hero.mp4"
        poster="/hero-poster.jpeg"
        autoPlay={!staticBackground}
        muted
        loop
        playsInline
        controls={false}
        disablePictureInPicture
        preload="auto"
        tabIndex={-1}
        onError={() => setFailed(true)}
        className={`absolute inset-0 h-full w-full object-cover motion-reduce:hidden ${failed || staticBackground ? "hidden" : ""}`}
      />
    </div>
  );
}
