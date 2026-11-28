# Birth Roots: sketch intro animation, v2 (prompt for Claude in Antigravity)

Paste everything under the line into Antigravity (Claude, Planning mode if available). Attach, or make sure these exist in the project:

- `reference/intro-preview.html`: a working reference of the whole sequence. **Port this; do not redesign it.**
- The `public/intro/` and `public/brand/` asset files from this kit (list in section 3).
- Optional, for context only: the original `gemini_generated_video_7ac34ee5.mp4` and your pink sketch image.

---

## 0. Role and two-phase rule

You are a senior front-end engineer working on the existing Birth Roots Hospital website (T3 stack: Next.js App Router, TypeScript strict, Tailwind, tRPC). The site, its design tokens, the fade and reveal system (`.fx-load`, `Reveal`) and the hero already exist.

**Phase 1: inspect and propose. Change nothing.** Report in 12 lines or fewer: Next.js and Tailwind versions, the structure of `src/app/layout.tsx` (where `<html>` and `<body>` are rendered), whether `public/intro/` and `public/brand/` assets are present, whether any preloader already exists, how the hero slider starts (its autoplay hook), whether `.fx-load` and `Reveal` exist, and exactly which files you will create and modify. Then **stop and wait for me to reply "approved".**

**Phase 2: implement** only what this prompt describes.

## 1. What the intro is

The approved animation is a logo-style sketch sequence inside a thin rose-pink ring, on white. It plays once per browser session on the home page, then hands over smoothly to the existing homepage. This is the exact scenario of the video:

1. **A pregnant woman is drawn** in pink line art (the same drawing as the pink sketch I supplied); the ring draws itself around her and a small heart glows on her belly.
2. **She dissolves into the same mother holding and kissing her newborn**, a heart floats up, and soft sparkles drift past.
3. **The drawing unravels into a single ribbon that forms a heart** while the ring fades away.
4. **The heart converts into the Birth Roots logo**, which holds, then the page opens.

The video itself ends on the clean heart (step 3). **Step 4 is done by code with the real logo.**

## 2. Decisions already made (do not reopen them)

- **Do not regenerate, edit or generate video.** No AI video tools. If I replace the video later I will use the ffmpeg script in the kit.
- **The real logo replaces the AI-drawn logo.** The video's own final logo is an AI approximation: it shows `®` instead of `™`, it is missing the "FERTILITY | MATERNITY | LAPAROSCOPY" line, its heart is a paler, softer pink and its lettering is thinner and slightly blurry. For a hospital's brand it must be the real one. I cut the video at 7.06 seconds (the clean heart, before any logo text appears), so the visitor sees the same story: the sketch becomes the logo. Use only `public/brand/birthroots-logo-intro.webp` (PNG fallback provided); it keeps the original colours exactly.
- The brand pinks are the project tokens (`--strong #FF69B4`, `--deep #D6336C`, logo pink `#FA5088`). Do not introduce another pink.
- A hospital site must never block the visitor. The intro is skippable from the first second, never replays within a session, and never stands between a patient and an appointment or phone number.

## 3. Assets (already prepared; verify, do not regenerate)

| File | What it is |
|---|---|
| `public/intro/birthroots-intro-720.mp4` | The video. H.264 High, **720×720 square**, 24 fps, 7.08 s, about 0.46 MB, no audio, `faststart`. Centre-cropped from the 1280×720 source to the square that holds the whole artwork (nothing of the drawing is cropped). Off-white background pushed to pure white, mild sharpening, ends on the clean heart. |
| `public/intro/birthroots-intro-480.mp4` | Same video at 480×480, about 0.18 MB, for 3G connections. |
| `public/intro/birthroots-intro-720.webm` | Optional VP9 version (about 0.2 MB). MP4 is the primary source. |
| `public/brand/birthroots-logo-intro.webp` and `.png` | The real logo, trimmed of surrounding whitespace, pure white background, 1222×372. Meant to be shown with `mix-blend-mode: multiply` over white. |
| `public/intro/pregnant-sketch.webp` and `.png` | The pink pregnant-woman sketch, used only by the short fallback intro. |

Verify each file exists and report its size. If any is missing, stop and ask me.

