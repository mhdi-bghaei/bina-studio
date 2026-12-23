"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, Menu, Phone, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/clinic";
import { cn } from "@/lib/utils";
import { BrandMark } from "@/components/ui/BrandMark";

function normalizePath(path: string): string {
  if (!path || path === "/") return "/";
  return path.replace(/\/+$/, "");
}

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const currentPath = normalizePath(pathname ?? "/");

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* نوار اطلاع‌رسانی الهام‌گرفته از طرح اول */}
      <div className="bg-navy text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-4 py-2 text-center text-xs font-medium sm:px-6">
          <span className="truncate">{SITE_CONFIG.announcement}</span>
          {SITE_CONFIG.isDemo && (
            <span className="hidden shrink-0 rounded-full border border-white/25 bg-white/10 px-2.5 py-0.5 text-[10px] font-medium text-sand sm:inline-block">
              نسخه نمایشی
            </span>
          )}
        </div>
      </div>

      {/* منوی اصلی شیشه‌ای */}
      <div className="border-b border-sand/70 bg-white/92 backdrop-blur-md">
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="shrink-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4"
            aria-label={`${SITE_CONFIG.fullName} - بازگشت به صفحه اصلی`}
          >
            <BrandMark />
          </Link>

          <nav
            aria-label="منوی اصلی"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = currentPath === normalizePath(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-ice text-navy font-semibold"
                      : "text-ink/80 hover:bg-ice/70 hover:text-navy"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={SITE_CONFIG.phoneHref}
              className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-navy transition-colors hover:bg-ice xl:inline-flex"
              dir="ltr"
            >
              <span>{SITE_CONFIG.phoneDisplay}</span>
              <Phone className="h-4 w-4 text-steel" aria-hidden="true" />
            </a>

            <Link
              href="/appointment/"
              className="inline-flex items-center gap-2 rounded-full bg-steel px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-steel-hover sm:px-5 sm:text-sm"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>نوبت‌دهی آنلاین</span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sand text-navy transition-colors hover:bg-ice lg:hidden"
              aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* منوی کشویی موبایل */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="منوی موبایل"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] as const }}
            className="border-b border-sand bg-white shadow-lg lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              {NAV_LINKS.map((link) => {
                const isActive = currentPath === normalizePath(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "rounded-2xl px-4 py-3 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-ice text-navy font-semibold"
                        : "text-ink hover:bg-travertine"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="mt-3 flex flex-col gap-2 border-t border-sand/80 pt-3">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-center justify-between rounded-2xl bg-travertine px-4 py-3 text-sm font-medium text-navy"
                >
                  <span className="inline-flex items-center gap-2">
                    <Phone className="h-4 w-4 text-steel" aria-hidden="true" />
                    تماس مستقیم
                  </span>
                  <span dir="ltr">{SITE_CONFIG.phoneDisplay}</span>
                </a>
                {SITE_CONFIG.isDemo && (
                  <p className="px-2 text-center text-[11px] text-muted">
                    این وب‌سایت نسخه نمایشی (دمو) است و اطلاعات تماس فرضی هستند.
                  </p>
                )}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}