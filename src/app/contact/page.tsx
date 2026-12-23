import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck, Clock, Mail, Phone, PhoneCall } from "lucide-react";
import { SITE_CONFIG } from "@/data/clinic";
import { normalizeDigitsClean } from "@/lib/booking";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { MapLocationCard } from "@/components/contact/MapLocationCard";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "تماس با کلینیک و مسیریابی",
  description:
    "اطلاعات تماس، ساعات کاری، نشانی و مسیریابی با نشان و بلد برای کلینیک تخصصی چشم‌پزشکی بینا استودیو.",
  alternates: { canonical: `${SITE_CONFIG.url}/` },
  openGraph: {
    title: `تماس و دسترسی | ${SITE_CONFIG.fullName}`,
    description:
      "راه‌های ارتباطی سریع، ساعات پذیرش، مسیریاب‌های نشان و بلد و فرم ارسال پیام به پذیرش بینا استودیو.",
    url: `${SITE_CONFIG.url}/contact/`,
  },
};

const breadcrumbSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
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
      name: "تماس و دسترسی",
      item: `${SITE_CONFIG.url}/contact/`,
    },
  ],
};

export default function ContactPage() {
  const emergencyHref = `tel:${normalizeDigitsClean(SITE_CONFIG.emergencyDisplay)}`;

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <PageHeader
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "تماس و دسترسی" },
        ]}
        eyebrow="همراهی و پاسخگویی سریع"
        title="تماس و دسترسی به بینا استودیو"
        description="برای دریافت راهنمایی پیش از مراجعه، هماهنگی بیمه‌ها یا مسیریابی سریع به کلینیک می‌توانید از راه‌های زیر با ما در ارتباط باشید."
      />

      {/* کارت‌های سریع اطلاعات تماس */}
      <section aria-label="اطلاعات تماس" className="bg-white py-10 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={SITE_CONFIG.phoneHref}
              className="group rounded-3xl border border-sand/90 bg-travertine p-5 transition-all hover:border-steel/50 hover:bg-ice/60"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-navy text-sand transition-transform group-hover:scale-105">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-sm font-bold text-navy">پذیرش و نوبت‌دهی</h2>
              <p
                dir="ltr"
                className="mt-1.5 text-right text-sm font-semibold text-steel"
              >
                {SITE_CONFIG.phoneDisplay}
              </p>
            </a>

            <a
              href={emergencyHref}
              className="group rounded-3xl border border-sand/90 bg-travertine p-5 transition-all hover:border-steel/50 hover:bg-ice/60"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sage text-white transition-transform group-hover:scale-105">
                <PhoneCall className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-sm font-bold text-navy">خط مشاوره سریع</h2>
              <p
                dir="ltr"
                className="mt-1.5 text-right text-sm font-semibold text-sage"
              >
                {SITE_CONFIG.emergencyDisplay}
              </p>
            </a>

            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="group rounded-3xl border border-sand/90 bg-travertine p-5 transition-all hover:border-steel/50 hover:bg-ice/60"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ice-strong text-navy transition-transform group-hover:scale-105">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-sm font-bold text-navy">پست الکترونیک</h2>
              <p
                dir="ltr"
                className="mt-1.5 truncate text-right text-xs font-semibold text-steel sm:text-sm"
              >
                {SITE_CONFIG.email}
              </p>
            </a>

            <div className="rounded-3xl border border-sand/90 bg-travertine p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sand/80 text-navy">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-sm font-bold text-navy">ساعات پذیرش</h2>
              <div className="mt-2 space-y-1 text-xs leading-5 text-muted">
                {SITE_CONFIG.workingHours.map((slot) => (
                  <p key={slot.days} className="flex items-center justify-between gap-2">
                    <span>{slot.days}:</span>
                    <span className="font-semibold text-navy">{slot.hours}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* فرم تماس + کارت موقعیت مکانی */}
          <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
            <div className="lg:col-span-5">
              <MapLocationCard />
            </div>
          </div>

          {/* یادآوری رزرو مستقیم */}
          <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-[2rem] border border-ice-strong bg-ice px-6 py-8 text-center sm:flex-row sm:px-8 sm:text-right">
            <div>
              <h2 className="text-lg font-bold text-navy sm:text-xl">
                به جای تماس منتظر دریافت نوبت نباشید
              </h2>
              <p className="mt-1 text-xs leading-6 text-muted sm:text-sm">
                همین الان ساعت‌های خالی پزشکان را در تقویم شمسی ببینید و کد
                رهگیری بگیرید.
              </p>
            </div>
            <Link
              href="/appointment/"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-navy px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-steel"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              نوبت‌دهی آنلاین
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}