Video timeline (on the video's own clock), so you can check your work:

| Time | What is on screen |
|---|---|
| 0.0 to 0.5 s | White. The ring and the first pink strokes begin to draw. |
| 0.5 to 1.7 s | The pregnant woman is drawn inside the ring. |
| 1.7 to 2.3 s | A pink glow and a small heart appear on her belly. |
| 2.3 to 3.0 s | She dissolves into the mother holding her newborn. |
| 3.3 to 4.7 s | A heart floats up beside them. |
| 5.0 to 6.0 s | Soft sparkles drift past. |
| 6.0 to 6.9 s | The drawing unravels into a ribbon that forms a heart; the ring fades. |
| 6.9 to 7.06 s | Only the clean heart outline on pure white. |

## 4. The experience (the spec; the reference file implements it)

### 4.1 Sequence (defaults; all are config values)

| Time (real) | What happens |
|---|---|
| 0 ms | The white overlay is already on screen at first paint (no flash of the homepage). A small pink heart pulses in the centre (CSS only). |
| about 0.3 to 1.2 s | When the video is actually `playing`, the heart fades out and the video fades in (350 ms). Playback speed is 1.1x (set `speed` to 1.0 to play it exactly as generated). |
| 0.6 s | The **Skip intro** button, the helpline link and the progress line fade in. |
| about 6.3 s | When the video reaches 6.9 s on its own clock, the **conversion** happens: the video fades out (450 ms); a soft pink glow blooms behind the centre (900 ms); the real logo fades in, scales from 0.96 to 1 and sharpens from an 8 px blur (800 ms); a 2 px pink hairline draws under it (800 ms, 250 ms late). |
| about 7.1 to 8.0 s | The logo holds for 0.9 seconds. |
| 8.0 s | **Exit:** the overlay fades out over 600 ms. At the start of the fade the page's own load-in (`.fx-load`, header fade, hero text) starts underneath, so the homepage arrives as the overlay leaves. |
| about 8.7 s | Overlay removed, scrolling restored, focus moved to the page, event `birthroots:intro-done` dispatched. |

The visitor can leave at any moment (350 ms fade).

### 4.2 Interactive and respectful of the visitor

- **Skip intro** button (bottom-right on desktop, bottom-centre on phones): a white pill with a 1px hairline border, bold ink text, visible focus ring. It receives keyboard focus when the intro starts.
- Tapping or clicking anywhere on the overlay also skips (config `skipOnTap`, default on). `Escape` skips.
- **Helpline link** bottom-left on desktop, below the skip button on phones: "Need help now? Call +91 96668 90099" (`tel:`; take the number from `BRAND.helpline`, do not hard-code it). Colour `--deep`, underlined.
- A thin pink progress line along the bottom edge shows how much of the intro remains. It is decorative (`aria-hidden`) and hides during the logo reveal.
- The video pauses when the tab is hidden and resumes when it returns.
- No sound, no audio track, no visible controls, no Picture-in-Picture.

### 4.3 Who sees it, and how often

The intro plays only when **all** are true: it is the home page (`/`), the visitor has not seen it this session, and none of the skip conditions below applies.

Skip it completely (go straight to the site) when: `prefers-reduced-motion: reduce`; the URL has `?nointro`; the connection has `saveData` or an `effectiveType` of `2g` or `slow-2g`; the user agent looks like a crawler or automation (`bot|crawl|spider|lighthouse|headless`) or `navigator.webdriver` is true (so search engines and Lighthouse see the real page). Deep links (`/about`, `/contact`, `/fertility-ivf`, and so on) never show the intro.

Frequency is a config value: `"session"` (default, `sessionStorage`), `"daily"` (`localStorage` with a timestamp) or `"always"`. The storage key includes a `version` string, so replacing the video and bumping the version replays it for everyone. `?intro` replays it for review (it bypasses the session check only, never reduced motion).

### 4.4 Fallbacks (the visitor must never see a blank or stuck screen)

| Situation | Behaviour |
|---|---|
| Autoplay is blocked (for example iOS Low Power Mode), the video errors, or it is not playing within 2.5 s | Short fallback in the same visual language: the rose ring draws itself (1.2 s), the pink sketch (`pregnant-sketch.webp`) is revealed top to bottom inside it (1.1 s), then the same conversion to the real logo, hold and exit. About 4 seconds in total. |
| Video fails during playback | Jump straight to the logo conversion. |
| Anything stalls | A hard cap of 14 seconds forces the exit. |
| JavaScript disabled | The overlay is never shown (it is `display:none` unless `<html data-intro="active">`, which only JavaScript sets). |
| Back/forward cache restore (`pageshow` persisted) | Remove the overlay immediately. |

### 4.5 How it looks

- Full-screen pure white (`#FFFFFF`) overlay, always light even if the site is in dark mode.
- The video is **square** and centred: width `min(94vw, 78svh, 760px)`, aspect ratio 1/1. Because the square already contains the whole ring and drawing, the **same file works on desktop, tablet and phone, and the artwork fills a phone's width**. Do not crop or scale it any further. On desktop it shows at about its native 720 px size, so it is never blurrily up-scaled. The stage sits about 3% of the viewport height above centre to leave room for the controls.
- The video and the logo use `mix-blend-mode: multiply` over the white overlay, so any residual off-white disappears and no square edge is ever visible.
- Logo width `min(78vw, 560px)`.
- Quality note: the source is 720p at 24 fps, so lines are as sharp as that source allows. Do not add upscaling, filters or `image-rendering` tricks. If a crisper version is wanted later, regenerate the video at 1080p (see the appendix).

## 5. Implementation steps (Phase 2, after I say "approved")

### Step 1: Assets and config

1. Confirm the files from section 3 are in `public/`.
2. Create `src/config/intro.ts`:
```ts
import { BRAND } from "./brand";
export const INTRO = {
  enabled: true,
  version: "v2",                      // bump to replay the intro for everyone (e.g. after replacing the video)
  frequency: "session" as "session" | "daily" | "always",
  onlyOnHome: true,
  speed: 1.1,                         // 1.0 = exactly as generated
  startTimeoutMs: 2500,
  logoStartAtSec: 6.9,                // time on the video's own clock at which the sketch heart converts into the logo
  logoRevealMs: 800, logoHoldMs: 900, exitMs: 600, maxTotalMs: 14000,
  skipOnTap: true,
  showHelpline: true,
  video: { hi: "/intro/birthroots-intro-720.mp4", lo: "/intro/birthroots-intro-480.mp4" },
  logo:  { webp: "/brand/birthroots-logo-intro.webp", png: "/brand/birthroots-logo-intro.png",
           alt: "Dr. Shruthi Goli’s Birth Roots Hospital, Centre of Excellence", width: 1222, height: 372 },
  lite:  { sketch: "/intro/pregnant-sketch.webp", width: 534, height: 1088 },
  helpline: BRAND.helpline,
} as const;
```

### Step 2: The pre-paint script (`src/lib/intro/head-script.ts`)

Export a string built from `INTRO` that mirrors the first `<script>` in the reference file. It runs in `<head>` before first paint, applies the skip conditions and the frequency rule from 4.3 (honouring `onlyOnHome`), and sets `data-intro="active"` on `<html>` when the intro should play. Render it in `src/app/layout.tsx` as the first element of `<head>` with `dangerouslySetInnerHTML` (or `next/script` with `strategy="beforeInteractive"` if that is how the repo already handles inline scripts). Add `suppressHydrationWarning` to `<html>`, because the script changes its attributes before React hydrates.

### Step 3: CSS (`globals.css`, or a CSS module imported by the overlay)

Port the intro styles from the reference: the `#intro` overlay (hidden unless `html[data-intro="active"]` or `"exiting"`), the stage, the heart pulse, the square video, the fallback ring and sketch, the pink bloom, the logo and hairline, the controls, the progress line and the exit fade. Use the project's existing tokens (`--strong`, `--deep`, `--ink`, `--ease-out`, `--ease-io`) instead of the reference's local copies. Add `html[data-intro="active"]{overflow:hidden}`.

### Step 4: Components (`src/app/_components/intro/`)

- `intro-overlay.tsx` (client component, rendered in `layout.tsx` at the top of `<body>`, before `{children}`): the server-rendered overlay markup from the reference (`role="dialog"`, `aria-modal="true"`, `aria-label="Welcome to Birth Roots Hospital"`) plus the logic from the reference script, rewritten in React with refs and effects. It does nothing, and removes itself, when `<html data-intro>` is not `active`. Use a plain `<img>` (or `next/image` with explicit width and height) for the logo.
- Keep the state machine from the reference: phases `loading`, `video`, `lite`, `logo`, `exit`; flags `data-pulse`, `data-video`, `data-lite`, `data-logo`, `data-exit` on the overlay; the same timings from `INTRO`.
- Video element: `muted`, `playsInline`, `preload="none"` in the markup. In the effect set `video.muted = true` and `video.defaultMuted = true`, choose `INTRO.video.lo` when `navigator.connection.effectiveType` is `3g` (otherwise `hi`), set `src`, set `playbackRate`, call `play()`, and handle a rejected promise by switching to the short fallback.
- Mark the rest of the page `inert` while the intro is active (on the wrapper that holds `{children}`; add one if needed) and remove it as the exit begins. Move focus to the Skip button at the start; at the end, move focus to the page's `<h1>` or `<main>` (`tabIndex={-1}`, `preventScroll`).
- Clean up every timer, `requestAnimationFrame` and event listener on unmount.

### Step 5: Handoff to the existing homepage

- While `data-intro="active"`, pause the page's own load-in so it plays when the intro ends: `html[data-intro="active"] .fx-load, html[data-intro="active"] .fx-load-fade { animation-play-state: paused }` (use the actual class names in the repo; skip this if they do not exist).
- The hero slider must not advance behind the overlay. Make its autoplay wait while `document.documentElement.dataset.intro === "active"` and start on the `birthroots:intro-done` window event (or when the attribute is not `active`). Change nothing else about the hero.
- The overlay's exit must cause no layout shift: it is `position: fixed` and nothing reflows when it is removed.

### Step 6: Accessibility

- The overlay is a modal dialog with a label. The video is `aria-hidden="true"` and `tabIndex={-1}`. The logo has the alt text from config.
- The Skip button has `aria-label="Skip intro and go to the website"` and a visible focus ring (3px ink outline, 3px offset).
- Contrast: the skip button is ink on white; the helpline link is `#D6336C` on white (4.6:1).
- Reduced motion: no intro at all (handled by the head script). Also keep CSS `@media (prefers-reduced-motion: reduce)` rules that disable the overlay's transitions, as a second safeguard.
- WCAG: the intro lasts under about 9 seconds, has no sound, and can be stopped with one control.

### Step 7: Performance and SEO

- The homepage HTML, hydration and data loading must not wait for the video. The video starts loading only when the intro is active (`preload="none"` in the markup, `src` set in the effect). It is under half a megabyte, so it starts almost immediately.
- The overlay is hidden by default in the server HTML, so the full homepage is in the HTML for search engines; crawlers and Lighthouse skip the intro (4.3).
- No new dependencies. No animation library.
- Report Largest Contentful Paint, Cumulative Layout Shift and Total Blocking Time before and after, from a normal desktop run and a throttled mobile run (the intro is skipped for Lighthouse, so also test the real experience by hand on a throttled connection). CLS must stay 0.

### Step 8: Tell me how to control it

Add a short comment block at the top of `src/config/intro.ts` explaining: how to turn the intro off (`enabled: false`), how to change the frequency, how to replay it for everyone (bump `version`), how to change the speed, how to replace the video (re-encode with the ffmpeg script in the kit, replace the files in `public/intro/`, then re-check `logoStartAtSec`), and how to preview it (`?intro` to replay, `?nointro` to bypass).

## 6. Testing (do all; report the result of each)

1. Desktop at 1440×900 and 1920×1080: the video plays, the sketch converts into the logo, the overlay exits, and the homepage load-in starts under the fading overlay. **No square edge or tint is visible around the video** on any screen size.
2. Phones at 360×640 and 390×844, and a tablet at 768×1024: the whole ring is visible and not clipped, it fills most of the width, controls are reachable and do not overlap the ring or the logo.
3. The conversion moment (about 6.3 s real time): the sketch heart and the logo crossfade smoothly; no ghost text, no double logo, no jump in position.
4. Skip by button, by tapping anywhere, by Escape, and by keyboard (Tab to the button, Enter or Space). All exit in about 350 ms.
5. Fallbacks: temporarily rename the video file (error path); throttle to Slow 3G (it should switch to the short fallback within about 2.5 s); simulate blocked autoplay if possible. Each must end on the homepage, never on a blank screen.
6. Sessions: the first load plays; a refresh does not; navigating `/` to `/about` and back with in-app links does not replay; opening `/contact` directly shows no intro; `?intro` replays; `?nointro` skips.
7. Skip conditions: turn on reduced motion (no intro); set the user agent to Googlebot and check that the page HTML contains the homepage content and that `data-intro` is never set.
8. JavaScript disabled: the site shows normally with no overlay.
9. Back/forward cache: go to another site and press Back; no overlay is left behind.
10. Console: no errors and no hydration warnings. `tsc --noEmit`, lint and build pass.

## 7. Do not

Do not redesign the website, change colours or routes, modify any section, or touch the hero's transitions other than making its autoplay wait. Do not add dependencies. Do not edit, re-encode or regenerate the video. Do not use the AI-drawn logo from the original video. Do not play audio.

## 8. Final report

List: files created, files modified, where the video and logo are stored, how to replace the video, how to change how often it plays and how fast it runs, the before and after performance numbers, and anything you could not test (for example a real iPhone in Low Power Mode). Do not call the task done until every item in section 6 has a result.

---

## Appendix: if you want a crisper video later

The video is 720p at 24 fps. The lines are as sharp as that source allows, and the faint ring and sparkles are very light. No processing can add detail that is not there. If you want a crisper one, regenerate it in Gemini with `GEMINI_REGENERATE_PROMPT.md` (it describes this exact scenario at 1080p), compare it with the current one, and keep whichever is better. Then run the kit's ffmpeg script on the new file, check the time at which the heart is clean, and update `logoStartAtSec`.
