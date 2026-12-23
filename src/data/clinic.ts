export type ServiceIconKey =
  | "eye"
  | "sparkles"
  | "scanEye"
  | "shieldCheck"
  | "baby"
  | "glasses";

export interface ClinicService {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  durationMinutes: number;
  icon: ServiceIconKey;
  highlights: string[];
  featured?: boolean;
}

export interface Doctor {
  id: string;
  name: string;
  role: string;
  specialty: string;
  medicalCode: string;
  experienceYears: number;
  education: string;
  bio: string;
  image: string | null;
  availableDays: string[];
}

export interface DiagnosticDevice {
  id: string;
  name: string;
  englishName: string;
  purpose: string;
  benefit: string;
}

export interface Testimonial {
  id: string;
  patientName: string;
  service: string;
  quote: string;
  rating: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  brandName: "بینا استودیو",
  fullName: "کلینیک تخصصی چشم‌پزشکی بینا استودیو",
  englishName: "Bina Studio Eye Clinic",
  tagline: "دقت پزشکی، آرامش یک فضای مدرن",
  description:
    "کلینیک تخصصی چشم‌پزشکی و اپتومتری بینا استودیو؛ معاینه جامع چشم، جراحی‌های لیزیک و فمتولیزیک، تشخیص شبکیه با تجهیزات دیجیتال و نوبت‌دهی آنلاین.",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://mhdi-bghaei.github.io/bina-studio"
  ).replace(/\/$/, ""),
  isDemo: true,
  announcement: "طرف قرارداد بیمه‌های پایه و تکمیلی  |  دریافت نوبت آنلاین بدون انتظار",
  phoneDisplay: "۰۲۱-۹۱۰۰۰۰۰۰",
  phoneHref: "tel:02191000000",
  emergencyDisplay: "۰۹۱۲-۰۰۰-۰۰۰۰",
  email: "info@bina-studio-demo.ir",
  address: "تهران، خیابان فرشته، پلاک ۴۲، طبقه سوم (نشانی نمایشی)",
  workingHours: [
    { days: "شنبه تا چهارشنبه", hours: "۹:۰۰ تا ۲۰:۰۰" },
    { days: "پنج‌شنبه‌ها", hours: "۹:۰۰ تا ۱۴:۰۰" },
    { days: "جمعه‌ها و ایام تعطیل", hours: "تعطیل" },
  ],
  coordinates: {
    lat: 35.7892,
    lng: 51.4215,
  },
  mapLinks: {
    neshan: "https://neshan.org/maps/@35.7892,51.4215,16z",
    balad: "https://balad.ir/maps?lat=35.7892&lng=51.4215&zoom=16",
  },
};

export const NAV_LINKS = [
  { href: "/", label: "صفحه اصلی" },
  { href: "/services/", label: "خدمات تخصصی" },
  { href: "/doctors/", label: "پزشکان و تجهیزات" },
  { href: "/contact/", label: "تماس و دسترسی" },
];

