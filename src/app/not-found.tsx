import Link from "next/link";
import { CalendarCheck, EyeOff, Home } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[68vh] items-center justify-center bg-gradient-to-b from-ice via-white to-travertine px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-xl rounded-[2rem] border border-sand bg-white p-8 text-center shadow-lg shadow-navy/5 sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-ice text-steel">
          <EyeOff className="h-8 w-8" aria-hidden="true" />
        </div>

        <p
          dir="ltr"
          className="mt-5 text-sm font-bold tracking-[0.25em] text-steel"
        >
          404
        </p>

        <h1 className="mt-2 text-2xl font-bold text-navy sm:text-3xl">
          این صفحه خارج از دید است!
        </h1>

        <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
          نشانی واردشده ممکن است جابه‌جا شده یا حذف شده باشد. می‌توانید به صفحه
          اصلی برگردید یا مستقیم نوبت معاینه خود را رزرو کنید.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-steel"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            بازگشت به صفحه اصلی
          </Link>
          <Link
            href="/appointment/"
            className="inline-flex items-center gap-2 rounded-full border border-navy/20 bg-ice px-6 py-3 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-ice-strong"
          >
            <CalendarCheck className="h-4 w-4 text-steel" aria-hidden="true" />
            نوبت‌دهی آنلاین
          </Link>
        </div>
      </div>
    </section>
  );
}