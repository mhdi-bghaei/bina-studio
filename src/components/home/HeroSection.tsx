"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarCheck, Eye, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/data/clinic";
import { assetPath } from "@/lib/utils";

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-ice">
      {/* پس‌زمینه تصویر دسکتاپ: سوژه سمت چپ، فضای خالی سمت راست */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <img
          src={assetPath("/images/hero-exam.webp")}
          alt="معاینه تخصصی چشم با دستگاه اسلیت‌لمپ دیجیتال در کلینیک بینا استودیو"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-left"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-l from-ice via-ice/90 via-45% to-transparent"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 lg:flex lg:min-h-[580px] lg:items-center lg:px-8 lg:py-16 xl:min-h-[620px]">
        {/* متن و دکمه‌های اصلی در سمت راست (RTL) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: HERO_EASE }}
          className="max-w-xl"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-steel/20 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-steel backdrop-blur-sm">
            <span
              className="h-2 w-2 rounded-full bg-sage"
              aria-hidden="true"
            />
            {SITE_CONFIG.tagline}
          </p>

          <h1 className="mt-5 text-4xl font-bold leading-[1.22] tracking-tight text-navy sm:text-5xl lg:text-[3.5rem]">
            بینایی شفاف،
            <br />
            <span className="text-steel">با نگاه تخصصی.</span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-8 text-muted sm:text-[17px]">
            از معاینه جامع چشم و اسکن دیجیتال شبکیه تا مشاوره ایمن جراحی‌های
            لیزیک و فمتولیزیک؛ در فضایی آرام، دقیق و با نوبت‌دهی آنلاین بدون
            معطلی.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/appointment/"
              className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-navy/15 transition-all hover:bg-steel"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              رزرو نوبت آنلاین
            </Link>

            <Link
              href="/services/"
              className="inline-flex items-center gap-2 rounded-full border border-navy/25 bg-white/80 px-6 py-3.5 text-sm font-semibold text-navy backdrop-blur-sm transition-colors hover:border-navy hover:bg-white"
            >
              <Eye className="h-4 w-4 text-steel" aria-hidden="true" />
              مشاهده خدمات تخصصی
            </Link>
          </div>
        </motion.div>

        {/* تصویر تمیز مخصوص موبایل و تبلت */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: HERO_EASE }}
          className="relative mt-8 overflow-hidden rounded-3xl border border-sand/60 bg-white shadow-lg shadow-navy/5 lg:hidden"
        >
          <img
            src={assetPath("/images/hero-exam.webp")}
            alt="معاینه تخصصی چشم با دستگاه اسلیت‌لمپ دیجیتال در کلینیک بینا استودیو"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="aspect-[16/10] w-full object-cover object-[22%_center]"
          />
          <div className="bg-navy px-5 py-4 text-white">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <ShieldCheck className="h-4 w-4 text-sand" aria-hidden="true" />
              سلامت چشم شما، اولویت ماست
            </div>
            <p className="mt-1 text-xs leading-6 text-ice-strong/80">
              معاینه دقیق با تجهیزات دیجیتال • تیم فوق‌تخصصی • نوبت‌دهی منظم
            </p>
          </div>
        </motion.div>

        {/* کارت سرمه‌ای شناور دسکتاپ (الهام از طرح دوم) */}
        <motion.aside
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: HERO_EASE }}
          className="absolute bottom-8 left-8 hidden w-64 rounded-2xl border border-white/10 bg-navy/95 p-5 text-white shadow-xl shadow-navy/20 backdrop-blur-md lg:block"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-sand">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-3 text-sm font-semibold leading-6">
            سلامت چشم شما، اولویت ماست
          </h2>
          <p className="mt-1.5 text-xs leading-6 text-ice-strong/80">
            معاینه دقیق با تجهیزات دیجیتال، تیم فوق‌تخصصی و نوبت‌دهی آنلاین
            بدون انتظار.
          </p>
        </motion.aside>
      </div>
    </section>
  );
}