export const SERVICES: ClinicService[] = [
  {
    id: "comprehensive-exam",
    slug: "comprehensive-exam",
    title: "معاینه جامع چشم و سنجش بینایی",
    shortTitle: "معاینه جامع چشم",
    summary: "بررسی دقیق فشار چشم، قرنیه، عدسی و شبکیه با دستگاه‌های دیجیتال.",
    description:
      "در هر جلسه معاینه جامع، سلامت کامل بخش‌های قدامی و خلفی چشم با اسلیت‌لمپ دیجیتال ارزیابی می‌شود تا مشکلاتی مانند خشکی چشم، آب سیاه یا تغییرات شبکیه در مراحل اولیه شناسایی شوند.",
    durationMinutes: 30,
    icon: "eye",
    featured: true,
    highlights: [
      "تعیین دقیق نمره عینک و استیگماتیسم",
      "سنجش غیرتماسی فشار داخل چشم",
      "چکاپ سالانه سلامت شبکیه و عصب بینایی",
    ],
  },
  {
    id: "refractive-surgery",
    slug: "refractive-surgery",
    title: "جراحی اصلاح عیوب انکساری (فمتولیزیک و PRK)",
    shortTitle: "لیزیک و فمتولیزیک",
    summary: "مشاوره تخصصی و بررسی ضخامت قرنیه برای خداحافظی ایمن با عینک.",
    description:
      "انتخاب روش اصلاح بینایی بر اساس نتایج دقیق توپوگرافی و پنتاکم انجام می‌شود تا بهترین کیفیت دید شبانه و کمترین دوران نقاهت برای هر مراجعه‌کننده فراهم گردد.",
    durationMinutes: 45,
    icon: "sparkles",
    featured: true,
    highlights: [
      "تصویربرداری دقیق قرنیه قبل از عمل",
      "مقایسه تخصصی فمتولیزیک، اسمایل و PRK",
      "پایش منظم پس از عمل تا تثبیت کامل دید",
    ],
  },
  {
    id: "retina-glaucoma",
    slug: "retina-glaucoma",
    title: "تشخیص و پایش شبکیه و گلوکوم",
    shortTitle: "شبکیه و گلوکوم",
    summary: "تصویربرداری مقطعی OCT برای کنترل دیابت، آب سیاه و سلامت عصب.",
    description:
      "بیماری‌های شبکیه و آب سیاه اغلب بدون علائم اولیه پیشروی می‌کنند. استفاده از تصویربرداری OCT با وضوح بالا امکان تشخیص زودهنگام و کنترل هدفمند را فراهم می‌سازد.",
    durationMinutes: 35,
    icon: "scanEye",
    featured: true,
    highlights: [
      "اسکن مقطعی OCT با وضوح میکرومتری",
      "پایش تخصصی رتینوپاتی دیابتی",
      "کنترل دوره‌ای فشار چشم و میدان بینایی",
    ],
  },
  {
    id: "cataract-lens",
    slug: "cataract-lens",
    title: "جراحی آب مروارید و انتخاب لنز داخل چشمی",
    shortTitle: "آب مروارید",
    summary: "جراحی مدرن با برش میکروسکوپی و لنزهای تک‌کانونی و چندکانونی.",
    description:
      "پس از بیومتری دقیق چشم، مناسب‌ترین لنز داخل چشمی بر اساس سبک زندگی بیمار (رانندگی شبانه، مطالعه یا استفاده از نمایشگرها) انتخاب و با تکنیک فیکوامولسیفیکیشن جایگذاری می‌شود.",
    durationMinutes: 40,
    icon: "shieldCheck",
    featured: true,
    highlights: [
      "اندازه‌گیری لیزری لنز داخل چشمی",
      "مشاوره لنزهای توریک و چندکانونی",
      "ترخیص همان‌روز با مراقبت‌های دقیق",
    ],
  },
  {
    id: "pediatric-eye",
    slug: "pediatric-eye",
    title: "چشم‌پزشکی کودکان و درمان تنبلی چشم",
    shortTitle: "چشم‌پزشکی کودکان",
    summary: "معاینه بدون استرس برای غربالگری دید و کنترل انحراف چشم کودکان.",
    description:
      "تشخیص زودهنگام تنبلی چشم (آمبلیوپی) و عیوب انکساری در سنین پیش‌دبستانی نقش حیاتی در رشد بینایی کودک دارد. معاینات در فضایی آرام و متناسب با سن کودک انجام می‌شوند.",
    durationMinutes: 30,
    icon: "baby",
    highlights: [
      "غربالگری سنین ۳ تا ۷ سال",
      "برنامه درمانی تدریجی برای تنبلی چشم",
      "پایش دوره‌ای انحرافات چشمی",
    ],
  },
  {
    id: "optometry-consult",
    slug: "optometry-consult",
    title: "واحد اپتومتری و مشاوره لنز و عینک طبی",
    shortTitle: "اپتومتری و لنز تخصصی",
    summary: "تجویز دقیق عدسی‌های تدریجی، محافظ نور آبی و لنزهای تماسی تنفس‌پذیر.",
    description:
      "در واحد اپتومتری بینا استودیو، پس از اندازه‌گیری دقیق فاصله مردمک و بررسی انحنای قرنیه، عدسی مناسب یا لنز تماسی طبی برای راحتی طولانی‌مدت در محیط کار و زندگی روزمره پیشنهاد می‌شود.",
    durationMinutes: 25,
    icon: "glasses",
    highlights: [
      "تنظیم تخصصی لنزهای تماسی نرم و هارد",
      "مشاوره انتخاب فریم متناسب با فرم صورت و نمره چشم",
      "ارزیابی دقیق عینک‌های مطالعه و تدریجی (پروگرسیو)",
    ],
  },
];

