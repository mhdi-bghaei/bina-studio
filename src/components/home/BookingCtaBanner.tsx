import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/clinic";

export function BookingCtaBanner() {
  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 rounded-[2rem] border border-ice-strong bg-ice px-6 py-10 text-center sm:px-10 lg:flex-row lg:py-12 lg:text-right">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold text-navy sm:text-3xl">
              آماده رزرو معاینه در کمتر از یک دقیقه هستید؟
            </h2>
            <p className="mt-2.5 text-sm leading-7 text-muted sm:text-base">
              خدمت و پزشک مورد نظرتان را انتخاب کنید، روز و ساعت مناسب را در
              تقویم شمسی ببینید و بلافاصله کد رهگیری نوبت خود را دریافت کنید.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/appointment/"
              className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-steel"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              شروع نوبت‌دهی آنلاین
            </Link>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-navy/25 bg-white px-6 py-3.5 text-sm font-semibold text-navy transition-colors hover:border-navy"
              dir="ltr"
            >
              <span>{SITE_CONFIG.phoneDisplay}</span>
              <Phone className="h-4 w-4 text-steel" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}