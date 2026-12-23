"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { assetPath } from "@/lib/utils";

export function SplitEditorialSection() {
  return (
    <section
      aria-label="تجربه مراقبت اختصاصی در بینا استودیو"
      className="bg-travertine py-14 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold text-steel">
            رویکرد اختصاصی بینا استودیو
          </p>
          <h2 className="mt-2 text-2xl font-bold text-navy sm:text-3xl">
            مراقبت تخصصی چشم، هماهنگ با سبک زندگی شما
          </h2>
        </div>

        {/* سکشن دو بخشی ادیتوریال الهام‌گرفته از طرح سوم */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] as const }}
          className="grid overflow-hidden rounded-[2rem] border border-sand/80 shadow-xl shadow-navy/8 md:grid-cols-2"
        >
          {/* نیمه راست: بانوان */}
          <div className="group relative aspect-[3/4] max-h-[580px] w-full overflow-hidden">
            <img
              src={assetPath("/images/split-women.webp")}
              alt="پرتره بانوی ایرانی با عینک طبی در نور گرم"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-navy-deep/75 via-navy-deep/15 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
              <p className="text-xs font-medium text-sand">
                بررسی ضخامت و نقشه قرنیه
              </p>
              <h3 className="mt-1 text-xl font-bold sm:text-2xl">
                مشاوره لیزیک و اصلاح دید
              </h3>
              <Link
                href="/services/#refractive-surgery"
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/75 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-navy"
              >
                بررسی روش‌های اصلاح دید
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* نیمه چپ: آقایان */}
          <div className="group relative aspect-[3/4] max-h-[580px] w-full overflow-hidden border-t border-white/15 md:border-r md:border-t-0">
            <img
              src={assetPath("/images/split-men.webp")}
              alt="پرتره آقای ایرانی با عینک طبی مدرن در نور طبیعی"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-navy-deep/75 via-navy-deep/15 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
              <p className="text-xs font-medium text-sand">
                ویژه استفاده‌کنندگان از نمایشگر و لنز
              </p>
              <h3 className="mt-1 text-xl font-bold sm:text-2xl">
                اپتومتری دقیق و کنترل خستگی چشم
              </h3>
              <Link
                href="/appointment/?service=optometry-consult"
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/75 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-navy"
              >
                رزرو نوبت اپتومتری
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}