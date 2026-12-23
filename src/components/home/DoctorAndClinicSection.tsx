"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Award, CalendarCheck, Cpu } from "lucide-react";
import { DIAGNOSTIC_DEVICES, DOCTORS } from "@/data/clinic";
import { assetPath, toPersianDigits } from "@/lib/utils";

export function DoctorAndClinicSection() {
  const leadDoctor = DOCTORS[0];

  return (
    <section
      aria-labelledby="doctor-clinic-heading"
      className="bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* معرفی پزشک ارشد */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md overflow-hidden rounded-[2rem] border border-sand bg-ice shadow-lg shadow-navy/6">
              {leadDoctor.image && (
                <img
                  src={assetPath(leadDoctor.image)}
                  alt={`${leadDoctor.name} - ${leadDoctor.role}`}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              )}
              <div className="absolute bottom-4 right-4 rounded-2xl border border-white/60 bg-white/92 px-4 py-2.5 shadow-md backdrop-blur-sm">
                <div className="flex items-center gap-2 text-xs font-semibold text-navy">
                  <Award className="h-4 w-4 text-steel" aria-hidden="true" />
                  <span>
                    +{toPersianDigits(leadDoctor.experienceYears)} سال سابقه جراحی
                    و معاینه
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.6,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1] as const,
            }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold text-steel">تیم پزشکی کلینیک</p>
            <h2
              id="doctor-clinic-heading"
              className="mt-2 text-3xl font-bold text-navy sm:text-4xl"
            >
              {leadDoctor.name}
            </h2>
            <p className="mt-2 text-sm font-medium text-sage">
              {leadDoctor.role} — {leadDoctor.education}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
              {leadDoctor.bio}
            </p>

            <div className="mt-6">
              <p className="text-xs font-semibold text-navy/80">
                روزهای حضور در کلینیک:
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {leadDoctor.availableDays.map((day) => (
                  <span
                    key={day}
                    className="rounded-full border border-sand bg-travertine px-3.5 py-1.5 text-xs font-medium text-navy"
                  >
                    {day}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href={`/appointment/?doctor=${leadDoctor.id}`}
                className="inline-flex items-center gap-2 rounded-full bg-steel px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-steel-hover"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                نوبت معاینه با {leadDoctor.name}
              </Link>
              <Link
                href="/doctors/"
                className="inline-flex items-center gap-1.5 rounded-full border border-sand px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-travertine"
              >
                معرفی کامل پزشکان و تجهیزات
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* فضای کلینیک و تجهیزات تشخیصی */}
        <div className="mt-20 grid items-center gap-8 rounded-[2rem] border border-sand/80 bg-travertine p-5 sm:p-8 lg:grid-cols-12 lg:p-10">
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-sand/60 bg-white">
              <img
                src={assetPath("/images/clinic-interior.webp")}
                alt="فضای داخلی مدرن و آرام سالن انتظار کلینیک تخصصی بینا استودیو"
                loading="lazy"
                decoding="async"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-steel">
              <Cpu className="h-4 w-4" aria-hidden="true" />
              تجهیزات تصویربرداری و تشخیص دقیق
            </div>
            <h3 className="mt-2 text-2xl font-bold text-navy">
              فضایی آرام با استانداردهای روز پزشکی
            </h3>

            <ul className="mt-6 space-y-3.5">
              {DIAGNOSTIC_DEVICES.map((device) => (
                <li
                  key={device.id}
                  className="rounded-2xl border border-sand/80 bg-white px-4 py-3.5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-bold text-navy">
                      {device.name}
                    </span>
                    <span
                      dir="ltr"
                      className="text-[11px] font-medium text-steel"
                    >
                      {device.englishName}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-6 text-muted">
                    {device.purpose}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}