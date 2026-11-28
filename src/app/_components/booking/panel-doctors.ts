import { type PanelDoctor } from "~/app/_components/booking/appointment-panel";
import { DOCTORS } from "~/config/doctors";
import { specialityLabel } from "~/config/specialities";
import { isTodo } from "~/lib/todo";

/** Doctors in the plain shape the (client) appointment panel needs. */
export function panelDoctors(): PanelDoctor[] {
  return DOCTORS.map((d) => ({
    slug: d.slug,
    name: d.name,
    specialities: d.specialities.map((id) => ({ id, label: specialityLabel(id) })),
    photo: d.photo,
    photoPosition: d.photoPosition,
    qualification: isTodo(d.qualification) ? undefined : d.qualification,
    department: isTodo(d.department) ? undefined : d.department,
  }));
}