export const DOCTORS: Doctor[] = [
  {
    id: "dr-kamran-farhadi",
    name: "دکتر کامران فرهادی",
    role: "مؤسس و جراح فوق‌تخصص قرنیه",
    specialty: "فوق‌تخصص قرنیه، لیزیک و جراحی آب مروارید",
    medicalCode: "۱۲۳۴۵۶ (نمایشی)",
    experienceYears: 18,
    education: "بورد تخصصی چشم‌پزشکی، فلوشیپ جراحی قرنیه و لیزر",
    bio: "تمرکز اصلی ایشان بر جراحی‌های کم‌تهاجمی اصلاح عیوب انکساری و مشاوره دقیق پیش از عمل برای انتخاب ایمن‌ترین روش درمان برای هر بیمار است.",
    image: "/images/doctor-lead.webp",
    availableDays: ["شنبه", "دوشنبه", "چهارشنبه"],
  },
  {
    id: "dr-maryam-rad",
    name: "دکتر مریم راد",
    role: "متخصص شبکیه و بیماری‌های زجاجیه",
    specialty: "پایش رتینوپاتی دیابتی، OCT و لیزر شبکیه",
    medicalCode: "۱۲۳۴۵۷ (نمایشی)",
    experienceYears: 12,
    education: "بورد تخصصی چشم‌پزشکی، فلوشیپ ویتره و رتین",
    bio: "ارزیابی دقیق بیماری‌های شبکیه و عصب بینایی با تکیه بر تصویربرداری‌های دوره‌ای و ارائه برنامه مراقبتی روشن و قابل پیگیری برای بیماران.",
    image: null,
    availableDays: ["یکشنبه", "سه‌شنبه"],
  },
  {
    id: "ali-shafiei-opt",
    name: "مهندس علی شفیعی",
    role: "اپتومتریست و مسئول واحد لنزهای تخصصی",
    specialty: "اپتومتری کلینیکی، چشم کودکان و لنز تماسی",
    medicalCode: "۱۲۳۴۵۸ (نمایشی)",
    experienceYears: 10,
    education: "کارشناسی ارشد بینایی‌سنجی",
    bio: "تخصص در سنجش دقیق انکساری، تجویز عدسی‌های تدریجی و تنظیم لنزهای تماسی طبی با حداکثر آسایش چشمی برای استفاده‌کنندگان از نمایشگرها.",
    image: null,
    availableDays: ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنج‌شنبه"],
  },
];

export const DIAGNOSTIC_DEVICES: DiagnosticDevice[] = [
  {
    id: "slit-lamp",
    name: "اسلیت‌لمپ دیجیتال تصویربردار",
    englishName: "Digital Slit-Lamp",
    purpose: "معاینه لایه‌به‌لایه قرنیه، عنبیه و عدسی چشم با بزرگنمایی بالا.",
    benefit: "ثبت تصویری وضعیت چشم و مقایسه دقیق روند درمان در مراجعات بعدی.",
  },
  {
    id: "oct",
    name: "اسکنر مقطعی شبکیه",
    englishName: "Spectral-Domain OCT",
    purpose: "تصویربرداری غیرتماسی و بدون درد از لایه‌های عمقی شبکیه و عصب بینایی.",
    benefit: "تشخیص زودهنگام آسیب‌های دیابتی و آب سیاه پیش از افت دید.",
  },
  {
    id: "topography",
    name: "توپوگرافی و پنتاکم قرنیه",
    englishName: "Corneal Tomography",
    purpose: "نقشه‌برداری سه‌بعدی از ضخامت، انحنا و سلامت سطح قرنیه.",
    benefit: "اطمینان کامل از صلاحیت بیمار پیش از جراحی‌های لیزیک و فمتولیزیک.",
  },
];

