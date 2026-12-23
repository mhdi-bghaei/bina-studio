import {
  CalendarDays,
  Clock,
  Info,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import type { ClinicService, Doctor } from "@/data/clinic";
import { formatJalaliFull } from "@/lib/jalali";
import { toPersianDigits } from "@/lib/utils";

interface BookingSummaryCardProps {
  service: ClinicService | undefined;
  doctor: Doctor | undefined;
  selectedDate: string | null;
  selectedSlot: string | null;
}

export function BookingSummaryCard({
  service,
  doctor,
  selectedDate,
  selectedSlot,
}: BookingSummaryCardProps) {
  return (
    <aside className="rounded-3xl border border-sand bg-travertine p-5 lg:sticky lg:top-[132px] lg:p-6">
      <h2 className="text-base font-bold text-navy">خلاصه نوبت انتخابی</h2>
      <p className="mt-1 text-xs text-muted">
        جزئیات انتخاب‌های شما در هر مرحله به‌روز می‌شود.
      </p>

      <dl className="mt-5 space-y-4 border-t border-sand/80 pt-5 text-sm">
        <div className="flex items-start gap-3">
          <Stethoscope
            className="mt-0.5 h-4 w-4 shrink-0 text-steel"
            aria-hidden="true"
          />
          <div>
            <dt className="text-xs text-muted">خدمت تخصصی</dt>
            <dd className="mt-0.5 font-semibold text-navy">
              {service ? service.shortTitle : "هنوز انتخاب نشده"}
            </dd>
            {service && (
              <p className="mt-0.5 text-[11px] text-muted">
                مدت تقریبی: {toPersianDigits(service.durationMinutes)} دقیقه
              </p>
            )}
          </div>
        </div>

        <div className="flex items-start gap-3">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-steel"
            aria-hidden="true"
          />
          <div>
            <dt className="text-xs text-muted">پزشک / کارشناس</dt>
            <dd className="mt-0.5 font-semibold text-navy">
              {doctor ? doctor.name : "هنوز انتخاب نشده"}
            </dd>
            {doctor && (
              <p className="mt-0.5 text-[11px] text-muted">{doctor.role}</p>
            )}
          </div>
        </div>

        <div className="flex items-start gap-3">
          <CalendarDays
            className="mt-0.5 h-4 w-4 shrink-0 text-steel"
            aria-hidden="true"
          />
          <div>
            <dt className="text-xs text-muted">تاریخ مراجعه</dt>
            <dd className="mt-0.5 font-semibold text-navy">
              {selectedDate ? formatJalaliFull(selectedDate) : "هنوز انتخاب نشده"}
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Clock
            className="mt-0.5 h-4 w-4 shrink-0 text-steel"
            aria-hidden="true"
          />
          <div>
            <dt className="text-xs text-muted">ساعت نوبت</dt>
            <dd className="mt-0.5 font-semibold text-navy">
              {selectedSlot ? (
                <span dir="ltr">{toPersianDigits(selectedSlot)}</span>
              ) : (
                "هنوز انتخاب نشده"
              )}
            </dd>
          </div>
        </div>
      </dl>

      <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-ice-strong bg-ice p-3.5 text-xs leading-6 text-navy/85">
        <Info
          className="mt-1 h-4 w-4 shrink-0 text-steel"
          aria-hidden="true"
        />
        <p>
          این سیستم در نسخه دمو به‌صورت محلی در مرورگر شما ذخیره می‌شود و نیازی
          به پرداخت یا ارسال پیامک واقعی ندارد.
        </p>
      </div>
    </aside>
  );
}