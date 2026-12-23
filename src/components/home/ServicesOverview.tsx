"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { SERVICES } from "@/data/clinic";
import { assetPath, cn } from "@/lib/utils";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

const BADGE_STYLES = [
  "bg-ice text-steel",
  "bg-sage/12 text-sage",
  "bg-navy/10 text-navy",
  "bg-sand/70 text-navy",
];

export function ServicesOverview() {
  const featuredServices = SERVICES.filter((service) => service.featured);
  const optometryService = SERVICES.find(
    (service) => service.id === "optometry-consult"
  );

  return (
    <section
      aria-labelledby="services-overview-heading"
      className="border-b border-sand/60 bg-white py-12 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold text-steel">خدمات تخصصی کلینیک</p>
            <h2
              id="services-overview-heading"
              className="mt-1.5 text-2xl font-bold text-navy sm:text-3xl"
            >
              مراقبت کامل چشم، زیر یک سقف
            </h2>
          </div>
          <Link
            href="/services/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-steel transition-colors hover:text-navy"
          >
            مشاهده همه ۶ خدمت تخصصی
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* ۴ ستون خدمات اصلی */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {featuredServices.map((service, index) => (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1] as const,
                }}
                className="group flex flex-col justify-between rounded-2xl border border-sand/80 bg-white p-5 transition-all hover:border-steel/40 hover:shadow-md hover:shadow-navy/5"
              >
                <div>
                  <div
                    className={cn(
                      "inline-flex h-11 w-11 items-center justify-center rounded-full transition-transform group-hover:scale-105",
                      BADGE_STYLES[index % BADGE_STYLES.length]
                    )}
                  >
                    <ServiceIcon name={service.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-navy">
                    {service.shortTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {service.summary}
                  </p>
                </div>

                <Link
                  href={`/services/#${service.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-steel transition-colors group-hover:text-navy"
                >
                  جزئیات و آمادگی پیش از معاینه
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </motion.article>
            ))}
          </div>

          {/* کارت معرفی واحد اپتومتری با تصویر eyewear-still.webp (بدون فضای فروشگاهی) */}
          {optometryService && (
            <motion.aside
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] as const }}
              className="flex flex-col overflow-hidden rounded-2xl border border-sand bg-travertine lg:col-span-4"
            >
              <div className="overflow-hidden">
                <img
                  src={assetPath("/images/eyewear-still.webp")}
                  alt="دو فریم عینک طبی مینیمال روی سنگ تراورتن در واحد اپتومتری بینا استودیو"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[3/2] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <span className="text-[11px] font-semibold text-sage">
                    واحد تخصصی بینایی‌سنجی
                  </span>
                  <h3 className="mt-1 text-base font-bold text-navy">
                    {optometryService.shortTitle} و مشاوره فریم
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {optometryService.summary}
                  </p>
                </div>

                <Link
                  href="/appointment/?service=optometry-consult"
                  className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-steel"
                >
                  رزرو مشاوره اپتومتری
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </motion.aside>
          )}
        </div>
      </div>
    </section>
  );
}