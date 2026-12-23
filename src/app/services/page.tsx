import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarCheck,
  CheckCircle2,
  Clock,
  HelpCircle,
  ShieldCheck,
} from "lucide-react";
import { INSURANCES, SERVICES, SITE_CONFIG } from "@/data/clinic";
import { assetPath, cn, toPersianDigits } from "@/lib/utils";
import { JsonLd, getFaqSchema } from "@/components/seo/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { FaqAccordion } from "@/components/services/FaqAccordion";
import { BookingCtaBanner } from "@/components/home/BookingCtaBanner";

export const metadata: Metadata = {
  title: "خدمات تخصصی چشم‌پزشکی و اپتومتری",
  description:
    "آشنایی با خدمات کلینیک بینا استودیو: معاینه جامع چشم، جراحی لیزیک و فمتولیزیک، شبکیه و گلوکوم، آب مروارید، چشم‌پزشکی کودکان، واحد اپتومتری و سوالات متداول.",
  alternates: { canonical: `${SITE_CONFIG.url}/` },
  openGraph: {
    title: `خدمات تخصصی | ${SITE_CONFIG.fullName}`,
    description:
      "بررسی کامل مراحل معاینه، مدت زمان هر خدمت، بیمه‌های طرف قرارداد و رزرو مستقیم نوبت آنلاین.",
    url: `${SITE_CONFIG.url}/services/`,
  },
};

