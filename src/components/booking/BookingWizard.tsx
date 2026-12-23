"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileText,
  Printer,
} from "lucide-react";
import { DOCTORS, INSURANCES, SERVICES } from "@/data/clinic";
import {
  type SavedAppointment,
  generateTrackingCode,
  getBookedSlots,
  getSlotsForDate,
  isValidIranianMobile,
  isValidIranianNationalId,
  loadSavedAppointments,
  normalizeDigitsClean,
  persistAppointments,
} from "@/lib/booking";
import {
  dateToIso,
  dateToJalali,
  formatJalaliFull,
  isoToWeekdayIndex,
  shiftJalaliMonth,
} from "@/lib/jalali";
import { assetPath, cn, toPersianDigits } from "@/lib/utils";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { JalaliDatePicker } from "@/components/booking/JalaliDatePicker";
import { BookingSummaryCard } from "@/components/booking/BookingSummaryCard";
import { SavedAppointmentsPanel } from "@/components/booking/SavedAppointmentsPanel";

type StepNumber = 1 | 2 | 3 | 4;
type ViewMode = "book" | "lookup";

const STEP_LABELS = [
  { id: 1 as StepNumber, title: "خدمت و پزشک" },
  { id: 2 as StepNumber, title: "تاریخ و ساعت" },
  { id: 3 as StepNumber, title: "مشخصات مراجع" },
  { id: 4 as StepNumber, title: "تأیید و کد رهگیری" },
];

const PANEL_EASE = [0.22, 1, 0.36, 1] as const;

