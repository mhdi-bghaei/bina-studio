import Link from "next/link";
import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { NAV_LINKS, SERVICES, SITE_CONFIG } from "@/data/clinic";
import { BrandMark } from "@/components/ui/BrandMark";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-ice">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* معرفی برند */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <BrandMark inverted />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-7 text-ice-strong/75">
              {SITE_CONFIG.description}
            </p>
            {SITE_CONFIG.isDemo && (
              <p className="mt-4 inline-block rounded-full border border-sand/30 bg-white/5 px-3 py-1.5 text-[11px] text-sand">
                نسخه نمایشی (دمو) جهت ارائه نمونه‌کار — اطلاعات و کدها فرضی هستند
              </p>
            )}
          </div>

          {/* دسترسی سریع */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-white">دسترسی سریع</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ice-strong/75">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/appointment/"
                  className="font-medium text-sand transition-colors hover:text-white"
                >
                  نوبت‌دهی آنلاین
                </Link>
              </li>
            </ul>
          </div>

          {/* خدمات تخصصی */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-white">خدمات تخصصی</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ice-strong/75">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/#${service.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* تماس و مسیریابی */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-white">تماس و نشانی</h2>
            <ul className="mt-4 space-y-3 text-sm text-ice-strong/80">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-1 h-4 w-4 shrink-0 text-sand"
                  aria-hidden="true"
                />
                <span className="leading-6">{SITE_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-sand"
                  aria-hidden="true"
                />
                <a
                  href={SITE_CONFIG.phoneHref}
                  dir="ltr"
                  className="transition-colors hover:text-white"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-1 h-4 w-4 shrink-0 text-sand"
                  aria-hidden="true"
                />
                <div className="space-y-1 text-xs leading-6 text-ice-strong/75">
                  {SITE_CONFIG.workingHours.map((slot) => (
                    <p key={slot.days}>
                      {slot.days}: <span className="text-white">{slot.hours}</span>
                    </p>
                  ))}
                </div>
              </li>
            </ul>

            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={SITE_CONFIG.mapLinks.neshan}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/15"
              >
                <Navigation className="h-3.5 w-3.5 text-sand" aria-hidden="true" />
                مسیریابی نشان
              </a>
              <a
                href={SITE_CONFIG.mapLinks.balad}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/15"
              >
                <Navigation className="h-3.5 w-3.5 text-sand" aria-hidden="true" />
                مسیریابی بلد
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-ice-strong/60 sm:flex-row">
          <p>© ۱۴۰۵ {SITE_CONFIG.fullName}. تمامی حقوق محفوظ است.</p>
          <p>طراحی و توسعه رابط کاربری با تمرکز بر سرعت، سئو و تجربه بیمار</p>
        </div>
      </div>
    </footer>
  );
}