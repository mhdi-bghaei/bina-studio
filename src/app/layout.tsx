import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd, getMedicalClinicSchema } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/data/clinic";

const vazirmatn = localFont({
  src: [
    { path: "./fonts/Vazirmatn-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Vazirmatn-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Vazirmatn-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Vazirmatn-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-vazirmatn",
  display: "swap",
  fallback: ["Tahoma", "Arial", "sans-serif"],
});

export const viewport: Viewport = {
  themeColor: "#0f2744",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_CONFIG.url}/`),
  title: {
    default: `${SITE_CONFIG.fullName} | ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "کلینیک چشم پزشکی",
    "بینا استودیو",
    "نوبت دهی چشم پزشکی",
    "لیزیک و فمتولیزیک",
    "معاینه جامع چشم",
    "اپتومتری",
    "آب مروارید",
  ],
  alternates: { canonical: `${SITE_CONFIG.url}/` },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: SITE_CONFIG.fullName,
    title: `${SITE_CONFIG.fullName} | نوبت‌دهی آنلاین`,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    images: [
      {
        url: `${SITE_CONFIG.url}/images/hero-exam.webp`,
        width: 1200,
        height: 675,
        alt: "معاینه تخصصی چشم با اسلیت‌لمپ در کلینیک بینا استودیو",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.fullName,
    description: SITE_CONFIG.description,
    images: [`${SITE_CONFIG.url}/images/hero-exam.webp`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body className="flex min-h-screen flex-col bg-white font-sans text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          پرش به محتوای اصلی
        </a>
        <JsonLd data={getMedicalClinicSchema()} />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}