import { toPersianDigits } from "@/lib/utils";

export interface JalaliDate {
  year: number;
  month: number; // 1..12
  day: number; // 1..31
}

export interface CalendarCell {
  isoDate: string;
  jalali: JalaliDate;
  weekdayName: string;
  jsDay: number; // 0=Sunday ... 6=Saturday
  isPast: boolean;
  isToday: boolean;
  isFriday: boolean;
  isDoctorAvailable: boolean;
  isSelectable: boolean;
}

export const JALALI_MONTH_NAMES = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
] as const;

// مطابق با index خروجی Date.prototype.getDay()
export const PERSIAN_WEEKDAYS = [
  "یکشنبه",
  "دوشنبه",
  "سه‌شنبه",
  "چهارشنبه",
  "پنج‌شنبه",
  "جمعه",
  "شنبه",
] as const;

export const CALENDAR_WEEKDAY_LABELS = [
  "ش",
  "ی",
  "د",
  "س",
  "چ",
  "پ",
  "ج",
] as const;

const GREGORIAN_MONTH_DAYS = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];

export function gregorianToJalali(gy: number, gm: number, gd: number): JalaliDate {
  const gy2 = gm > 2 ? gy + 1 : gy;
  let days =
    355666 +
    365 * gy +
    Math.floor((gy2 + 3) / 4) -
    Math.floor((gy2 + 99) / 100) +
    Math.floor((gy2 + 399) / 400) +
    gd +
    GREGORIAN_MONTH_DAYS[gm - 1];

  let jy = -1595 + 33 * Math.floor(days / 12053);
  days %= 12053;
  jy += 4 * Math.floor(days / 1461);
  days %= 1461;

  if (days > 365) {
    jy += Math.floor((days - 1) / 365);
    days = (days - 1) % 365;
  }

  const jm =
    days < 186 ? 1 + Math.floor(days / 31) : 7 + Math.floor((days - 186) / 30);
  const jd = 1 + (days < 186 ? days % 31 : (days - 186) % 30);

  return { year: jy, month: jm, day: jd };
}

export function jalaliToGregorian(
  jy: number,
  jm: number,
  jd: number
): [number, number, number] {
  const adjustedJy = jy + 1595;
  let days =
    -355668 +
    365 * adjustedJy +
    Math.floor(adjustedJy / 33) * 8 +
    Math.floor(((adjustedJy % 33) + 3) / 4) +
    jd +
    (jm < 7 ? (jm - 1) * 31 : (jm - 7) * 30 + 186);

  let gy = 400 * Math.floor(days / 146097);
  days %= 146097;

  if (days > 36524) {
    gy += 100 * Math.floor(--days / 36524);
    days %= 36524;
    if (days >= 365) days += 1;
  }

  gy += 4 * Math.floor(days / 1461);
  days %= 1461;

  if (days > 365) {
    gy += Math.floor((days - 1) / 365);
    days = (days - 1) % 365;
  }

  let gd = days + 1;
  const isLeap = (gy % 4 === 0 && gy % 100 !== 0) || gy % 400 === 0;
  const monthDays = [
    0,
    31,
    isLeap ? 29 : 28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31,
  ];

  let gm = 0;
  while (gm < 13 && gd > monthDays[gm]) {
    gd -= monthDays[gm];
    gm += 1;
  }

  return [gy, gm, gd];
}

export function isJalaliLeapYear(jy: number): boolean {
  const [gy, gm, gd] = jalaliToGregorian(jy, 12, 30);
  const back = gregorianToJalali(gy, gm, gd);
  return back.year === jy && back.month === 12 && back.day === 30;
}

export function getJalaliMonthLength(jy: number, jm: number): number {
  if (jm <= 6) return 31;
  if (jm <= 11) return 30;
  return isJalaliLeapYear(jy) ? 30 : 29;
}

export function shiftJalaliMonth(
  year: number,
  month: number,
  delta: number
): { year: number; month: number } {
  const totalMonths = year * 12 + (month - 1) + delta;
  return {
    year: Math.floor(totalMonths / 12),
    month: (totalMonths % 12) + 1,
  };
}

export function toIsoDate(gy: number, gm: number, gd: number): string {
  return `${gy}-${String(gm).padStart(2, "0")}-${String(gd).padStart(2, "0")}`;
}

export function dateToIso(date: Date): string {
  return toIsoDate(date.getFullYear(), date.getMonth() + 1, date.getDate());
}

export function dateToJalali(date: Date): JalaliDate {
  return gregorianToJalali(
    date.getFullYear(),
    date.getMonth() + 1,
    date.getDate()
  );
}

export function isoToWeekdayIndex(isoDate: string): number {
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Date(y, m - 1, d).getDay();
}

export function formatJalaliFull(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  const jalali = dateToJalali(date);
  const weekday = PERSIAN_WEEKDAYS[date.getDay()];
  const monthName = JALALI_MONTH_NAMES[jalali.month - 1];
  return `${weekday}، ${toPersianDigits(jalali.day)} ${monthName} ${toPersianDigits(jalali.year)}`;
}

export function formatJalaliShort(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const jalali = gregorianToJalali(y, m, d);
  const mm = String(jalali.month).padStart(2, "0");
  const dd = String(jalali.day).padStart(2, "0");
  return toPersianDigits(`${jalali.year}/${mm}/${dd}`);
}

export function buildJalaliMonthGrid(
  viewYear: number,
  viewMonth: number,
  todayIso: string,
  availableDays: string[]
): { leadingEmptyCells: number; days: CalendarCell[] } {
  const [firstGy, firstGm, firstGd] = jalaliToGregorian(viewYear, viewMonth, 1);
  const firstJsDay = new Date(firstGy, firstGm - 1, firstGd).getDay();
  // تبدیل شاخص روز هفته میلادی به ترتیب ایران (شنبه=۰ تا جمعه=۶)
  const leadingEmptyCells = (firstJsDay + 1) % 7;

  const length = getJalaliMonthLength(viewYear, viewMonth);
  const days: CalendarCell[] = [];

  for (let day = 1; day <= length; day += 1) {
    const [gy, gm, gd] = jalaliToGregorian(viewYear, viewMonth, day);
    const isoDate = toIsoDate(gy, gm, gd);
    const jsDay = new Date(gy, gm - 1, gd).getDay();
    const weekdayName = PERSIAN_WEEKDAYS[jsDay];
    const isPast = isoDate < todayIso;
    const isToday = isoDate === todayIso;
    const isFriday = jsDay === 5;
    const isDoctorAvailable = availableDays.includes(weekdayName);

    days.push({
      isoDate,
      jalali: { year: viewYear, month: viewMonth, day },
      weekdayName,
      jsDay,
      isPast,
      isToday,
      isFriday,
      isDoctorAvailable,
      isSelectable: !isPast && !isFriday && isDoctorAvailable,
    });
  }

  return { leadingEmptyCells, days };
}