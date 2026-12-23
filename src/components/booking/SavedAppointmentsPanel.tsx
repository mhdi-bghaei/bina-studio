"use client";

import { useState } from "react";
import { CalendarDays, Clock, Search, Trash2, User } from "lucide-react";
import type { SavedAppointment } from "@/lib/booking";
import { normalizeDigitsClean } from "@/lib/booking";
import { formatJalaliFull } from "@/lib/jalali";
import { toPersianDigits } from "@/lib/utils";

interface SavedAppointmentsPanelProps {
  appointments: SavedAppointment[];
  onCancel: (trackingCode: string) => void;
  onStartNewBooking: () => void;
}

export function SavedAppointmentsPanel({
  appointments,
  onCancel,
  onStartNewBooking,
}: SavedAppointmentsPanelProps) {
  const [query, setQuery] = useState("");

  const cleanedQuery = normalizeDigitsClean(query).toUpperCase();
  const filtered = appointments.filter((item) => {
    if (!cleanedQuery) return true;
    return (
      item.trackingCode.toUpperCase().includes(cleanedQuery) ||
      item.phone.includes(cleanedQuery) ||
      item.fullName.toUpperCase().includes(cleanedQuery)
    );
  });

  if (appointments.length === 0) {
    return (
      <div className="rounded-[2rem] border border-sand bg-travertine px-6 py-14 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-ice text-steel">
          <CalendarDays className="h-7 w-7" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-lg font-bold text-navy">
          هنوز نوبتی در این مرورگر ثبت نشده است
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-muted">
          پس از ثبت یک نوبت آزمایشی، کد رهگیری و جزئیات آن همین‌جا نمایش داده
          می‌شود و هر زمان بخواهید می‌توانید آن را پیگیری یا لغو کنید.
        </p>
        <button
          type="button"
          onClick={onStartNewBooking}
          className="mt-6 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-steel"
        >
          ثبت اولین نوبت دمو
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="relative max-w-md">
        <Search
          className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="جستجو با کد رهگیری، موبایل یا نام..."
          className="w-full rounded-full border border-sand bg-white py-3 pl-4 pr-11 text-sm text-navy placeholder:text-muted/70 focus:border-steel focus:outline-none focus:ring-2 focus:ring-steel/20"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-2xl border border-sand bg-travertine p-6 text-sm text-muted">
          نوبتی با عبارت «{query}» پیدا نشد.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((item) => (
            <article
              key={item.trackingCode}
              className="flex flex-col justify-between rounded-3xl border border-sand bg-white p-5 shadow-sm shadow-navy/4"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    dir="ltr"
                    className="rounded-full bg-ice px-3.5 py-1 text-xs font-bold tracking-wider text-navy"
                  >
                    {item.trackingCode}
                  </span>
                  <span className="rounded-full bg-sage/12 px-3 py-1 text-[11px] font-semibold text-sage">
                    تأیید شده (دمو)
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold text-navy">
                  {item.serviceTitle}
                </h3>
                <p className="mt-1 text-xs text-muted">{item.doctorName}</p>

                <div className="mt-4 space-y-2 border-t border-sand/70 pt-4 text-xs text-ink/85">
                  <p className="flex items-center gap-2">
                    <CalendarDays
                      className="h-3.5 w-3.5 text-steel"
                      aria-hidden="true"
                    />
                    {formatJalaliFull(item.isoDate)}
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock
                      className="h-3.5 w-3.5 text-steel"
                      aria-hidden="true"
                    />
                    ساعت{" "}
                    <span dir="ltr" className="font-semibold">
                      {toPersianDigits(item.timeSlot)}
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <User
                      className="h-3.5 w-3.5 text-steel"
                      aria-hidden="true"
                    />
                    {item.fullName} —{" "}
                    <span dir="ltr">{toPersianDigits(item.phone)}</span>
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-sand/70 pt-4">
                <span className="text-[11px] text-muted">{item.insurance}</span>
                <button
                  type="button"
                  onClick={() => onCancel(item.trackingCode)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50/70 px-3.5 py-1.5 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  لغو نوبت
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}