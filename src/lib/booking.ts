import { BOOKING_TIME_SLOTS } from "@/data/clinic";
import { isoToWeekdayIndex } from "@/lib/jalali";
import { toEnglishDigits } from "@/lib/utils";

export const APPOINTMENTS_STORAGE_KEY = "bina-studio-appointments-v1";

export interface SavedAppointment {
  trackingCode: string;
  serviceId: string;
  serviceTitle: string;
  durationMinutes: number;
  doctorId: string;
  doctorName: string;
  isoDate: string; // YYYY-MM-DD
  timeSlot: string; // HH:mm
  fullName: string;
  phone: string; // 09XXXXXXXXX
  nationalId: string;
  insurance: string;
  notes: string;
  createdAt: string;
}

export function normalizeDigitsClean(input: string): string {
  return toEnglishDigits(input).replace(/[\s\-()]/g, "");
}

export function isValidIranianMobile(raw: string): boolean {
  return /^09\d{9}$/.test(normalizeDigitsClean(raw));
}

export function isValidIranianNationalId(raw: string): boolean {
  const value = normalizeDigitsClean(raw);
  if (!value) return true; // فیلد اختیاری است
  if (!/^\d{10}$/.test(value)) return false;
  if (/^(\d)\1{9}$/.test(value)) return false;

  let sum = 0;
  for (let i = 0; i < 9; i += 1) {
    sum += Number(value[i]) * (10 - i);
  }
  const remainder = sum % 11;
  const checkDigit = Number(value[9]);

  return remainder < 2 ? checkDigit === remainder : checkDigit === 11 - remainder;
}

export function generateTrackingCode(jalaliYear: number): string {
  const shortYear = String(jalaliYear).slice(-3);
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 4; i += 1) {
    const idx = Math.floor(Math.random() * chars.length);
    suffix += chars[idx];
  }
  return `BN-${shortYear}-${suffix}`;
}

export function getSlotsForDate(isoDate: string): string[] {
  const jsDay = isoToWeekdayIndex(isoDate);
  // پنج‌شنبه‌ها کلینیک تا ساعت ۱۴:۰۰ فعال است
  if (jsDay === 4) {
    return BOOKING_TIME_SLOTS.filter((slot) => Number(slot.split(":")[0]) < 14);
  }
  return [...BOOKING_TIME_SLOTS];
}

// تولید قطعی و یکسان ساعت‌های تکمیل‌شده دمو برای حس واقعی‌تر تقویم
export function getBookedSlots(
  doctorId: string,
  isoDate: string,
  savedAppointments: SavedAppointment[]
): Set<string> {
  const slots = getSlotsForDate(isoDate);
  const busy = new Set<string>();

  const seedSource = `${doctorId}:${isoDate}`;
  let hash = 0;
  for (let i = 0; i < seedSource.length; i += 1) {
    hash = (hash * 31 + seedSource.charCodeAt(i)) >>> 0;
  }

  if (slots.length >= 3) {
    busy.add(slots[hash % slots.length]);
    if (slots.length >= 5 && hash % 2 === 0) {
      busy.add(slots[(hash + 3) % slots.length]);
    }
  }

  for (const item of savedAppointments) {
    if (item.doctorId === doctorId && item.isoDate === isoDate) {
      busy.add(item.timeSlot);
    }
  }

  return busy;
}

export function loadSavedAppointments(): SavedAppointment[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(APPOINTMENTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as SavedAppointment[];
  } catch {
    return [];
  }
}

export function persistAppointments(items: SavedAppointment[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // در صورت غیرفعال بودن storage مرورگر، اپلیکیشن متوقف نمی‌شود
  }
}