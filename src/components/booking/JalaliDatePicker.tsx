"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  CALENDAR_WEEKDAY_LABELS,
  JALALI_MONTH_NAMES,
  buildJalaliMonthGrid,
} from "@/lib/jalali";
import { cn, toPersianDigits } from "@/lib/utils";

interface JalaliDatePickerProps {
  viewYear: number;
  viewMonth: number;
  todayIso: string;
  selectedDate: string | null;
  availableDays: string[];
  canGoPrev: boolean;
  canGoNext: boolean;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onSelectDate: (isoDate: string) => void;
}

export function JalaliDatePicker({
  viewYear,
  viewMonth,
  todayIso,
  selectedDate,
  availableDays,
  canGoPrev,
  canGoNext,
  onPrevMonth,
  onNextMonth,
  onSelectDate,
}: JalaliDatePickerProps) {
  const { leadingEmptyCells, days } = buildJalaliMonthGrid(
    viewYear,
    viewMonth,
    todayIso,
    availableDays
  );

  return (
    <div className="rounded-3xl border border-sand/90 bg-white p-4 sm:p-6">
      {/* هدر ماه و دکمه‌های جابه‌جایی */}
      <div className="flex items-center justify-between gap-3 border-b border-sand/70 pb-4">
        <button
          type="button"
          onClick={onPrevMonth}
          disabled={!canGoPrev}
          aria-label="ماه قبل"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sand text-navy transition-colors hover:bg-ice disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>

        <h3 className="text-base font-bold text-navy sm:text-lg">
          {JALALI_MONTH_NAMES[viewMonth - 1]} {toPersianDigits(viewYear)}
        </h3>

        <button
          type="button"
          onClick={onNextMonth}
          disabled={!canGoNext}
          aria-label="ماه بعد"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sand text-navy transition-colors hover:bg-ice disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* سرستون روزهای هفته */}
      <div className="mt-4 grid grid-cols-7 gap-1.5 text-center">
        {CALENDAR_WEEKDAY_LABELS.map((label, idx) => (
          <span
            key={label}
            className={cn(
              "py-1.5 text-xs font-semibold",
              idx === 6 ? "text-rose-700/70" : "text-muted"
            )}
          >
            {label}
          </span>
        ))}
      </div>

      {/* سلول‌های روزهای ماه */}
      <div className="mt-1 grid grid-cols-7 gap-1.5">
        {Array.from({ length: leadingEmptyCells }).map((_, idx) => (
          <span key={`empty-${idx}`} aria-hidden="true" />
        ))}

        {days.map((cell) => {
          const isSelected = selectedDate === cell.isoDate;

          return (
            <button
              key={cell.isoDate}
              type="button"
              disabled={!cell.isSelectable}
              onClick={() => onSelectDate(cell.isoDate)}
              aria-label={`${cell.weekdayName} ${toPersianDigits(cell.jalali.day)} ${JALALI_MONTH_NAMES[cell.jalali.month - 1]}`}
              aria-pressed={isSelected}
              className={cn(
                "relative flex aspect-square items-center justify-center rounded-2xl text-sm font-medium transition-all",
                isSelected &&
                  "bg-navy font-bold text-white shadow-md shadow-navy/20",
                !isSelected &&
                  cell.isSelectable &&
                  "border border-sage/25 bg-sage/8 text-navy hover:border-steel hover:bg-ice",
                !isSelected &&
                  cell.isToday &&
                  cell.isSelectable &&
                  "ring-2 ring-steel/45",
                !cell.isSelectable &&
                  "cursor-not-allowed bg-transparent text-muted/40",
                cell.isFriday && !cell.isSelectable && "text-rose-400/55"
              )}
            >
              <span>{toPersianDigits(cell.jalali.day)}</span>
              {cell.isToday && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute bottom-1.5 h-1.5 w-1.5 rounded-full",
                    isSelected ? "bg-sand" : "bg-steel"
                  )}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* راهنمای رنگ‌ها */}
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-sand/70 pt-4 text-[11px] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-md border border-sage/35 bg-sage/12" />
          روزهای حضور پزشک
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-md bg-navy" />
          تاریخ انتخاب‌شده
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-md border border-sand bg-white" />
          غیرفعال / تعطیل
        </span>
      </div>
    </div>
  );
}