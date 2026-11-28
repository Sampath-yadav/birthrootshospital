# Birth Roots intro kit, v2 (new Gemini video)

| File | What it is |
|---|---|
| `INTRO_PROMPT.md` | **The prompt to paste into Claude in Antigravity.** Two phases: inspect first, then implement. |
| `reference/intro-preview.html` | Working reference of the whole sequence. Attach it to the prompt. To preview, open it from this folder (double-click, or serve the folder). Add `?intro` to replay, `?nointro` to bypass. |
| `public/intro/` | The cleaned video (square 720 MP4, 480 MP4, optional WebM) and the pink sketch used by the short fallback. Copy into the project's `public/`. |
| `public/brand/` | The real logo, trimmed, colours unchanged, on pure white (`.webp` and `.png`). Copy into the project's `public/`. |
| `scripts/prepare-intro.sh` | The ffmpeg commands used to clean the video, in case you replace it later. |
| `GEMINI_REGENERATE_PROMPT.md` | Optional: a prompt to regenerate the same scenario at 1080p for a crisper result. |

## What was done to your video
- Kept the whole scenario: pregnant woman, mother and baby, heart, ribbon heart. Played as generated (speed 1.1x by default; 1.0 is exact).
- Cut at 7.06 s, on the clean heart. After that the video drew an AI version of your logo (`®` instead of `™`, no "FERTILITY | MATERNITY | LAPAROSCOPY" line, paler heart, thinner lettering). The real logo takes over there, by code.
- Centre-cropped to the 720×720 square that holds the whole ring and drawing (nothing of the artwork is cut), so phones can show it nearly full width instead of a small 16:9 strip.
- Pushed the off-white background (#F4F4F4 to #FDFDFD) to pure white so the video blends invisibly into the white overlay; mild sharpening; removed the audio track.
- Size: 2.6 MB down to 0.46 MB (720) and 0.18 MB (480).
- Not changed: the artwork itself and the 720p / 24 fps limit of the source.

## Order of use
1. Copy `public/` into the website project.
2. Open Antigravity on the project, choose Claude, paste `INTRO_PROMPT.md`, attach `reference/intro-preview.html`.
3. Read its Phase 1 plan; reply "approved" only if it stays inside the prompt.
4. Test with the checklist in section 6 of the prompt before deploying.
