"use client";

import { useState } from "react";
import { Check, Copy, MapPin, Navigation } from "lucide-react";
import { SITE_CONFIG } from "@/data/clinic";
import { assetPath, toPersianDigits } from "@/lib/utils";

export function MapLocationCard() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-[2rem] border border-sand bg-white shadow-sm">
      {/* پیش‌نمایش فضای کلینیک با برچسب موقعیت */}
      <div className="relative overflow-hidden">
        <img
          src={assetPath("/images/clinic-interior.webp")}
          alt="نمای داخلی و فضای پذیرش کلینیک تخصصی بینا استودیو"
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/20 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-3 py-1 text-[11px] font-medium backdrop-blur-sm">
            <MapPin className="h-3.5 w-3.5 text-sand" aria-hidden="true" />
            محدوده فرشته، تهران (نشانی نمایشی)
          </div>
          <p className="mt-2.5 text-sm font-semibold leading-7 sm:text-base">
            {SITE_CONFIG.address}
          </p>
        </div>
      </div>

      {/* پنل اکشن مسیریاب‌های ایرانی */}
      <div className="space-y-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
          <span>مختصات جغرافیایی دمو:</span>
          <span dir="ltr" className="font-mono text-navy/80">
            {toPersianDigits(SITE_CONFIG.coordinates.lat.toFixed(4))},{" "}
            {toPersianDigits(SITE_CONFIG.coordinates.lng.toFixed(4))}
          </span>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          <a
            href={SITE_CONFIG.mapLinks.neshan}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-steel"
          >
            <Navigation className="h-4 w-4 text-sand" aria-hidden="true" />
            مسیریابی با نشان
          </a>
          <a
            href={SITE_CONFIG.mapLinks.balad}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-navy/20 bg-ice px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-ice-strong"
          >
            <Navigation className="h-4 w-4 text-steel" aria-hidden="true" />
            مسیریابی با بلد
          </a>
        </div>

        <button
          type="button"
          onClick={handleCopyAddress}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-sand bg-travertine px-4 py-2.5 text-xs font-semibold text-navy transition-colors hover:border-steel hover:bg-white"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-sage" aria-hidden="true" />
              نشانی در حافظه کپی شد
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 text-steel" aria-hidden="true" />
              کپی کامل نشانی کلینیک
            </>
          )}
        </button>
      </div>
    </div>
  );
}