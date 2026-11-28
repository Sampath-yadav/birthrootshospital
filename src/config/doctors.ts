import { type SpecialityId } from "./specialities";

export type Doctor = {
  /** Used by the booking bar query string. */
  id: string;
  /** Used by /specialists/<slug>. */
  slug: string;
  name: string;
  qualification: string;
  role: string;
  /** Short department line shown on the profile header. */
  department: string;
  specialities: SpecialityId[];
  /** Real hospital photo only. While unset, the card shows the doctor's initials. */
  photo?: string;
  /** CSS object-position for the portrait crop. */
  photoPosition?: string;
  /** Paragraphs for "About". Only facts the hospital has confirmed. */
  about: string[];
  /** Only shown once confirmed. */
  registration?: string;
  /** Marks the hospital's lead consultant. One doctor only. */
  chiefConsultant?: boolean;

  /* ---------------------------------------------------------------------
   * Everything below is optional and drives the profile page. Each block is
   * rendered — and its sidebar link shown — only when it holds real content,
   * so nothing is ever invented or padded out to fill the layout.
   * ------------------------------------------------------------------- */

  /** Short display chips (exact wording), e.g. "Gynecology & Laparoscopy".
   * Separate from `specialities`, which drives the site's filter chips and
   * must stay within the fixed SpecialityId list. */
  tags?: string[];
  /** e.g. "Full-time doctor at Birth Roots". */
  availability?: string;
  /** Whole years in practice. Shows the "Years of experience" tile. */
  experienceYears?: number;
  /** Patients cared for. Shows the "Patients cared for" tile. */
  patientsServed?: number;
  /** Degrees and training, one per line. */
  qualifications?: string[];
  /** Conditions and procedures this doctor handles. */
  expertise?: string[];
  /** Posts held, most recent first. */
  experience?: { role: string; place: string; period?: string }[];
  /** Awards, fellowships and recognitions. */
  awards?: string[];
};

