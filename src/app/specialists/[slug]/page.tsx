import { Building2, Crown, Users } from "lucide-react";
import { type Metadata } from "next";
import { notFound } from "next/navigation";

import { AppointmentPanel } from "~/app/_components/booking/appointment-panel";
import { panelDoctors } from "~/app/_components/booking/panel-doctors";
import { DoctorPortrait } from "~/app/_components/doctors/doctor-card";
import {
  ProfileNav,
  type ProfileSection,
} from "~/app/_components/doctors/profile-nav";
import { BRAND } from "~/config/brand";
import { DOCTORS, findDoctor, type Doctor } from "~/config/doctors";
import { specialityLabel } from "~/config/specialities";
import { physicianJsonLd } from "~/lib/json-ld";
import { breadcrumbJsonLd, pageMeta } from "~/lib/seo";
import { isTodo } from "~/lib/todo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return DOCTORS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doctor = findDoctor((await params).slug);
  if (!doctor) return {};
  const photo = doctor.photo
    ? [{ url: doctor.photo, width: 452, height: 678, alt: doctor.name }]
    : undefined;
  const department = isTodo(doctor.department)
    ? "Birth Roots Hospital"
    : doctor.department;
  const role = isTodo(doctor.role) ? "doctor" : doctor.role;
  return pageMeta({
    title: `${doctor.name} | ${department} in Mancherial`,
    description: `${doctor.name}, ${role} at ${BRAND.name}, Mancherial. See qualifications and request an appointment online.`,
    path: `/specialists/${doctor.slug}`,
    images: photo,
  });
}

