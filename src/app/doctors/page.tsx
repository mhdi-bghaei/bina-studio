import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  CalendarCheck,
  CheckCircle2,
  Cpu,
  GraduationCap,
  IdCard,
  Sparkles,
} from "lucide-react";
import { DIAGNOSTIC_DEVICES, DOCTORS, SITE_CONFIG } from "@/data/clinic";
import { assetPath, toPersianDigits } from "@/lib/utils";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { BookingCtaBanner } from "@/components/home/BookingCtaBanner";

export const metadata: Metadata = {
  title: "پزشکان، تیم تخصصی و تجهیزات تشخیصی",
  description:
    "معرفی فوق‌تخصص‌های چشم‌پزشکی، اپتومتریست و تجهیزات مدرن تصویربرداری دیجیتال (اسلیت‌لمپ، OCT و توپوگرافی قرنیه) در کلینیک بینا استودیو.",
  alternates: { canonical: `${SITE_CONFIG.url}/` },
  openGraph: {
    title: `پزشکان و تجهیزات | ${SITE_CONFIG.fullName}`,
    description:
      "تیم پزشکی باتجربه همراه با دستگاه‌های دقیق تشخیصی و فضای آرام و مدرن در بینا استودیو.",
    url: `${SITE_CONFIG.url}/doctors/`,
  },
};

function getPersianInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  // حذف عنوان‌هایی مانند دکتر یا مهندس
  const cleanParts =
    parts.length > 2 && (parts[0] === "دکتر" || parts[0] === "مهندس")
      ? parts.slice(1)
      : parts;
  return cleanParts
    .slice(0, 2)
    .map((word) => word[0] ?? "")
    .join(" ");
}

const physiciansSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "صفحه اصلی",
          item: `${SITE_CONFIG.url}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "پزشکان و تجهیزات",
          item: `${SITE_CONFIG.url}/doctors/`,
        },
      ],
    },
    ...DOCTORS.map((doctor) => ({
      "@type": "Physician",
      name: doctor.name,
      jobTitle: doctor.role,
      description: doctor.bio,
      medicalSpecialty: "Ophthalmology",
      worksFor: {
        "@type": "MedicalClinic",
        name: SITE_CONFIG.fullName,
        url: SITE_CONFIG.url,
      },
      ...(doctor.image ? { image: `${SITE_CONFIG.url}${doctor.image}` } : {}),
    })),
  ],
};

export default function DoctorsPage() {
  const [leadDoctor, ...otherDoctors] = DOCTORS;

  return (
    <>
      <JsonLd data={physiciansSchema} />

      <PageHeader
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "پزشکان و تجهیزات" },
        ]}
        eyebrow="اعتماد پزشکی و دقت تصویربرداری"
        title="تیم پزشکی و تجهیزات تخصصی کلینیک"
        description="همکاری فوق‌تخصص‌های چشم‌پزشکی و اپتومتریست مجرب در کنار دستگاه‌های دقیق تصویربرداری دیجیتال، پایه تشخیص مطمئن در بینا استودیو است."
      />

      {/* معرفی پزشک ارشد */}
      <section aria-label="معرفی پزشک ارشد" className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <article className="overflow-hidden rounded-[2rem] border border-sand bg-travertine p-5 sm:p-8 lg:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <div className="relative mx-auto max-w-md overflow-hidden rounded-[1.75rem] border border-sand/80 bg-white shadow-md shadow-navy/6">
                  {leadDoctor.image && (
                    <img
                      src={assetPath(leadDoctor.image)}
                      alt={`${leadDoctor.name} - ${leadDoctor.role}`}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      className="aspect-[3/4] w-full object-cover object-top"
                    />
                  )}
                  <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-white/95 px-3.5 py-2 text-xs font-semibold text-navy shadow-sm backdrop-blur-sm">
                    <Award className="h-4 w-4 text-steel" aria-hidden="true" />
                    +{toPersianDigits(leadDoctor.experienceYears)} سال سابقه
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-navy px-3.5 py-1 text-xs font-semibold text-sand">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  سرپرست علمی کلینیک
                </span>
                <h2 className="mt-4 text-2xl font-bold text-navy sm:text-3xl">
                  {leadDoctor.name}
                </h2>
                <p className="mt-1.5 text-sm font-semibold text-sage">
                  {leadDoctor.role}
                </p>

                <p className="mt-4 text-sm leading-8 text-muted sm:text-[15px]">
                  {leadDoctor.bio}
                </p>

                <dl className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-sand/80 bg-white px-4 py-3">
                    <dt className="flex items-center gap-1.5 text-xs text-muted">
                      <GraduationCap className="h-3.5 w-3.5 text-steel" aria-hidden="true" />
                      تحصیلات و فلوشیپ
                    </dt>
                    <dd className="mt-1 text-xs font-semibold leading-6 text-navy sm:text-sm">
                      {leadDoctor.education}
                    </dd>
                  </div>
                  <div className="rounded-2xl border border-sand/80 bg-white px-4 py-3">
                    <dt className="flex items-center gap-1.5 text-xs text-muted">
                      <IdCard className="h-3.5 w-3.5 text-steel" aria-hidden="true" />
                      کد نظام پزشکی
                    </dt>
                    <dd className="mt-1 text-xs font-semibold leading-6 text-navy sm:text-sm">
                      {leadDoctor.medicalCode}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6">
                  <p className="text-xs font-semibold text-navy/80">
                    روزهای حضور در کلینیک:
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {leadDoctor.availableDays.map((day) => (
                      <span
                        key={day}
                        className="rounded-full border border-sand bg-white px-3.5 py-1 text-xs font-medium text-navy"
                      >
                        {day}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7">
                  <Link
                    href={`/appointment/?doctor=${leadDoctor.id}`}
                    className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-steel"
                  >
                    <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                    دریافت نوبت با {leadDoctor.name}
                  </Link>
                </div>
              </div>
            </div>
          </article>

          {/* سایر اعضای تیم تخصصی */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {otherDoctors.map((doctor) => (
              <article
                key={doctor.id}
                className="flex flex-col justify-between rounded-[2rem] border border-sand/90 bg-white p-6 transition-shadow hover:shadow-md hover:shadow-navy/5 sm:p-7"
              >
                <div>
                  <div className="flex items-start gap-4">
                    <div
                      aria-hidden="true"
                      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-navy text-lg font-bold tracking-tight text-sand"
                    >
                      {getPersianInitials(doctor.name)}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-navy sm:text-xl">
                        {doctor.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-semibold text-sage sm:text-sm">
                        {doctor.role}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        +{toPersianDigits(doctor.experienceYears)} سال سابقه تخصصی
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-7 text-muted">
                    {doctor.bio}
                  </p>

                  <dl className="mt-5 space-y-2 border-t border-sand/70 pt-4 text-xs text-navy/85">
                    <div className="flex items-start justify-between gap-3">
                      <dt className="text-muted">تحصیلات</dt>
                      <dd className="text-left font-medium">{doctor.education}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-muted">کد نظام پزشکی</dt>
                      <dd className="font-medium">{doctor.medicalCode}</dd>
                    </div>
                  </dl>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {doctor.availableDays.map((day) => (
                      <span
                        key={day}
                        className="rounded-full bg-ice px-3 py-1 text-[11px] font-medium text-navy"
                      >
                        {day}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-sand/70 pt-5">
                  <Link
                    href={`/appointment/?doctor=${doctor.id}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-steel px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-steel-hover sm:w-auto"
                  >
                    <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                    رزرو نوبت با {doctor.name}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* فضای کلینیک و تجهیزات تشخیصی */}
      <section
        id="equipment"
        aria-labelledby="equipment-heading"
        className="scroll-mt-24 border-y border-sand/70 bg-ice/60 py-14 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-steel">
                <Cpu className="h-4 w-4" aria-hidden="true" />
                فناوری و محیط کلینیک
              </span>
              <h2
                id="equipment-heading"
                className="mt-2 text-2xl font-bold text-navy sm:text-3xl"
              >
                تجهیزات تصویربرداری دیجیتال در فضایی آرام
              </h2>
            </div>
            <p className="text-sm leading-7 text-muted lg:col-span-5">
              طراحی معماری آرامش‌بخش با نور طبیعی و متریال گرم در کنار دقت
              دستگاه‌های تشخیصی روز، اضطراب معاینه را به حداقل می‌رساند.
            </p>
          </div>

          <div className="mt-8 overflow-hidden rounded-[2rem] border border-sand bg-white shadow-sm">
            <img
              src={assetPath("/images/clinic-interior.webp")}
              alt="سالن انتظار مدرن و اتاق معاینه شیشه‌ای کلینیک چشم‌پزشکی بینا استودیو"
              loading="lazy"
              decoding="async"
              className="aspect-[16/9] max-h-[500px] w-full object-cover"
            />
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {DIAGNOSTIC_DEVICES.map((device, idx) => (
              <article
                key={device.id}
                className="flex flex-col justify-between rounded-3xl border border-sand/90 bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-xs font-bold text-sand">
                      {toPersianDigits(`0${idx + 1}`)}
                    </span>
                    <span
                      dir="ltr"
                      className="rounded-full bg-ice px-3 py-1 text-[11px] font-semibold text-steel"
                    >
                      {device.englishName}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-navy">
                    {device.name}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-muted">
                    {device.purpose}
                  </p>
                </div>

                <div className="mt-5 flex items-start gap-2 rounded-2xl bg-travertine px-3.5 py-3 text-xs leading-6 text-navy/85">
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-sage"
                    aria-hidden="true"
                  />
                  <span>{device.benefit}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <BookingCtaBanner />
    </>
  );
}