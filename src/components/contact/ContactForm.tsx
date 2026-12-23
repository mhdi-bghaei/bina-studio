"use client";

import { useState } from "react";
import { CheckCircle2, RotateCcw, Send } from "lucide-react";
import { isValidIranianMobile } from "@/lib/booking";

const TOPICS = [
  "مشاوره و نوبت‌دهی",
  "سوال درباره جراحی لیزیک و فمتولیزیک",
  "امور بیمه و مدارک پزشکی",
  "انتقاد و پیشنهاد",
];

export function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedData, setSubmittedData] = useState<{
    fullName: string;
    topic: string;
  } | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (fullName.trim().length < 3) {
      nextErrors.fullName = "لطفاً نام و نام خانوادگی خود را وارد کنید.";
    }
    if (!isValidIranianMobile(phone)) {
      nextErrors.phone = "شماره موبایل معتبر نیست (مثال: ۰۹۱۲۳۴۵۶۷۸۹).";
    }
    if (message.trim().length < 10) {
      nextErrors.message = "متن پیام حداقل باید ۱۰ کاراکتر باشد.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmittedData({
      fullName: fullName.trim(),
      topic,
    });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setFullName("");
    setPhone("");
    setTopic(TOPICS[0]);
    setMessage("");
    setErrors({});
  };

  if (submittedData) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-[2rem] border border-sage/35 bg-white p-8 text-center shadow-sm sm:p-10">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-sage/12 text-sage">
          <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
        </div>
        <h2 className="mt-5 text-xl font-bold text-navy sm:text-2xl">
          پیام شما با موفقیت ثبت شد
        </h2>
        <p className="mt-3 max-w-md text-sm leading-7 text-muted">
          ممنون از پیام شما،{" "}
          <span className="font-semibold text-navy">
            {submittedData.fullName}
          </span>
          . درخواست شما در موضوع «{submittedData.topic}» در این نسخه نمایشی ثبت
          شد؛ در پیاده‌سازی واقعی این فرم به ایمیل یا پنل پذیرش متصل می‌شود.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-steel"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          ارسال پیام جدید
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[2rem] border border-sand bg-white p-6 shadow-sm sm:p-8"
    >
      <h2 className="text-xl font-bold text-navy">ارسال پیام به پذیرش</h2>
      <p className="mt-1.5 text-xs leading-6 text-muted sm:text-sm">
        برای طرح سوالات غیرفوری یا درخواست تماس کارشناسان، فرم زیر را پر کنید
        (فرم در نسخه دمو بدون ارسال به سرور عمل می‌کند).
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-fullname"
            className="block text-sm font-semibold text-navy"
          >
            نام و نام خانوادگی <span className="text-rose-600">*</span>
          </label>
          <input
            id="contact-fullname"
            type="text"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (errors.fullName)
                setErrors((prev) => ({ ...prev, fullName: "" }));
            }}
            placeholder="مثال: امیرحسین رضایی"
            className="mt-2 w-full rounded-2xl border border-sand bg-travertine/55 px-4 py-3 text-sm text-navy placeholder:text-muted/60 focus:border-steel focus:bg-white focus:outline-none focus:ring-2 focus:ring-steel/20"
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs font-medium text-rose-700">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-semibold text-navy"
          >
            شماره موبایل <span className="text-rose-600">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            inputMode="tel"
            dir="ltr"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: "" }));
            }}
            placeholder="09123456789"
            className="mt-2 w-full rounded-2xl border border-sand bg-travertine/55 px-4 py-3 text-left text-sm text-navy placeholder:text-muted/60 focus:border-steel focus:bg-white focus:outline-none focus:ring-2 focus:ring-steel/20"
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs font-medium text-rose-700">
              {errors.phone}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="contact-topic"
            className="block text-sm font-semibold text-navy"
          >
            موضوع پیام
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-sand bg-travertine/55 px-4 py-3 text-sm text-navy focus:border-steel focus:bg-white focus:outline-none focus:ring-2 focus:ring-steel/20"
          >
            {TOPICS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="contact-message"
            className="block text-sm font-semibold text-navy"
          >
            متن پیام <span className="text-rose-600">*</span>
          </label>
          <textarea
            id="contact-message"
            rows={5}
            maxLength={500}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (errors.message)
                setErrors((prev) => ({ ...prev, message: "" }));
            }}
            placeholder="سوال یا درخواست خود را کوتاه و روشن بنویسید..."
            className="mt-2 w-full resize-none rounded-2xl border border-sand bg-travertine/55 px-4 py-3 text-sm leading-7 text-navy placeholder:text-muted/60 focus:border-steel focus:bg-white focus:outline-none focus:ring-2 focus:ring-steel/20"
          />
          {errors.message && (
            <p className="mt-1.5 text-xs font-medium text-rose-700">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-steel px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-steel-hover sm:w-auto"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        ارسال پیام (دمو)
      </button>
    </form>
  );
}