/** A heading that the sidebar can scroll to and hand focus. */
function SectionCard({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby={`${id}-title`}
      className="border-line/70 scroll-mt-[calc(var(--header-h)+92px)] rounded-[26px] border bg-white p-5 outline-none sm:p-7 lg:scroll-mt-[calc(var(--header-h)+32px)]"
    >
      <h2
        id={`${id}-title`}
        className="font-display text-ink text-[1.3rem] font-extrabold sm:text-[1.5rem]"
      >
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function StatTile({
  icon: Icon,
  value,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  label: string;
}) {
  return (
    <div className="flex min-w-[132px] flex-col items-center gap-1.5 px-4 text-center">
      <Icon className="text-brand-deep size-6" aria-hidden />
      <p className="font-display text-ink text-[1.15rem] leading-tight font-extrabold">
        {value}
      </p>
      <p className="text-charcoal text-[0.82rem] leading-tight">{label}</p>
    </div>
  );
}

/** Which blocks this doctor has real content for. */
function sectionsFor(doctor: Doctor): ProfileSection[] {
  const list: ProfileSection[] = [{ id: "book", label: "Book Appointment" }];
  if (doctor.about.length) list.push({ id: "about", label: "About the Doctor" });
  if (doctor.qualifications?.length)
    list.push({ id: "qualifications", label: "Qualifications" });
  if (doctor.expertise?.length)
    list.push({ id: "expertise", label: "Areas of Expertise" });
  if (doctor.experience?.length)
    list.push({ id: "experience", label: "Experience" });
  if (doctor.awards?.length)
    list.push({ id: "awards", label: "Awards & Recognition" });
  return list;
}

export default async function DoctorProfile({ params }: Props) {
  const doctor = findDoctor((await params).slug);
  if (!doctor) notFound();

  const department = isTodo(doctor.department) ? null : doctor.department;
  const qualification = isTodo(doctor.qualification)
    ? null
    : doctor.qualification;
  const sections = sectionsFor(doctor);
  // A doctor whose specialities are not confirmed yet cannot be preselected,
  // so the panel opens with the doctor free to choose rather than locked.
  const bookable = doctor.specialities.length > 0;

  const jsonLd = [
    physicianJsonLd(doctor),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Our specialists", path: "/specialists" },
      { name: doctor.name, path: `/specialists/${doctor.slug}` },
    ]),
  ];

  return (
    <>
      {jsonLd.map((data, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}

      <div className="relative isolate overflow-hidden bg-gradient-to-b from-[#FFF7FA] via-white to-[#FDEBF2] pt-[calc(var(--header-h)+20px)] pb-16 sm:pb-24">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <svg
            viewBox="0 0 1440 240"
            preserveAspectRatio="none"
            className="absolute inset-x-0 bottom-0 h-[220px] w-full"
          >
            <path
              d="M0 156c200-58 392-8 584 26s398 24 556-36c110-42 190-42 300-22v116H0Z"
              fill="#FBD5E4"
              opacity="0.45"
            />
          </svg>
        </div>

        <div className="site-container">
          {/* ---------------- Header ---------------- */}
          <section
            aria-labelledby="doctor-name"
            className="border-line/70 rounded-[32px] border bg-white/90 p-5 shadow-[0_24px_60px_-40px_rgba(214,51,108,0.5)] backdrop-blur sm:p-7"
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <DoctorPortrait
                  doctor={doctor}
                  sizes="200px"
                  className="aspect-[4/5] w-32 shrink-0 rounded-[22px] shadow-[0_18px_40px_-24px_rgba(214,51,108,0.6)] sm:w-[168px]"
                />
                <div className="min-w-0">
                  <p className="text-brand-deep text-[0.72rem] font-bold tracking-[0.14em] uppercase">
                    {doctor.chiefConsultant ? "Lead doctor" : "Specialist"}
                  </p>
                  {doctor.chiefConsultant && (
                    <span className="from-brand-strong mt-1.5 mb-1 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r to-[#C8195C] px-3 py-1.5 text-[0.72rem] font-extrabold text-white">
                      <Crown className="size-3.5" aria-hidden />
                      Chief Consultant
                    </span>
                  )}
                  <h1
                    id="doctor-name"
                    className="font-display text-ink mt-1 text-[clamp(1.6rem,3.2vw,2.3rem)] leading-tight font-extrabold"
                  >
                    {doctor.name}
                  </h1>
                  {department && (
                    <p className="text-brand-deep mt-1.5 text-[1.1rem] font-bold">
                      {department}
                    </p>
                  )}
                  {qualification && (
                    <p className="text-charcoal mt-1 text-[0.95rem]">
                      {qualification}
                    </p>
                  )}
                  {(doctor.tags?.length ?? doctor.specialities.length) > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {(
                        doctor.tags ??
                        doctor.specialities.map((id) => specialityLabel(id))
                      ).map((tag) => (
                        <li
                          key={tag}
                          className="border-line text-ink rounded-full border bg-white px-3 py-1.5 text-[0.78rem] font-bold"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Stats. Only ever rendered from confirmed numbers — the years
                  and patient tiles stay hidden until the hospital supplies them. */}
              <div className="bg-brand-tint-1/70 flex flex-wrap items-center justify-center gap-y-5 divide-x divide-[color:var(--line)] rounded-[24px] px-2 py-5 lg:shrink-0">
                {doctor.experienceYears != null && (
                  <StatTile
                    icon={Crown}
                    value={`${doctor.experienceYears}+ Years`}
                    label="of experience"
                  />
                )}
                {doctor.patientsServed != null && (
                  <StatTile
                    icon={Users}
                    value={`${doctor.patientsServed.toLocaleString("en-IN")}+`}
                    label="patients cared for"
                  />
                )}
                <StatTile
                  icon={Building2}
                  value={BRAND.name.replace(" Hospital", "")}
                  label={BRAND.branch.name}
                />
              </div>
            </div>
          </section>

          {/* ---------------- Nav + content ---------------- */}
          <div className="mt-6 grid gap-6 lg:mt-8 lg:grid-cols-[264px_1fr] lg:items-start">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+24px)]">
              <ProfileNav sections={sections} />
            </div>

            <div className="grid gap-6">
              {/* Booking: first thing on the page, as asked */}
              <section
                id="book"
                tabIndex={-1}
                aria-label="Book an appointment"
                className="scroll-mt-[calc(var(--header-h)+92px)] outline-none lg:scroll-mt-[calc(var(--header-h)+32px)]"
              >
                <AppointmentPanel
                  doctors={panelDoctors()}
                  initialDoctor={bookable ? doctor.slug : undefined}
                  lockDoctor={bookable}
                />
              </section>

              {doctor.about.length > 0 && (
                <SectionCard id="about" title={`About ${doctor.name}`}>
                  <div className="text-charcoal space-y-4 leading-relaxed">
                    {doctor.about.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  <dl className="border-line mt-6 grid gap-x-4 gap-y-4 border-t pt-5 sm:grid-cols-3">
                    {qualification && (
                      <div>
                        <dt className="text-charcoal text-[0.75rem] font-bold tracking-wide uppercase">
                          Qualification
                        </dt>
                        <dd className="text-ink mt-1 text-[0.92rem] font-bold">
                          {qualification}
                        </dd>
                      </div>
                    )}
                    {!isTodo(doctor.role) && (
                      <div>
                        <dt className="text-charcoal text-[0.75rem] font-bold tracking-wide uppercase">
                          Role
                        </dt>
                        <dd className="text-ink mt-1 text-[0.92rem] font-bold">
                          {doctor.role}
                        </dd>
                      </div>
                    )}
                    {doctor.availability && (
                      <div>
                        <dt className="text-charcoal text-[0.75rem] font-bold tracking-wide uppercase">
                          Availability
                        </dt>
                        <dd className="text-ink mt-1 text-[0.92rem] font-bold">
                          {doctor.availability}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <p className="text-charcoal mt-5 text-[0.9rem]">
                    For appointments, call our helpline on{" "}
                    <a
                      href={`tel:${BRAND.helpline.tel}`}
                      className="text-brand-deep font-bold underline underline-offset-4"
                    >
                      {BRAND.helpline.label}
                    </a>
                    .
                  </p>
                </SectionCard>
              )}

              {doctor.qualifications?.length ? (
                <SectionCard id="qualifications" title="Qualifications">
                  <ul className="text-charcoal grid gap-2.5">
                    {doctor.qualifications.map((q) => (
                      <li key={q} className="flex gap-3">
                        <span
                          aria-hidden
                          className="bg-brand-strong mt-2 size-1.5 shrink-0 rounded-full"
                        />
                        {q}
                      </li>
                    ))}
                  </ul>
                </SectionCard>
              ) : null}

              {doctor.expertise?.length ? (
                <SectionCard id="expertise" title="Areas of Expertise">
                  <ul className="flex flex-wrap gap-2">
                    {doctor.expertise.map((e) => (
                      <li
                        key={e}
                        className="bg-brand-tint-1 text-ink rounded-full px-3.5 py-2 text-[0.85rem] font-bold"
                      >
                        {e}
                      </li>
                    ))}
                  </ul>
                </SectionCard>
              ) : null}

              {doctor.experience?.length ? (
                <SectionCard id="experience" title="Experience">
                  <ol className="grid gap-4">
                    {doctor.experience.map((x) => (
                      <li
                        key={`${x.role}-${x.place}`}
                        className="border-brand-soft border-l-2 pl-4"
                      >
                        <p className="text-ink font-bold">{x.role}</p>
                        <p className="text-charcoal text-[0.9rem]">{x.place}</p>
                        {x.period && (
                          <p className="text-charcoal/80 text-[0.82rem]">
                            {x.period}
                          </p>
                        )}
                      </li>
                    ))}
                  </ol>
                </SectionCard>
              ) : null}

              {doctor.awards?.length ? (
                <SectionCard id="awards" title="Awards & Recognition">
                  <ul className="text-charcoal grid gap-2.5">
                    {doctor.awards.map((a) => (
                      <li key={a} className="flex gap-3">
                        <span
                          aria-hidden
                          className="bg-brand-strong mt-2 size-1.5 shrink-0 rounded-full"
                        />
                        {a}
                      </li>
                    ))}
                  </ul>
                </SectionCard>
              ) : null}

              <p className="text-charcoal px-1 text-[0.85rem]">
                The information on this page is general and is not a substitute
                for medical advice.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