const ICON_BADGE_TONES = [
  "bg-ice text-steel",
  "bg-sage/12 text-sage",
  "bg-navy/10 text-navy",
  "bg-sand/75 text-navy",
  "bg-ice-strong text-steel",
  "bg-travertine text-navy border border-sand",
];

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
      name: "خدمات تخصصی",
      item: `${SITE_CONFIG.url}/services/`,
    },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={getFaqSchema()} />

      <PageHeader
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "خدمات تخصصی" },
        ]}
        eyebrow="تشخیص دقیق، درمان هدفمند"
        title="خدمات تخصصی چشم‌پزشکی و اپتومتری"
        description="در کلینیک بینا استودیو، هر خدمت بر پایه تصویربرداری دیجیتال، توضیح شفاف مراحل درمان و احترام به زمان بیمار طراحی شده است."
      >
        {/* پرش سریع به هر خدمت */}
        <div className="flex flex-wrap gap-2">
          {SERVICES.map((service) => (
            <a
              key={service.id}
              href={`#${service.slug}`}
              className="rounded-full border border-sand bg-white px-4 py-2 text-xs font-semibold text-navy transition-colors hover:border-steel hover:bg-ice"
            >
              {service.shortTitle}
            </a>
          ))}
        </div>
      </PageHeader>

      {/* فهرست کامل خدمات تخصصی */}
      <section aria-label="جزئیات خدمات کلینیک" className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          {SERVICES.map((service, index) => {
            const isOptometry = service.id === "optometry-consult";

            return (
              <article
                key={service.id}
                id={service.slug}
                className={cn(
                  "scroll-mt-32 overflow-hidden rounded-[2rem] border p-6 transition-shadow hover:shadow-md hover:shadow-navy/5 sm:p-8",
                  isOptometry
                    ? "border-sand bg-travertine"
                    : "border-sand/85 bg-white"
                )}
              >
                <div
                  className={cn(
                    "grid items-center gap-7",
                    isOptometry ? "lg:grid-cols-12" : "lg:grid-cols-12"
                  )}
                >
                  <div
                    className={
                      isOptometry ? "lg:col-span-7" : "lg:col-span-8"
                    }
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={cn(
                          "inline-flex h-12 w-12 items-center justify-center rounded-2xl",
                          ICON_BADGE_TONES[index % ICON_BADGE_TONES.length]
                        )}
                      >
                        <ServiceIcon name={service.icon} className="h-6 w-6" />
                      </span>

                      <span className="inline-flex items-center gap-1.5 rounded-full bg-ice px-3.5 py-1.5 text-xs font-semibold text-steel">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        مدت تقریبی: {toPersianDigits(service.durationMinutes)} دقیقه
                      </span>
                    </div>

                    <h2 className="mt-5 text-xl font-bold text-navy sm:text-2xl">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-sm leading-8 text-muted sm:text-[15px]">
                      {service.description}
                    </p>

                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {service.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-xs leading-6 text-navy/90 sm:text-sm"
                        >
                          <CheckCircle2
                            className="mt-1 h-4 w-4 shrink-0 text-sage"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/appointment/?service=${service.id}`}
                        className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-steel"
                      >
                        <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                        رزرو نوبت {service.shortTitle}
                      </Link>
                      <Link
                        href="/contact/"
                        className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-navy"
                      >
                        درخواست مشاوره تلفنی
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  {/* ستون جانبی: تصویر برای اپتومتری، کارت خلاصه آماده برای بقیه */}
                  <div
                    className={
                      isOptometry ? "lg:col-span-5" : "lg:col-span-4"
                    }
                  >
                    {isOptometry ? (
                      <div className="overflow-hidden rounded-2xl border border-sand bg-white shadow-sm">
                        <img
                          src={assetPath("/images/eyewear-still.webp")}
                          alt="مشاوره انتخاب عدسی و فریم عینک طبی در واحد اپتومتری بینا استودیو"
                          loading="lazy"
                          decoding="async"
                          className="aspect-[3/2] w-full object-cover"
                        />
                        <p className="px-4 py-3 text-xs leading-6 text-muted">
                          تنظیم تخصصی لنز و انتخاب فریم بر اساس آناتومی صورت و
                          نمره دقیق چشم، بدون فضای فروشگاهی.
                        </p>
                      </div>
                    ) : (
                      <div className="rounded-2xl border border-ice-strong bg-ice/75 p-5">
                        <p className="text-xs font-semibold text-steel">
                          راهنمای مراجعین
                        </p>
                        <dl className="mt-3 space-y-3 text-xs leading-6 text-navy/85">
                          <div className="flex items-center justify-between border-b border-ice-strong pb-2.5">
                            <dt className="text-muted">زمان هر جلسه</dt>
                            <dd className="font-bold text-navy">
                              {toPersianDigits(service.durationMinutes)} دقیقه
                            </dd>
                          </div>
                          <div className="flex items-center justify-between border-b border-ice-strong pb-2.5">
                            <dt className="text-muted">پوشش بیمه</dt>
                            <dd className="font-semibold text-sage">
                              دارای فاکتور معتبر
                            </dd>
                          </div>
                          <div className="flex items-center justify-between">
                            <dt className="text-muted">نوع نوبت‌دهی</dt>
                            <dd className="font-semibold text-navy">
                              آنلاین با تقویم شمسی
                            </dd>
                          </div>
                        </dl>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* بخش پوشش بیمه‌ها */}
      <section className="border-y border-sand/70 bg-travertine py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-navy text-sand">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-navy">
                پذیرش بیمه‌های پایه و تکمیلی
              </h2>
              <p className="mt-1 text-xs leading-6 text-muted sm:text-sm">
                امکان پذیرش مستقیم یا ارائه معرفی‌نامه و فاکتور معتبر برای
                دریافت هزینه از بیمه‌های طرف قرارداد.
              </p>
            </div>
          </div>

          <ul className="flex flex-wrap gap-2">
            {INSURANCES.map((insurance) => (
              <li
                key={insurance}
                className="rounded-full border border-sand bg-white px-4 py-1.5 text-xs font-semibold text-navy"
              >
                {insurance}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* سوالات متداول (FAQ) */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="scroll-mt-24 bg-white py-14 lg:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-ice px-3.5 py-1.5 text-xs font-semibold text-steel">
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              پاسخ به پرسش‌های پرتکرار
            </span>
            <h2
              id="faq-heading"
              className="mt-3 text-2xl font-bold text-navy sm:text-3xl"
            >
              سوالات متداول پیش از مراجعه
            </h2>
          </div>

          <FaqAccordion />
        </div>
      </section>

      <BookingCtaBanner />
    </>
  );
}