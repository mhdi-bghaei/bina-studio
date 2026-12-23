"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  MapPin,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";
import { INSURANCES, TESTIMONIALS, TRUST_BADGES } from "@/data/clinic";

const TRUST_ICONS = [CalendarCheck, ShieldCheck, MapPin, Users];

export function TrustAndReviewsBand() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section aria-label="تجربه مراجعان و بیمه‌های طرف قرارداد">
      {/* نوار سرمه‌ای نظرات و ۴ بج اعتماد (الهام از طرح دوم) */}
      <div className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* اسلایدر نظرات */}
            <div className="lg:col-span-5">
              <div className="flex items-center justify-between gap-4">
                <div
                  className="flex items-center gap-1 text-[#e5be78]"
                  aria-label="امتیاز ۵ از ۵"
                >
                  {Array.from({ length: current.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                {/* دکمه‌های دایره‌ای قبلی/بعدی الهام‌گرفته از طرح اول */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="نظر قبلی"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/15"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="نظر بعدی"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/15"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="mt-5 min-h-[132px]">
                <AnimatePresence mode="wait">
                  <motion.blockquote
                    key={current.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28 }}
                  >
                    <p className="text-base leading-8 text-ice">
                      «{current.quote}»
                    </p>
                    <footer className="mt-4 text-xs text-sand">
                      <span className="font-semibold text-white">
                        {current.patientName}
                      </span>
                      <span className="mx-2 opacity-50">|</span>
                      <span>{current.service}</span>
                    </footer>
                  </motion.blockquote>
                </AnimatePresence>
              </div>
            </div>

            {/* ۴ بج اعتماد */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-7">
              {TRUST_BADGES.map((badge, index) => {
                const Icon = TRUST_ICONS[index] ?? ShieldCheck;
                return (
                  <div
                    key={badge.title}
                    className="flex flex-col items-center rounded-2xl border border-white/12 bg-white/5 px-3 py-5 text-center"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-steel/40 text-sand">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3 text-sm font-semibold text-white">
                      {badge.title}
                    </h3>
                    <p className="mt-1 text-[11px] leading-5 text-ice-strong/75">
                      {badge.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* نوار بیمه‌های طرف قرارداد ایرانی */}
      <div className="border-b border-sand/70 bg-travertine">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:px-6 lg:flex-row lg:px-8">
          <p className="shrink-0 text-sm font-semibold text-navy">
            طرف قرارداد بیمه‌های پایه و تکمیلی:
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-2.5 lg:justify-end">
            {INSURANCES.map((insurance) => (
              <li
                key={insurance}
                className="rounded-full border border-sand bg-white px-4 py-1.5 text-xs font-medium text-navy/85"
              >
                {insurance}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}