// The six services shown as photo cards on the home page.
// Photos live in /public/services (webp copies of the supplied service-*.png files).
// Icons are Health Icons outlines in /public/icons — see that folder's LICENSE.txt.
export const SERVICE_CARDS = [
  {
    id: "fertility",
    title: "Fertility & IVF",
    image: "/services/svc-fertility.webp",
    icon: "/icons/fertility.svg",
    alt: "A newborn baby's feet cradled in a mother's hands",
  },
  {
    id: "maternity",
    title: "Maternity Care",
    image: "/services/birthroot-indian-pregnancy-consultation.webp",
    icon: "/icons/maternity.svg",
    alt: "An obstetrician listening to an expecting mother's belly during an antenatal check-up",
  },
  {
    id: "fetal",
    title: "Fetal Medicine",
    image: "/services/indian-pregnancy-ultrasound-results.webp",
    icon: "/icons/fetal.svg",
    alt: "A doctor showing ultrasound scan results to an expecting mother beside the scanner",
  },
  {
    id: "newborn",
    title: "Newborn Care",
    image: "/services/indian-mother-holding-newborn-baby.webp",
    icon: "/icons/newborn.svg",
    alt: "A mother cradling her swaddled newborn baby in the maternity ward",
  },
  {
    id: "gynaecology",
    title: "Gynaecology",
    image: "/services/indian-baby-pediatrician-consultation.webp",
    icon: "/icons/gynaecology.svg",
    alt: "A doctor consulting a mother and her child in the clinic",
  },
  {
    id: "laparoscopy",
    title: "Laparoscopy",
    image: "/services/svc-laparoscopy.webp",
    icon: "/icons/laparoscopy.svg",
    alt: "A nurse handing a newborn to the mother in the delivery room",
  },
] as const;

export type ServiceCard = (typeof SERVICE_CARDS)[number];
