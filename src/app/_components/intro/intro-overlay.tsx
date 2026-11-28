"use client";

import { useEffect, useRef, useState } from "react";

import { INTRO, INTRO_KEY } from "~/config/intro";

type Phase = "loading" | "video" | "lite" | "logo" | "exit";

/**
 * The sketch-story intro: a white overlay that plays the approved animation,
 * reveals the real Birth Roots logo, then fades away as the homepage arrives
 * underneath it.
 *
 * The markup is server-rendered but hidden; only the head script can turn it on
 * by setting html[data-intro="active"], so crawlers, Lighthouse, reduced-motion
 * visitors and anyone without JavaScript get the plain homepage. When it is not
 * active this component removes itself on mount and loads no video at all.
 *
 * The visitor is never held: Skip, a tap anywhere, or Escape leaves in 350ms,
 * a blocked or failed video falls back to the drawn ring and sketch wipe, and
 * a 14s cap forces the exit whatever happens.
 */
export function IntroOverlay() {
  const [mounted, setMounted] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const barRef = useRef<HTMLElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const sketchRef = useRef<HTMLImageElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const intro = rootRef.current;
    const video = videoRef.current;
    if (!intro || !video) return;

    if (html.dataset.intro !== "active") {
      setMounted(false);
      return;
    }

    // Remember this run straight away, so a refresh mid-intro does not replay it.
    try {
      if (INTRO.frequency === "session") sessionStorage.setItem(INTRO_KEY, "1");
      else if (INTRO.frequency === "daily")
        localStorage.setItem(INTRO_KEY, String(Date.now()));
    } catch {
      // Private browsing can refuse storage; the intro simply plays again.
    }

    const page = document.getElementById("intro-sibling");
    let phase: Phase = "loading";
    let raf = 0;
    let done = false;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const flag = (name: string, value: string) =>
      intro.setAttribute(`data-${name}`, value);
    const later = (fn: () => void, ms: number) => {
      const id = setTimeout(fn, ms);
      timers.push(id);
      return id;
    };
    const clearAll = () => {
      timers.forEach(clearTimeout);
      timers.length = 0;
      cancelAnimationFrame(raf);
    };

    const skipBtn = skipRef.current;
    page?.setAttribute("inert", "");
    skipBtn?.focus({ preventScroll: true });

    // Sources are attached only now, so a visitor who never sees the intro
    // (crawler, reduced motion, repeat visit) downloads none of it.
    if (logoRef.current) logoRef.current.src = INTRO.logo.webp;
    if (sketchRef.current) sketchRef.current.src = INTRO.lite.sketch;

    const tick = () => {
      const d = video.duration || 7.08;
      barRef.current?.style.setProperty(
        "--p",
        String(Math.min(video.currentTime / d, 1)),
      );
      if (phase === "video" && video.currentTime >= INTRO.logoStartAtSec) {
        toLogo();
        return;
      }
      if (phase === "video") raf = requestAnimationFrame(tick);
    };

    const onPlaying = () => {
      if (phase !== "loading") return;
      video.playbackRate = INTRO.speed;
      phase = "video";
      flag("pulse", "off");
      flag("video", "on");
      tick();
    };

    function toLogo() {
      if (phase === "logo" || phase === "exit") return;
      cancelAnimationFrame(raf);
      phase = "logo";
      flag("pulse", "off");
      flag("video", "off");
      flag("logo", "on");
      later(() => {
        try {
          video!.pause();
        } catch {}
      }, INTRO.logoRevealMs);
      later(() => exit(false), INTRO.logoRevealMs + INTRO.logoHoldMs);
    }

    /** Autoplay blocked, the file errored, or it never started in time. */
    function toLite() {
      if (phase !== "loading") {
        if (phase === "video") toLogo();
        return;
      }
      phase = "lite";
      flag("pulse", "off");
      flag("lite", "on");
      try {
        video!.pause();
        video!.removeAttribute("src");
        video!.load();
      } catch {}
      later(toLogo, INTRO.liteHoldMs);
    }

    function exit(fast: boolean) {
      if (done || phase === "exit") return;
      clearAll();
      phase = "exit";
      const ms = fast ? 350 : INTRO.exitMs;
      intro!.style.setProperty("--exit", `${ms}ms`);
      // The page's own load-in starts now, under the fading overlay.
      html.setAttribute("data-intro", "exiting");
      page?.removeAttribute("inert");
      flag("exit", "on");
      later(finish, ms + 40);
    }

    function finish() {
      done = true;
      html.setAttribute("data-intro", "done");
      // Drop the source as well as pausing: if the visitor skipped early the
      // video may still be downloading, and nobody should pay for bytes they
      // chose not to watch.
      try {
        video!.pause();
        video!.removeAttribute("src");
        video!.load();
      } catch {}
      setMounted(false);
      window.dispatchEvent(new CustomEvent("birthroots:intro-done"));
      // <main> carries tabIndex={-1}, so it can actually take focus.
      const target =
        document.getElementById("main") ??
        document.querySelector<HTMLElement>("h1");
      target?.focus?.({ preventScroll: true });
    }

    const onSkip = (e: Event) => {
      e.stopPropagation();
      exit(true);
    };
    const onTap = () => exit(true);
    const onKey = (e: KeyboardEvent) => {
      if (!done && e.key === "Escape") exit(true);
    };
    const onVisibility = () => {
      if (done) return;
      if (document.hidden) {
        try {
          video.pause();
        } catch {}
      } else if (phase === "video") {
        void video.play().catch(toLite);
      }
    };
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted && !done) finish();
    };
    const onMeta = () => {
      video.playbackRate = INTRO.speed;
    };

    skipBtn?.addEventListener("click", onSkip);
    if (INTRO.skipOnTap) intro.addEventListener("click", onTap);
    document.addEventListener("keydown", onKey);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pageshow", onPageShow);
    video.addEventListener("loadedmetadata", onMeta);
    video.addEventListener("playing", onPlaying, { once: true });
    video.addEventListener("error", toLite);
    video.addEventListener("ended", toLogo);

    // Start. The source is only set here, so nothing downloads unless we play.
    // The 720 file is small enough for every screen; only 3g drops to the 480.
    const conn = (
      navigator as Navigator & { connection?: { effectiveType?: string } }
    ).connection;
    const slow = /(^|-)3g$/.test(conn?.effectiveType ?? "");
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.src = slow ? INTRO.video.lo : INTRO.video.hi;
    void video.play().catch(toLite);

    later(() => {
      if (phase === "loading") toLite();
    }, INTRO.startTimeoutMs);
    // Safety net: a visitor can never get stuck behind the overlay.
    later(() => exit(true), INTRO.maxTotalMs);

    return () => {
      clearAll();
      skipBtn?.removeEventListener("click", onSkip);
      intro.removeEventListener("click", onTap);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pageshow", onPageShow);
      video.removeEventListener("loadedmetadata", onMeta);
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("error", toLite);
      video.removeEventListener("ended", toLogo);
      page?.removeAttribute("inert");
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      id="intro"
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Birth Roots Hospital"
      data-pulse="on"
    >
      <div className="stage">
        <div className="center">
          <svg
            className="pulse"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
          >
            <path
              fill="#FA5088"
              d="M12 21s-7.5-4.6-9.6-9.2C.9 8.3 2.8 4.5 6.4 4.5c2 0 3.7 1 4.6 2.6.2.4.8.4 1 0 .9-1.6 2.6-2.6 4.6-2.6 3.6 0 5.5 3.8 4 7.3C19.5 16.4 12 21 12 21z"
            />
          </svg>

          {/* A circular porthole of its own compositing layer: it clips both
              the video and its fallback to a circle, so no square bounding-box
              edge from either one is ever visible, on any device. */}
          <div className="media">
            <video
              ref={videoRef}
              className="video"
              muted
              playsInline
              preload="none"
              tabIndex={-1}
              aria-hidden="true"
              disablePictureInPicture
              disableRemotePlayback
            />

            <div className="lite" aria-hidden="true">
              <svg
                className="intro-ring"
                viewBox="0 0 100 100"
                focusable="false"
              >
                <circle cx="50" cy="50" r="49" pathLength="1" />
              </svg>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={sketchRef}
                className="sketch"
                alt=""
                width={INTRO.lite.width}
                height={INTRO.lite.height}
              />
            </div>
          </div>

          <div className="bloom" aria-hidden="true" />

          <div className="logo-wrap">
            {/* A plain <img> keeps the logo's white background exactly as supplied. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={logoRef}
              className="logo"
              alt={INTRO.logo.alt}
              width={INTRO.logo.width}
              height={INTRO.logo.height}
            />
            <span className="rule" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="controls">
        {INTRO.showHelpline && (
          <a
            className="help"
            href={`tel:${INTRO.helpline.tel}`}
            onClick={(e) => e.stopPropagation()}
          >
            Need help now? Call {INTRO.helpline.label}
          </a>
        )}
        <button
          type="button"
          className="skip"
          ref={skipRef}
          aria-label="Skip intro and go to the website"
        >
          Skip intro
        </button>
      </div>

      <div className="progress" aria-hidden="true">
        <i ref={barRef} />
      </div>
    </div>
  );
}