export const INSURANCES = [
  "تأمین اجتماعی",
  "بیمه سلامت",
  "بیمه دی",
  "بیمه آسیا",
  "بیمه البرز",
  "بیمه دانا",
];

export const TRUST_BADGES = [
  { title: "نوبت‌دهی آنلاین", subtitle: "انتخاب سریع روز و ساعت" },
  { title: "پذیرش بیمه‌ها", subtitle: "بیمه‌های پایه و تکمیلی" },
  { title: "دسترسی آسان", subtitle: "مسیریابی با نشان و بلد" },
  { title: "تیم مجرب", subtitle: "فوق‌تخصص و اپتومتریست" },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "rev-1",
    patientName: "سارا مرادی",
    service: "مشاوره و جراحی فمتولیزیک",
    quote:
      "برخورد تیم بینا استودیو آرام و بسیار حرفه‌ای بود. قبل از عمل تمام مراحل اسکن و نقاهت را با حوصله توضیح دادند و استرس من کاملاً برطرف شد.",
    rating: 5,
  },
  {
    id: "rev-2",
    patientName: "امیرحسین رضایی",
    service: "معاینه جامع چشم",
    quote:
      "نوبت‌دهی آنلاین واقعاً منظم است و بدون معطلی داخل سالن انتظار رفتم سراغ معاینه. فضای کلینیک بیشتر شبیه یک استودیوی معماری آرام است تا مطب خشک.",
    rating: 5,
  },
  {
    id: "rev-3",
    patientName: "مهسا کریمی",
    service: "غربالگری بینایی کودک",
    quote:
      "برای معاینه پسر پنج‌ساله‌ام نگران بودم ولی نحوه برخورد پزشک و اپتومتریست باعث شد کل معاینه با خنده و آرامش کامل انجام شود.",
    rating: 5,
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "برای دریافت نوبت آنلاین در بینا استودیو نیاز به پرداخت بیعانه است؟",
    answer:
      "در این نسخه نمایشی تمام فرآیند نوبت‌دهی و صدور کد رهگیری رایگان و صرفاً جهت تست تجربه کاربری است. در پیاده‌سازی واقعی نیز امکان اتصال به درگاه بانکی یا ثبت رزرو بدون پیش‌پرداخت وجود دارد.",
  },
  {
    question: "پیش از انجام معاینه مشاوره لیزیک چه مدت نباید از لنز تماسی استفاده کرد؟",
    answer:
      "معمولاً توصیه می‌شود قبل از عکسبرداری قرنیه، استفاده از لنزهای تماسی نرم حداقل ۵ تا ۷ روز متوقف شود تا نقشه قرنیه دقیق‌ترین نتیجه را نشان دهد.",
  },
  {
    question: "آیا کلینیک با بیمه‌های پایه و تکمیلی قرارداد دارد؟",
    answer:
      "بله، برای بخش عمده معاینات و خدمات تشخیصی امکان پذیرش یا صدور معرفی‌نامه و فاکتور معتبر جهت ارائه به بیمه‌های تأمین اجتماعی، سلامت و بیمه‌های تکمیلی اصلی فراهم است.",
  },
  {
    question: "مدت‌زمان یک جلسه معاینه جامع چشم چقدر است؟",
    answer:
      "به‌طور معمول حدود ۳۰ تا ۴۵ دقیقه زمان می‌برد. در صورت نیاز به استفاده از قطره گشادکننده مردمک برای بررسی دقیق‌تر شبکیه، ممکن است دید نزدیک برای چند ساعت تار باشد.",
  },
];

export const BOOKING_TIME_SLOTS = [
  "09:30",
  "10:15",
  "11:00",
  "11:45",
  "15:30",
  "16:15",
  "17:00",
  "17:45",
  "18:30",
];