/**
 * The sketch-story intro that plays once per session on the home page.
 *
 * How to control it
 * -----------------
 * Turn it off entirely        set `enabled: false` (the head script then never
 *                             marks the document, so nothing is shown or loaded).
 * Change how often it plays   set `frequency`: "session" (once per tab session,
 *                             the default), "daily" (once per 24 hours) or
 *                             "always" (every page load).
 * Replay it for everyone      bump `version`. It is part of the storage key, so
 *                             a new value makes every visitor see it again.
 * Replace the video           re-encode with scripts/prepare-intro.sh in
 *                             /birthroots-intro-kit-v2, drop the files into
 *                             /public/intro, then check `logoStartAtSec`: it is
 *                             the moment on the video's own timeline where the
 *                             drawing has settled on the clean heart and the
 *                             real logo takes over.
 * Change how long it runs     the whole intro is about 8.5s: the 7.08s file at
 *                             `speed` (1.1x -> 6.3s of playback, with the
 *                             handover at logoStartAtSec), then logoRevealMs +
 *                             logoHoldMs + exitMs. Raise `speed` to shorten it
 *                             without touching the file; the sketch simply
 *                             draws faster.
 * Preview it                  add ?intro to the URL to replay it (this bypasses
 *                             the frequency check only, never reduced motion),
 *                             or ?nointro to skip it.
 */
import { BRAND } from "./brand";

export const INTRO = {
  enabled: true,
  /** Bump to replay the intro for everyone (e.g. after replacing the video). */
  version: "v2",
  frequency: "session" as "session" | "daily" | "always",
  onlyOnHome: true,
  /** 1.0 plays the file exactly as generated. */
  speed: 1.1,
  startTimeoutMs: 2500,
  /** Video time at which the sketch heart crossfades into the real logo (the file ends at 7.08s). */
  logoStartAtSec: 6.9,
  logoRevealMs: 800,
  logoHoldMs: 900,
  /** How long the short fallback's ring and sketch hold before the logo takes over. */
  liteHoldMs: 1300,
  exitMs: 600,
  maxTotalMs: 14000,
  skipOnTap: true,
  showHelpline: true,
  /** The 720 file is only ~0.45 MB, so every screen gets it unless the connection is 3g. */
  video: {
    hi: "/intro/birthroots-intro-720.mp4",
    lo: "/intro/birthroots-intro-480.mp4",
  },
  logo: {
    webp: "/brand/birthroots-logo-intro.webp",
    png: "/brand/birthroots-logo-intro.png",
    alt: "Dr. Shruthi Goli's Birth Roots Hospital, Centre of Excellence",
    width: 1222,
    height: 372,
  },
  lite: { sketch: "/intro/pregnant-sketch.webp", width: 534, height: 1088 },
  helpline: BRAND.helpline,
} as const;

/** sessionStorage / localStorage key; the version makes a new video replay. */
export const INTRO_KEY = `br_intro_${INTRO.version}`;
