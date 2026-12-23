import type { Metadata } from "next";
import { Suspense } from "react";
import { CalendarCheck } from "lucide-react";
import { BookingWizard } from "@/components/booking/BookingWizard";
import { SITE_CONFIG } from "@/data/clinic";

export const metadata: Metadata = {
  title: "نوبت‌دهی آنلاین با تقویم شمسی",
  description:
    "رزرو آنلاین نوبت معاینه چشم، مشاوره لیزیک و اپتومتری در کلینیک تخصصی بینا استودیو با تقویم شمسی و صدور فوری کد رهگیری.",
  alternates: { canonical: `${SITE_CONFIG.url}/` },
  openGraph: {
    title: `نوبت‌دهی آنلاین | ${SITE_CONFIG.fullName}`,
    description:
      "انتخاب سریع خدمت و پزشک، مشاهده ساعت‌های خالی در تقویم شمسی و دریافت آنی کد رهگیری.",
    url: `${SITE_CONFIG.url}/appointment/`,
  },
};

export default function AppointmentPage() {
  return (
    <section className="bg-gradient-to-b from-ice via-white to-white py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-8 max-w-2xl lg:mb-10">
          <p className="inline-flex items-center gap-2 rounded-full border border-steel/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-steel">
            <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
            رزرو سریع و منظم بدون انتظار
          </p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            نوبت‌دهی آنلاین {SITE_CONFIG.brandName}
          </h1>
          <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
            در کمتر از یک دقیقه خدمت و پزشک دلخواهتان را انتخاب کنید، از تقویم
            شمسی روز و ساعت خالی بردارید و کد رهگیری دریافت کنید.
          </p>
        </header>

        <Suspense
          fallback={
            <div className="h-96 animate-pulse rounded-3xl border border-sand bg-ice/60" />
          }
        >
          <BookingWizard />
        </Suspense>
      </div>
    </section>
  );
}