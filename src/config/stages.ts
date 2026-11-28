/**
 * The six stages of care, in journey order.
 *
 * `art` is the illustrated character for that stage — one consistent woman
 * drawn through her whole journey. The files were cut from the approved
 * Birth Roots journey artwork in /public/Theams and live in /public/journey.
 * `w`/`h` are each file's intrinsic size: the row scales them all by one
 * factor, so the character keeps the same size from stage to stage.
 *
 * `icon` is a Health Icons outline from /public/icons (CC0, see its LICENSE).
 */
export const STAGES = [
  {
    id: "fertility",
    label: "Fertility",
    blurb: "Every dream begins with hope.",
    art: "/journey/fertility.webp",
    w: 394,
    h: 488,
    icon: "/icons/fertility.svg",
    alt: "An expectant woman with her hands pressed together in hope",
  },
  {
    id: "pregnancy",
    label: "Pregnancy",
    blurb: "A beautiful new life begins.",
    art: "/journey/pregnancy.webp",
    w: 326,
    h: 528,
    icon: "/icons/maternity.svg",
    alt: "The same woman, pregnant, holding her belly",
  },
  {
    id: "first-scan",
    label: "First Scan",
    blurb: "The first glimpse of a miracle.",
    art: "/journey/first-scan.webp",
    w: 428,
    h: 490,
    icon: "/icons/scan.svg",
    alt: "The mother looking at her baby's ultrasound scan",
  },
  {
    id: "birth",
    label: "Birth",
    blurb: "The most beautiful first meeting.",
    art: "/journey/birth.webp",
    w: 406,
    h: 488,
    icon: "/icons/newborn.svg",
    alt: "The mother holding her newborn for the first time",
  },
  {
    id: "newborn",
    label: "Newborn Care",
    blurb: "Every little moment matters.",
    art: "/journey/newborn.webp",
    w: 316,
    h: 428,
    icon: "/icons/baby.svg",
    alt: "The mother cradling her baby close",
  },
  {
    id: "feeding",
    label: "Feeding",
    blurb: "Love in its purest form.",
    art: "/journey/feeding.webp",
    w: 440,
    h: 490,
    icon: "/icons/feeding.svg",
    alt: "The mother lifting her smiling baby",
  },
] as const;

export type Stage = (typeof STAGES)[number];

/**
 * How far each stage sits above the baseline on the desktop row, in CSS pixels.
 * The journey line is drawn through these same numbers, so the milestone dots
 * always sit on it.
 */
export const STAGE_RISE = [0, -6, -14, -8, -38, -66] as const;