export function BookingWizard() {
  const searchParams = useSearchParams();

  const [mode, setMode] = useState<ViewMode>("book");
  const [step, setStep] = useState<StepNumber>(1);

  // انتخاب‌های کاربر
  const [serviceId, setServiceId] = useState<string>(SERVICES[0].id);
  const [doctorId, setDoctorId] = useState<string>(DOCTORS[0].id);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  // فرم مشخصات مراجع
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [nationalId, setNationalId] = useState("");
  const [insurance, setInsurance] = useState("تأمین اجتماعی");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // وضعیت تقویم (در useEffect پر می‌شود تا خطای hydration پیش نیاید)
  const [todayIso, setTodayIso] = useState<string | null>(null);
  const [baseYearMonth, setBaseYearMonth] = useState<{
    year: number;
    month: number;
  } | null>(null);
  const [monthOffset, setMonthOffset] = useState(0);

  // نوبت‌های ذخیره‌شده دمو
  const [savedAppointments, setSavedAppointments] = useState<SavedAppointment[]>(
    []
  );
  const [latestBooking, setLatestBooking] = useState<SavedAppointment | null>(
    null
  );
  const [copiedCode, setCopiedCode] = useState(false);

  // خواندن اولیه پارامترهای URL، تاریخ روز و localStorage
  useEffect(() => {
    const paramService = searchParams.get("service");
    const paramDoctor = searchParams.get("doctor");

    if (
      paramService &&
      SERVICES.some((s) => s.id === paramService || s.slug === paramService)
    ) {
      const matched = SERVICES.find(
        (s) => s.id === paramService || s.slug === paramService
      );
      if (matched) setServiceId(matched.id);
    }

    if (paramDoctor && DOCTORS.some((d) => d.id === paramDoctor)) {
      setDoctorId(paramDoctor);
    }

    const now = new Date();
    const jalaliNow = dateToJalali(now);
    setTodayIso(dateToIso(now));
    setBaseYearMonth({ year: jalaliNow.year, month: jalaliNow.month });
    setSavedAppointments(loadSavedAppointments());
  }, [searchParams]);

  const selectedService = useMemo(
    () => SERVICES.find((s) => s.id === serviceId),
    [serviceId]
  );

  const selectedDoctor = useMemo(
    () => DOCTORS.find((d) => d.id === doctorId),
    [doctorId]
  );

  const currentView = useMemo(() => {
    if (!baseYearMonth) return null;
    return shiftJalaliMonth(baseYearMonth.year, baseYearMonth.month, monthOffset);
  }, [baseYearMonth, monthOffset]);

  const availableSlots = useMemo(() => {
    if (!selectedDate) return [];
    return getSlotsForDate(selectedDate);
  }, [selectedDate]);

  const bookedSlots = useMemo(() => {
    if (!selectedDate || !selectedDoctor) return new Set<string>();
    return getBookedSlots(selectedDoctor.id, selectedDate, savedAppointments);
  }, [selectedDate, selectedDoctor, savedAppointments]);

  const handleDoctorChange = (nextDoctorId: string) => {
    setDoctorId(nextDoctorId);
    // اگر تاریخ انتخابی قبلی با روزهای حضور پزشک جدید همخوانی نداشت، ریست شود
    setSelectedDate(null);
    setSelectedSlot(null);
  };

  const handleSelectDate = (isoDate: string) => {
    setSelectedDate(isoDate);
    setSelectedSlot(null);
    setErrors((prev) => ({ ...prev, date: "", slot: "" }));
  };

  const validateStepTwo = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!selectedDate) {
      nextErrors.date = "لطفاً یک روز فعال از تقویم شمسی انتخاب کنید.";
    }
    if (!selectedSlot) {
      nextErrors.slot = "لطفاً ساعت مورد نظرتان را انتخاب کنید.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateStepThree = (): boolean => {
    const nextErrors: Record<string, string> = {};
    const trimmedName = fullName.trim();

    if (trimmedName.length < 3) {
      nextErrors.fullName = "نام و نام خانوادگی حداقل باید ۳ حرف باشد.";
    }

    if (!isValidIranianMobile(phone)) {
      nextErrors.phone =
        "شماره موبایل معتبر نیست (مثال: ۰۹۱۲۳۴۵۶۷۸۹).";
    }

    if (!isValidIranianNationalId(nationalId)) {
      nextErrors.nationalId =
        "کد ملی واردشده معتبر نیست؛ می‌توانید این فیلد را خالی بگذارید.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmitBooking = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validateStepThree()) return;
    if (!selectedService || !selectedDoctor || !selectedDate || !selectedSlot) {
      setStep(2);
      return;
    }

    const jalaliYear = baseYearMonth?.year ?? 1405;
    const trackingCode = generateTrackingCode(jalaliYear);
    const cleanedPhone = normalizeDigitsClean(phone);
    const cleanedNationalId = normalizeDigitsClean(nationalId);

    const record: SavedAppointment = {
      trackingCode,
      serviceId: selectedService.id,
      serviceTitle: selectedService.shortTitle,
      durationMinutes: selectedService.durationMinutes,
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      isoDate: selectedDate,
      timeSlot: selectedSlot,
      fullName: fullName.trim(),
      phone: cleanedPhone,
      nationalId: cleanedNationalId,
      insurance,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    const nextList = [record, ...savedAppointments];
    setSavedAppointments(nextList);
    persistAppointments(nextList);
    setLatestBooking(record);
    setStep(4);
    setCopiedCode(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelAppointment = (trackingCode: string) => {
    const nextList = savedAppointments.filter(
      (item) => item.trackingCode !== trackingCode
    );
    setSavedAppointments(nextList);
    persistAppointments(nextList);
    if (latestBooking?.trackingCode === trackingCode) {
      setLatestBooking(null);
    }
  };

  const handleCopyCode = async () => {
    if (!latestBooking) return;
    try {
      await navigator.clipboard.writeText(latestBooking.trackingCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setCopiedCode(false);
    }
  };

  const resetForNewBooking = () => {
    setLatestBooking(null);
    setSelectedDate(null);
    setSelectedSlot(null);
    setNotes("");
    setErrors({});
    setStep(1);
    setMode("book");
  };

  const selectedDateIsThursday =
    selectedDate !== null && isoToWeekdayIndex(selectedDate) === 4;

  return (
    <div className="space-y-8">
      {/* تب جابه‌جایی بین ثبت نوبت و پیگیری */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="حالت نوبت‌دهی"
          className="inline-flex rounded-full border border-sand bg-travertine p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "book"}
            onClick={() => setMode("book")}
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all",
              mode === "book"
                ? "bg-navy text-white shadow-sm"
                : "text-navy/75 hover:text-navy"
            )}
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            ثبت نوبت جدید
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "lookup"}
            onClick={() => setMode("lookup")}
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all",
              mode === "lookup"
                ? "bg-navy text-white shadow-sm"
                : "text-navy/75 hover:text-navy"
            )}
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            پیگیری و نوبت‌های من
            {savedAppointments.length > 0 && (
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[11px]",
                  mode === "lookup"
                    ? "bg-white/20 text-white"
                    : "bg-steel/15 text-steel"
                )}
              >
                {toPersianDigits(savedAppointments.length)}
              </span>
            )}
          </button>
        </div>
      </div>

      {mode === "lookup" ? (
        <SavedAppointmentsPanel
          appointments={savedAppointments}
          onCancel={handleCancelAppointment}
          onStartNewBooking={resetForNewBooking}
        />
      ) : (
        <>
          {/* نوار پیشرفت مراحل */}
          <ol
            aria-label="مراحل رزرو نوبت"
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
          >
            {STEP_LABELS.map((item) => {
              const isCurrent = step === item.id;
              const isCompleted = step > item.id;
              return (
                <li
                  key={item.id}
                  className={cn(
                    "flex items-center gap-2.5 rounded-2xl border px-3.5 py-3 text-xs font-semibold transition-colors sm:text-sm",
                    isCurrent && "border-navy bg-navy text-white",
                    isCompleted && "border-sage/35 bg-sage/10 text-sage",
                    !isCurrent &&
                      !isCompleted &&
                      "border-sand/80 bg-white text-muted"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs",
                      isCurrent && "bg-white/15 text-white",
                      isCompleted && "bg-sage text-white",
                      !isCurrent && !isCompleted && "bg-ice text-muted"
                    )}
                  >
                    {isCompleted ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      toPersianDigits(item.id)
                    )}
                  </span>
                  <span className="truncate">{item.title}</span>
                </li>
              );
            })}
          </ol>

          <div
            className={cn(
              "grid gap-8",
              step < 4 ? "lg:grid-cols-12" : "lg:grid-cols-1"
            )}
          >
            {/* ناحیه اصلی مراحل */}
            <div className={step < 4 ? "lg:col-span-8" : "mx-auto w-full max-w-2xl"}>
              <AnimatePresence mode="wait">
                {/* مرحله ۱: انتخاب خدمت و پزشک */}
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25, ease: PANEL_EASE }}
                    className="space-y-8"
                  >
                    <section aria-labelledby="select-service-heading">
                      <h2
                        id="select-service-heading"
                        className="text-lg font-bold text-navy"
                      >
                        ۱. خدمت مورد نظرتان را انتخاب کنید
                      </h2>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {SERVICES.map((service) => {
                          const active = serviceId === service.id;
                          return (
                            <button
                              key={service.id}
                              type="button"
                              onClick={() => setServiceId(service.id)}
                              className={cn(
                                "flex flex-col items-start rounded-2xl border p-4 text-right transition-all",
                                active
                                  ? "border-navy bg-ice ring-1 ring-navy/20"
                                  : "border-sand/90 bg-white hover:border-steel/50"
                              )}
                            >
                              <div className="flex w-full items-center justify-between gap-2">
                                <span
                                  className={cn(
                                    "flex h-10 w-10 items-center justify-center rounded-xl",
                                    active
                                      ? "bg-navy text-white"
                                      : "bg-ice text-steel"
                                  )}
                                >
                                  <ServiceIcon
                                    name={service.icon}
                                    className="h-5 w-5"
                                  />
                                </span>
                                <span className="rounded-full bg-travertine px-2.5 py-1 text-[11px] font-medium text-muted">
                                  {toPersianDigits(service.durationMinutes)} دقیقه
                                </span>
                              </div>
                              <span className="mt-3 text-sm font-bold text-navy">
                                {service.shortTitle}
                              </span>
                              <span className="mt-1 text-xs leading-6 text-muted">
                                {service.summary}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </section>

                    <section aria-labelledby="select-doctor-heading">
                      <h2
                        id="select-doctor-heading"
                        className="text-lg font-bold text-navy"
                      >
                        ۲. پزشک یا متخصص را انتخاب کنید
                      </h2>
                      <div className="mt-4 space-y-3">
                        {DOCTORS.map((doctor) => {
                          const active = doctorId === doctor.id;
                          return (
                            <button
                              key={doctor.id}
                              type="button"
                              onClick={() => handleDoctorChange(doctor.id)}
                              className={cn(
                                "flex w-full flex-col gap-3 rounded-2xl border p-4 text-right transition-all sm:flex-row sm:items-center sm:justify-between",
                                active
                                  ? "border-navy bg-ice ring-1 ring-navy/20"
                                  : "border-sand/90 bg-white hover:border-steel/50"
                              )}
                            >
                              <div className="flex items-center gap-3.5">
                                {doctor.image ? (
                                  <img
                                    src={assetPath(doctor.image)}
                                    alt={doctor.name}
                                    className="h-14 w-14 shrink-0 rounded-2xl object-cover object-top"
                                  />
                                ) : (
                                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-navy text-sm font-bold text-sand">
                                    {doctor.name.split(" ")[1]?.slice(0, 1) ??
                                      "ب"}
                                  </div>
                                )}
                                <div>
                                  <span className="block text-sm font-bold text-navy">
                                    {doctor.name}
                                  </span>
                                  <span className="mt-0.5 block text-xs text-muted">
                                    {doctor.role}
                                  </span>
                                </div>
                              </div>

                              <div className="flex flex-wrap gap-1.5 sm:max-w-[230px] sm:justify-end">
                                {doctor.availableDays.map((day) => (
                                  <span
                                    key={day}
                                    className={cn(
                                      "rounded-full px-2.5 py-0.5 text-[10px] font-medium",
                                      active
                                        ? "bg-white text-navy"
                                        : "bg-travertine text-muted"
                                    )}
                                  >
                                    {day}
                                  </span>
                                ))}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </section>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-steel"
                      >
                        ادامه و انتخاب تاریخ
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* مرحله ۲: تقویم شمسی و ساعت */}
                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25, ease: PANEL_EASE }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="text-lg font-bold text-navy">
                        انتخاب تاریخ و ساعت مراجعه برای{" "}
                        <span className="text-steel">
                          {selectedDoctor?.name}
                        </span>
                      </h2>
                      <p className="mt-1 text-xs leading-6 text-muted">
                        فقط روزهای حضور پزشک انتخابی در تقویم شمسی قابل رزرو
                        هستند.
                      </p>
                    </div>

                    {todayIso && currentView ? (
                      <JalaliDatePicker
                        viewYear={currentView.year}
                        viewMonth={currentView.month}
                        todayIso={todayIso}
                        selectedDate={selectedDate}
                        availableDays={selectedDoctor?.availableDays ?? []}
                        canGoPrev={monthOffset > 0}
                        canGoNext={monthOffset < 3}
                        onPrevMonth={() =>
                          setMonthOffset((prev) => Math.max(0, prev - 1))
                        }
                        onNextMonth={() =>
                          setMonthOffset((prev) => Math.min(3, prev + 1))
                        }
                        onSelectDate={handleSelectDate}
                      />
                    ) : (
                      <div className="h-80 animate-pulse rounded-3xl border border-sand bg-ice/60" />
                    )}

                    {errors.date && (
                      <p className="flex items-center gap-1.5 text-xs font-medium text-rose-700">
                        <AlertCircle className="h-4 w-4" aria-hidden="true" />
                        {errors.date}
                      </p>
                    )}

                    {selectedDate && (
                      <div className="rounded-3xl border border-sand/90 bg-white p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="inline-flex items-center gap-2 text-sm font-bold text-navy">
                            <Clock
                              className="h-4 w-4 text-steel"
                              aria-hidden="true"
                            />
                            ساعت‌های خالی برای {formatJalaliFull(selectedDate)}
                          </h3>
                          {selectedDateIsThursday && (
                            <span className="rounded-full bg-sand/60 px-3 py-1 text-[11px] font-medium text-navy">
                              پنج‌شنبه‌ها: پذیرش تا ساعت ۱۴:۰۰
                            </span>
                          )}
                        </div>

                        <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-5">
                          {availableSlots.map((slot) => {
                            const isBusy = bookedSlots.has(slot);
                            const isSelected = selectedSlot === slot;
                            return (
                              <button
                                key={slot}
                                type="button"
                                disabled={isBusy}
                                onClick={() => {
                                  setSelectedSlot(slot);
                                  setErrors((prev) => ({ ...prev, slot: "" }));
                                }}
                                className={cn(
                                  "flex flex-col items-center justify-center rounded-2xl border px-3 py-2.5 text-sm font-semibold transition-all",
                                  isSelected &&
                                    "border-navy bg-navy text-white shadow-sm",
                                  !isSelected &&
                                    !isBusy &&
                                    "border-sand bg-travertine text-navy hover:border-steel hover:bg-ice",
                                  isBusy &&
                                    "cursor-not-allowed border-sand/50 bg-slate-50 text-muted/50 line-through"
                                )}
                              >
                                <span dir="ltr">{toPersianDigits(slot)}</span>
                                {isBusy && (
                                  <span className="mt-0.5 text-[10px] font-normal no-underline">
                                    تکمیل
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {errors.slot && (
                          <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-rose-700">
                            <AlertCircle
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                            {errors.slot}
                          </p>
                        )}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex items-center gap-2 rounded-full border border-sand bg-white px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-travertine"
                      >
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        مرحله قبل
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (validateStepTwo()) setStep(3);
                        }}
                        className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-steel"
                      >
                        ادامه و تکمیل مشخصات
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* مرحله ۳: مشخصات مراجع */}
                {step === 3 && (
                  <motion.form
                    key="step-3"
                    onSubmit={handleSubmitBooking}
                    noValidate
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25, ease: PANEL_EASE }}
                    className="space-y-6 rounded-3xl border border-sand/90 bg-white p-5 sm:p-7"
                  >
                    <div>
                      <h2 className="text-lg font-bold text-navy">
                        مشخصات مراجع را وارد کنید
                      </h2>
                      <p className="mt-1 text-xs leading-6 text-muted">
                        اطلاعات زیر تنها در مرورگر شما ذخیره می‌شوند و هیچ داده
                        واقعی به سرور ارسال نمی‌گردد.
                      </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="patient-fullname"
                          className="block text-sm font-semibold text-navy"
                        >
                          نام و نام خانوادگی <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="patient-fullname"
                          type="text"
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            if (errors.fullName)
                              setErrors((prev) => ({ ...prev, fullName: "" }));
                          }}
                          placeholder="مثال: سارا مرادی"
                          className="mt-2 w-full rounded-2xl border border-sand bg-travertine/50 px-4 py-3 text-sm text-navy placeholder:text-muted/60 focus:border-steel focus:bg-white focus:outline-none focus:ring-2 focus:ring-steel/20"
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 text-xs font-medium text-rose-700">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="patient-phone"
                          className="block text-sm font-semibold text-navy"
                        >
                          شماره موبایل <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="patient-phone"
                          type="tel"
                          inputMode="tel"
                          dir="ltr"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (errors.phone)
                              setErrors((prev) => ({ ...prev, phone: "" }));
                          }}
                          placeholder="09123456789"
                          className="mt-2 w-full rounded-2xl border border-sand bg-travertine/50 px-4 py-3 text-left text-sm text-navy placeholder:text-muted/60 focus:border-steel focus:bg-white focus:outline-none focus:ring-2 focus:ring-steel/20"
                        />
                        {errors.phone && (
                          <p className="mt-1.5 text-xs font-medium text-rose-700">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="patient-national-id"
                          className="block text-sm font-semibold text-navy"
                        >
                          کد ملی{" "}
                          <span className="text-xs font-normal text-muted">
                            (اختیاری)
                          </span>
                        </label>
                        <input
                          id="patient-national-id"
                          type="text"
                          inputMode="numeric"
                          dir="ltr"
                          maxLength={10}
                          value={nationalId}
                          onChange={(e) => {
                            setNationalId(e.target.value);
                            if (errors.nationalId)
                              setErrors((prev) => ({
                                ...prev,
                                nationalId: "",
                              }));
                          }}
                          placeholder="0012345678"
                          className="mt-2 w-full rounded-2xl border border-sand bg-travertine/50 px-4 py-3 text-left text-sm text-navy placeholder:text-muted/60 focus:border-steel focus:bg-white focus:outline-none focus:ring-2 focus:ring-steel/20"
                        />
                        {errors.nationalId && (
                          <p className="mt-1.5 text-xs font-medium text-rose-700">
                            {errors.nationalId}
                          </p>
                        )}
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="patient-insurance"
                          className="block text-sm font-semibold text-navy"
                        >
                          نوع بیمه
                        </label>
                        <select
                          id="patient-insurance"
                          value={insurance}
                          onChange={(e) => setInsurance(e.target.value)}
                          className="mt-2 w-full rounded-2xl border border-sand bg-travertine/50 px-4 py-3 text-sm text-navy focus:border-steel focus:bg-white focus:outline-none focus:ring-2 focus:ring-steel/20"
                        >
                          {INSURANCES.map((ins) => (
                            <option key={ins} value={ins}>
                              {ins}
                            </option>
                          ))}
                          <option value="آزاد (بدون بیمه)">
                            آزاد (بدون بیمه)
                          </option>
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="patient-notes"
                          className="block text-sm font-semibold text-navy"
                        >
                          توضیحات یا علت مراجعه{" "}
                          <span className="text-xs font-normal text-muted">
                            (اختیاری)
                          </span>
                        </label>
                        <textarea
                          id="patient-notes"
                          rows={3}
                          maxLength={300}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="مثلاً: تاری دید در رانندگی شبانه یا مشاوره پیش از لیزیک..."
                          className="mt-2 w-full resize-none rounded-2xl border border-sand bg-travertine/50 px-4 py-3 text-sm leading-6 text-navy placeholder:text-muted/60 focus:border-steel focus:bg-white focus:outline-none focus:ring-2 focus:ring-steel/20"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-sand/70 pt-5">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-2 rounded-full border border-sand bg-white px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-travertine"
                      >
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        تغییر تاریخ و ساعت
                      </button>

                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-full bg-sage px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#326859]"
                      >
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        ثبت نهایی نوبت (دمو)
                      </button>
                    </div>
                  </motion.form>
                )}

                {/* مرحله ۴: صدور کد رهگیری دمو */}
                {step === 4 && latestBooking && (
                  <motion.div
                    key="step-4"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35, ease: PANEL_EASE }}
                    className="rounded-[2rem] border border-sage/30 bg-white p-6 text-center shadow-lg shadow-navy/6 sm:p-10"
                  >
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sage/12 text-sage">
                      <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                    </div>

                    <h2 className="mt-5 text-2xl font-bold text-navy">
                      نوبت آزمایشی شما با موفقیت ثبت شد
                    </h2>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-muted">
                      این رسید جهت نمایش فرآیند واقعی نوبت‌دهی در نسخه دمو صادر
                      شده و داخل مرورگر شما ذخیره است.
                    </p>

                    <div className="mx-auto mt-6 flex max-w-sm items-center justify-between gap-3 rounded-2xl border border-ice-strong bg-ice px-5 py-4">
                      <div className="text-right">
                        <span className="block text-[11px] font-medium text-muted">
                          کد رهگیری دمو
                        </span>
                        <span
                          dir="ltr"
                          className="mt-0.5 block text-xl font-bold tracking-wider text-navy"
                        >
                          {latestBooking.trackingCode}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyCode}
                        className="inline-flex items-center gap-1.5 rounded-full border border-navy/15 bg-white px-4 py-2 text-xs font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
                      >
                        {copiedCode ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            کپی شد
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            کپی کد
                          </>
                        )}
                      </button>
                    </div>

                    <dl className="mx-auto mt-7 grid max-w-lg gap-4 rounded-2xl border border-sand/80 bg-travertine p-5 text-right text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-xs text-muted">نام مراجع</dt>
                        <dd className="mt-1 font-semibold text-navy">
                          {latestBooking.fullName}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-muted">شماره تماس</dt>
                        <dd
                          dir="ltr"
                          className="mt-1 text-right font-semibold text-navy"
                        >
                          {toPersianDigits(latestBooking.phone)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-muted">خدمت انتخابی</dt>
                        <dd className="mt-1 font-semibold text-navy">
                          {latestBooking.serviceTitle}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-muted">پزشک / کارشناس</dt>
                        <dd className="mt-1 font-semibold text-navy">
                          {latestBooking.doctorName}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-muted">تاریخ</dt>
                        <dd className="mt-1 font-semibold text-navy">
                          {formatJalaliFull(latestBooking.isoDate)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-muted">ساعت و بیمه</dt>
                        <dd className="mt-1 font-semibold text-navy">
                          <span dir="ltr">
                            {toPersianDigits(latestBooking.timeSlot)}
                          </span>{" "}
                          — {latestBooking.insurance}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3 print:hidden">
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="inline-flex items-center gap-2 rounded-full border border-sand bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-travertine"
                      >
                        <Printer className="h-4 w-4" aria-hidden="true" />
                        چاپ رسید
                      </button>
                      <button
                        type="button"
                        onClick={() => setMode("lookup")}
                        className="inline-flex items-center gap-2 rounded-full border border-steel/30 bg-ice px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-steel"
                      >
                        <FileText className="h-4 w-4 text-steel" aria-hidden="true" />
                        مدیریت نوبت‌های من
                      </button>
                      <button
                        type="button"
                        onClick={resetForNewBooking}
                        className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-steel"
                      >
                        ثبت نوبت جدید
                      </button>
                    </div>

                    <p className="mt-6 text-xs text-muted print:hidden">
                      <Link
                        href="/"
                        className="font-semibold text-steel underline underline-offset-4 hover:text-navy"
                      >
                        بازگشت به صفحه اصلی
                      </Link>
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* سایدبار خلاصه زنده در مراحل ۱ تا ۳ */}
            {step < 4 && (
              <div className="lg:col-span-4">
                <BookingSummaryCard
                  service={selectedService}
                  doctor={selectedDoctor}
                  selectedDate={selectedDate}
                  selectedSlot={selectedSlot}
                />
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}