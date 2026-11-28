import { Building2, MapPin, Navigation, Phone } from "lucide-react";
import Image from "next/image";

import { EnquiryForm } from "~/app/_components/contact/enquiry-form";
import { Reveal } from "~/app/_components/ui/reveal";
import { ADDRESS_LINE, BRAND } from "~/config/brand";

export function FindUs({
  showForm = true,
  formExtras,
}: {
  showForm?: boolean;
  formExtras?: React.ReactNode;
} = {}) {
  const mapSrc =
    BRAND.mapsEmbedSrc ||
    `https://www.google.com/maps?q=${encodeURIComponent(BRAND.mapsQuery)}&output=embed`;

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(BRAND.mapsQuery)}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden bg-white py-16 sm:py-20"
    >
      {/* Decorative elements – theme 1 inspired */}
      <svg aria-hidden viewBox="0 0 300 300" className="pointer-events-none absolute -top-20 -left-20 -z-10 w-[220px] opacity-[0.42] lg:w-[320px]">
        <circle cx="0" cy="0" r="200" fill="#F9D5E3" />
        <circle cx="0" cy="0" r="220" fill="none" stroke="#F9B8D1" strokeWidth="1.5" />
      </svg>
      <svg aria-hidden viewBox="0 0 30 30" className="pointer-events-none absolute top-16 left-[160px] -z-10 hidden size-6 opacity-50 md:block lg:left-[220px]">
        <circle cx="15" cy="15" r="10" fill="none" stroke="#F9B8D1" strokeWidth="1.5" />
      </svg>
      <svg aria-hidden viewBox="0 0 24 32" fill="none" className="pointer-events-none absolute top-8 right-[6%] -z-10 hidden w-5 opacity-50 lg:block">
        <path d="M12 2c2 6 2 14 0 20" stroke="#F9B8D1" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M6 10c3 2 7 2 10 0" stroke="#F9B8D1" strokeWidth="1" strokeLinecap="round" />
        <path d="M7 16c3 2 6 2 8 0" stroke="#F9B8D1" strokeWidth="1" strokeLinecap="round" />
      </svg>
      <svg aria-hidden viewBox="0 0 300 300" className="pointer-events-none absolute -right-20 -bottom-20 -z-10 w-[220px] opacity-[0.42] lg:w-[320px]">
        <circle cx="300" cy="300" r="200" fill="#F9D5E3" />
        <circle cx="300" cy="300" r="220" fill="none" stroke="#F9B8D1" strokeWidth="1.5" />
      </svg>
      <svg aria-hidden viewBox="0 0 30 30" className="pointer-events-none absolute right-[180px] bottom-24 -z-10 hidden size-5 opacity-45 md:block">
        <circle cx="15" cy="15" r="10" fill="none" stroke="#F9B8D1" strokeWidth="1.5" />
      </svg>
      <svg aria-hidden viewBox="0 0 1200 50" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[40px] w-full opacity-40 lg:opacity-50">
        <path d="M0 30c300-20 450 15 580 5" fill="none" stroke="#F9B8D1" strokeWidth="1.2" />
        <path d="M600 20c-2-5-8-6-11-4s-4 7-1 11l12 14 12-14c3-4 2-8-1-11s-9-1-11 4Z" fill="none" stroke="#F45B91" strokeWidth="1.2" opacity="0.7" />
        <path d="M622 30c130-10 280 20 578 0" fill="none" stroke="#F9B8D1" strokeWidth="1.2" />
      </svg>

      <div className="site-container relative z-10">
        {/* Header */}
        <Reveal className="text-center">
          <p className="text-brand-deep flex items-center justify-center gap-3 text-[0.82rem] font-bold tracking-[0.18em] uppercase">
            <span className="bg-brand-deep inline-block h-px w-8" />
            Visit our hospital
            <span className="bg-brand-deep inline-block h-px w-8" />
          </p>
          <h2
            id="contact-title"
            className="font-display text-ink mt-3 text-[clamp(1.6rem,3.6vw,2.6rem)] leading-tight font-extrabold"
          >
            Find Birth Roots in Mancherial
          </h2>
          <p className="text-charcoal mx-auto mt-3 max-w-lg text-[1.05rem]">
            Consult, get guidance and care from our expert team at Birth Roots.
          </p>
        </Reveal>

        {/* Main card */}
        <Reveal
          delay={90}
          className="mt-10 grid overflow-hidden rounded-[28px] border border-[#F2EFF1] bg-white shadow-[0_16px_60px_-20px_rgba(214,51,108,0.12)] sm:mt-12 lg:grid-cols-[1fr_380px]"
        >
          {/* Left: hospital info */}
          <div className="p-5 sm:p-7">
            <div className="flex flex-col gap-5 md:flex-row md:items-start">
              {/* Hospital photo */}
              <div className="relative aspect-[3/4] w-full shrink-0 overflow-hidden rounded-[20px] md:w-[260px] lg:w-[280px]">
                <Image
                  src="/hospital/Biarthroothospital.webp"
                  alt="Birth Roots Hospital building, Mancherial"
                  fill
                  sizes="(max-width: 768px) 92vw, 280px"
                  className="object-cover object-top"
                />
              </div>

              {/* Info + map */}
              <div className="flex min-w-0 flex-1 flex-col">
                {/* Hospital name */}
                <div className="flex items-start gap-2.5">
                  <span className="bg-brand-tint-1 mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl">
                    <Building2 className="text-brand-deep size-[18px]" aria-hidden />
                  </span>
                  <div>
                    <p className="text-ink text-[1.05rem] font-extrabold leading-snug">
                      Dr. Shruthi Goli Birthroots Hospital
                    </p>
                    <p className="text-charcoal text-[0.88rem]">
                      Centre of Excellence
                    </p>
                  </div>
                </div>

                <hr className="border-line my-4" />

                {/* Address */}
                <div className="flex gap-2.5">
                  <MapPin className="text-brand-deep mt-0.5 size-[18px] shrink-0" aria-hidden />
                  <address className="text-charcoal text-[0.92rem] not-italic leading-relaxed">
                    {ADDRESS_LINE}
                  </address>
                </div>

                {/* Phone */}
                <div className="mt-3 flex items-center gap-2.5">
                  <Phone className="text-brand-deep size-[18px] shrink-0" aria-hidden />
                  <a
                    href={`tel:${BRAND.helpline.tel}`}
                    className="text-ink hover:text-brand-deep text-[1.05rem] font-bold"
                  >
                    {BRAND.helpline.label}
                  </a>
                </div>

                {/* Map preview */}
                <div className="relative mt-4 overflow-hidden rounded-[16px] border border-[#F2EFF1]">
                  <iframe
                    src={mapSrc}
                    title="Map showing Birth Roots Hospital, Mancherial"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="aspect-[16/9] w-full"
                  />
                  {/* Floating label */}
                  <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-1.5 rounded-lg bg-white/95 px-3 py-1.5 shadow-sm">
                    <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden>
                      <path
                        d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
                        fill="#F45B91"
                      />
                      <circle cx="12" cy="9" r="2.5" fill="white" />
                    </svg>
                    <span className="text-ink text-[0.78rem] font-bold">
                      Birth Roots Mancherial
                    </span>
                  </div>
                </div>

                {/* Direction buttons */}
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener"
                    className="border-brand-soft text-brand-deep hover:bg-brand-tint-1 inline-flex items-center gap-2 rounded-full border bg-white px-5 py-2.5 text-[0.88rem] font-bold transition-colors"
                  >
                    <Navigation className="size-4" aria-hidden />
                    Get Directions
                  </a>
                  <a
                    href={BRAND.mapsUrl}
                    target="_blank"
                    rel="noopener"
                    className="border-line text-ink hover:border-brand-soft hover:bg-brand-tint-1 inline-flex items-center gap-2 rounded-full border bg-white px-5 py-2.5 text-[0.88rem] font-bold transition-colors"
                  >
                    <Building2 className="size-4" aria-hidden />
                    Open in Maps
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: enquiry form */}
          {showForm && (
            <div className="border-line border-t bg-white p-5 sm:p-7 lg:border-t-0 lg:border-l">
              <EnquiryForm extras={formExtras} />
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