export const DOCTORS: Doctor[] = [
  {
    id: "shruthi-goli",
    slug: "dr-shruthi-goli",
    name: "Dr. Shruthi Goli",
    qualification: "MBBS, DNB OBG",
    role: "Gynecologist & Obstetrician, Laparoscopy Specialist, Infertility Specialist",
    department: "Gynaecology, Obstetrics & Infertility (IVF)",
    tags: ["Obstetrics", "Gynecology & Laparoscopy", "IVF & Infertility"],
    specialities: ["maternity", "gynaecology", "laparoscopy", "fertility"],
    photo: "/doctors/shruthi-goli.webp",
    photoPosition: "50% 20%",
    chiefConsultant: true,
    availability: "Full-time doctor at Birth Roots",
    about: [
      "Dr. Shruthi Goli leads the team at Birth Roots in Mancherial, where she practises as a gynaecologist and obstetrician with a special focus on laparoscopy and infertility care. She holds an MBBS and a DNB in Obstetrics and Gynaecology, and her work follows a woman through every stage the hospital cares for, from pregnancy and childbirth to keyhole surgery and fertility treatment, including IVF. Her approach to care is simple: “Every mother and child are special at Birth Roots. We strive to give them the best care.”",
    ],
    // TODO(confirm): the Instagram bio shows "Reg.No.76318" — confirm whose it is
    // and whether it should be published before filling this in.
    registration: undefined,
    // TODO(user): years in practice and patients cared for. The tiles stay
    // hidden until these are real numbers — never estimate them.
    experienceYears: undefined,
    patientsServed: undefined,
  },
  {
    id: "eshwar",
    slug: "dr-eshwar",
    name: "Dr. B. Eshwar",
    qualification: "MBBS, DCH (NBE)",
    role: "Pediatrician",
    department: "Pediatrics & Neonatology",
    tags: ["Pediatrics", "Neonatology"],
    specialities: ["newborn"],
    photo: "/doctors/b-eshwar.webp",
    photoPosition: "50% 25%",
    availability: "Full-time doctor at Birth Roots",
    about: [
      "Dr. B. Eshwar is the pediatrician at Birth Roots. He holds an MBBS and a DCH (NBE), and his speciality covers pediatrics and neonatology, the care of newborns and children.",
      "Having a pediatrician within the hospital means a newborn can be looked after from the first hours of life, right alongside the mother and the obstetric team. Dr. B. Eshwar is a full-time doctor at Birth Roots.",
    ],
  },
  {
    id: "chandana",
    slug: "dr-chandana",
    name: "Dr. B. Chandana",
    qualification: "MBBS, DGO, DNB OBG",
    role: "Gynecologist & Obstetrician",
    department: "Gynecology & Obstetrics",
    tags: ["Obstetrics", "Gynecology"],
    specialities: ["maternity", "gynaecology"],
    photo: "/doctors/b-chandana.webp",
    photoPosition: "50% 20%",
    availability: "Full-time doctor at Birth Roots",
    about: [
      "Dr. B. Chandana is a gynecologist and obstetrician at Birth Roots. She holds an MBBS, a DGO and a DNB in Obstetrics and Gynaecology.",
      "She cares for women through pregnancy and childbirth as well as everyday gynaecological health, working closely with the rest of the Birth Roots team. Dr. Chandana is a full-time doctor at Birth Roots.",
    ],
  },
  {
    id: "vishanth-kumar",
    slug: "dr-vishanth-kumar",
    name: "Dr. B. Vishanth Kumar",
    qualification: "MBBS, MD Anesthesiology",
    role: "Anesthesiologist",
    department: "Anesthesiology & Critical Care",
    tags: ["Anesthesiology", "Critical Care"],
    specialities: ["anesthesiology"],
    photo: "/doctors/b-vishanth-kumar.webp",
    photoPosition: "50% 20%",
    availability: "Full-time doctor at Birth Roots",
    about: [
      "Dr. B. Vishanth Kumar is the anesthesiologist at Birth Roots. He holds an MBBS and an MD in Anesthesiology, and his speciality covers anesthesia and critical care.",
      "An anesthesiologist looks after a patient's comfort and safety during surgery and delivery, and monitors recovery afterwards. Dr. Vishanth Kumar is a full-time doctor at Birth Roots.",
    ],
  },
  {
    id: "poojitha",
    slug: "dr-poojitha",
    name: "Dr. J. Poojitha",
    qualification: "MBBS, DGO, Fetal Medicine",
    role: "Fetal Medicine Specialist (Fetal Scanning)",
    department: "Fetal Medicine",
    tags: ["Fetal Medicine", "Fetal Scanning"],
    specialities: ["fetal"],
    photo: "/doctors/j-poojitha.webp",
    photoPosition: "50% 20%",
    availability: "Full-time doctor at Birth Roots",
    about: [
      "Dr. J. Poojitha is the fetal medicine specialist at Birth Roots. She holds an MBBS and a DGO, with further training in Fetal Medicine, and performs fetal scanning for expecting mothers.",
      "Fetal medicine looks after the health and development of the baby during pregnancy. Careful scanning helps the care team understand how a baby is growing and plan the right support for mother and child. Dr. Poojitha is a full-time doctor at Birth Roots.",
    ],
  },
  {
    id: "avanija",
    slug: "dr-avanija",
    name: "Dr. S.V. Avanija",
    qualification: "BDS, M.Sc. Clinical Embryology",
    role: "Embryologist",
    department: "Embryology",
    tags: ["Embryology", "IVF"],
    specialities: ["embryology", "fertility"],
    photo: "/doctors/sv-avanija.webp",
    photoPosition: "50% 20%",
    availability: "Full-time doctor at Birth Roots",
    about: [
      "Dr. S.V. Avanija is the embryologist at Birth Roots. She holds a BDS and an M.Sc. in Clinical Embryology, and works with the IVF programme.",
      "Embryology is the laboratory side of fertility treatment: handling eggs, sperm and embryos with great care during IVF. Dr. Avanija is a full-time doctor at Birth Roots.",
    ],
  },
];

export function findDoctor(idOrSlug: string | undefined): Doctor | undefined {
  if (!idOrSlug) return undefined;
  return DOCTORS.find((d) => d.slug === idOrSlug || d.id === idOrSlug);
}
