export type Lang = "en" | "ar";
export type Segment = "B2C" | "B2B";

export interface BilingualText {
  en: string;
  ar: string;
}

export interface HeroApertureScene {
  id: string;
  index: string;
  label: BilingualText;
  segment: Segment | "ALL";
  image: string;
  imageAlt: BilingualText;
  captionTitle: BilingualText;
  egpTag: BilingualText;
  cairoNote: BilingualText;
}

export interface FinancingSpecialty {
  id: string;
  index: string;
  segment: Segment;
  inReel: boolean;
  title: BilingualText;
  shortLabel: BilingualText;
  egpRange: BilingualText;
  timeline: BilingualText;
  image: string;
  imageAlt: BilingualText;
  cairoReality: BilingualText;
  summary: BilingualText;
  eligibilityHighlight: BilingualText;
  documents: BilingualText[];
}

export interface BuyerPersona {
  id: string;
  number: string;
  segment: Segment;
  title: BilingualText;
  need: BilingualText;
  specialtyId: string;
}

export interface ClarityStage {
  index: string;
  tag: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  deliverable: BilingualText;
  image?: string;
  imageAlt?: BilingualText;
}

export interface ServicePillar {
  index: string;
  title: BilingualText;
  summary: BilingualText;
  outcome: BilingualText;
}

export interface FaqItem {
  question: BilingualText;
  answer: BilingualText;
}

export interface DeskContact {
  id: string;
  role: BilingualText;
  person?: BilingualText;
  email: string;
  scope: BilingualText;
}

export const SITE_EMAILS: DeskContact[] = [
  {
    id: "general",
    role: { en: "Client Advisory & Dossier Desk", ar: "مكتب الاستشارات وتجهيز الملفات" },
    email: "info@moneymakerseg.com",
    scope: {
      en: "Individual (B2C) and corporate (B2B) financing inquiries, initial diagnostics, and fee scope.",
      ar: "استفسارات تمويل الأفراد والشركات، الفحص المبدئي للملف، وتوضيح نطاق الأتعاب.",
    },
  },
  {
    id: "leadership",
    role: { en: "Executive & Corporate Structuring", ar: "الإدارة التنفيذية وهيكلة الشركات" },
    person: { en: "Mahmoud Mansour", ar: "محمود منصور" },
    email: "m.mansour@moneymakerseg.com",
    scope: {
      en: "High-value B2B credit structuring, strategic institutional partnerships, and escalations.",
      ar: "هيكلة التسهيلات الائتمانية الكبرى للشركات والشراكات المصرفية والمؤسسية.",
    },
  },
  {
    id: "careers",
    role: { en: "Talent & Advisory Careers", ar: "الموارد البشرية والانضمام للفريق" },
    email: "hr@moneymakerseg.com",
    scope: {
      en: "Credit analysts, banking relationship specialists, and Cairo file-coordination roles.",
      ar: "محللو الائتمان، أخصائيو العلاقات المصرفية، وفريق تنسيق ملفات القاهرة.",
    },
  },
];

export const HERO_SCENES: HeroApertureScene[] = [
  {
    id: "cairo-portal",
    index: "01",
    label: { en: "01 Cairo Portal", ar: "٠١ بوابة القاهرة" },
    segment: "ALL",
    image: "/images/atelier-arch-hero.jpg",
    imageAlt: {
      en: "Monumental travertine and obsidian-gold archway framing the Cairo skyline at twilight",
      ar: "قوس معماري من الترافرتين والأوبسيديان الذهبي يطل على أفق القاهرة وقت الغروب",
    },
    captionTitle: { en: "B2C & B2B Cairo Advisory", ar: "استشارات تمويل الأفراد والشركات" },
    egpTag: { en: "EGP 100K – 50M+", ar: "١٠٠ ألف – ٥٠ مليون+ ج.م" },
    cairoNote: {
      en: "Independent dossier architecture across licensed Egyptian banks.",
      ar: "تنظيم وهيكلة الملفات البنكية باستقلالية أمام البنوك المرخصة في مصر.",
    },
  },
  {
    id: "auto-b2c",
    index: "02",
    label: { en: "02 Auto B2C", ar: "٠٢ تمويل السيارات" },
    segment: "B2C",
    image: "/images/flux-auto-tunnel.jpg",
    imageAlt: {
      en: "Sleek executive automobile gliding through a warm lit architectural tunnel",
      ar: "سيارة حديثة داخل نفق معماري بإضاءة دافئة",
    },
    captionTitle: { en: "Auto & Luxury Car Financing", ar: "تمويل السيارات الجديدة والفاخرة" },
    egpTag: { en: "EGP 300K – 4M", ar: "٣٠٠ ألف – ٤ ملايين ج.م" },
    cairoNote: {
      en: "Aligned down-payment & dealer pro-forma review within CBE DBR rules.",
      ar: "مراجعة عرض السعر والدفعة المقدمة بما يتوافق مع حدود عبء الدين.",
    },
  },
  {
    id: "corporate-hq",
    index: "03",
    label: { en: "03 Corporate HQ", ar: "٠٣ توسع الشركات" },
    segment: "B2B",
    image: "/images/flux-cairo-hq.jpg",
    imageAlt: {
      en: "Contemporary Cairo corporate headquarters illuminated in warm evening light",
      ar: "مقر شركة حديث في القاهرة بإضاءة مسائية دافئة",
    },
    captionTitle: { en: "Corporate & SME Expansion", ar: "توسع الشركات والمشروعات المتوسطة" },
    egpTag: { en: "EGP 1M – 40M+", ar: "١ مليون – ٤٠ مليون+ ج.م" },
    cairoNote: {
      en: "Audited statements, cash-flow models, and bank-committee readiness.",
      ar: "قوائم مالية معتمدة وتدفقات نقدية جاهزة للجان الائتمان البنكية.",
    },
  },
  {
    id: "fleet-b2b",
    index: "04",
    label: { en: "04 Fleet B2B", ar: "٠٤ الأساطيل التجارية" },
    segment: "B2B",
    image: "/images/atelier-b2b-fleet.jpg",
    imageAlt: {
      en: "New Cairo dusk logistics headquarters lined with obsidian and slate commercial vans",
      ar: "مقر لوجستي في القاهرة الجديدة مع أسطول مركبات تجارية عند الغسق",
    },
    captionTitle: { en: "Commercial Fleet & Logistics", ar: "تمويل الأساطيل والمركبات التجارية" },
    egpTag: { en: "EGP 1.5M – 30M+", ar: "١.٥ مليون – ٣٠ مليون+ ج.م" },
    cairoNote: {
      en: "Structured multi-vehicle asset dossiers for distribution & logistics operators.",
      ar: "ملفات تمويل متعددة المركبات لشركات التوزيع والخدمات اللوجستية.",
    },
  },
];

export const SPECIALTIES: FinancingSpecialty[] = [
  {
    id: "auto-financing",
    index: "01",
    segment: "B2C",
    inReel: true,
    title: { en: "Auto & Luxury Car Financing", ar: "تمويل السيارات الجديدة والفاخرة" },
    shortLabel: { en: "Auto B2C", ar: "تمويل سيارات" },
    egpRange: { en: "EGP 300K – 4M", ar: "٣٠٠ ألف – ٤ ملايين ج.م" },
    timeline: { en: "5 – 12 Business Days", ar: "٥ – ١٢ يوم عمل" },
    image: "/images/flux-auto-tunnel.jpg",
    imageAlt: {
      en: "Executive automobile inside a sculptural dark stone and bronze tunnel",
      ar: "سيارة حديثة داخل ممر معماري داكن بإضاءة برونزية",
    },
    cairoReality: {
      en: "Dealer pro-formas expire quickly — a complete DBR-checked file prevents showroom re-pricing.",
      ar: "عروض أسعار المعارض تتغير سريعاً — الملف المكتمل يحميك من تأخير الموافقة وتغير السعر.",
    },
    summary: {
      en: "Structured bank auto-loan preparation for salaried professionals, business owners, and self-employed Cairo buyers targeting new or pre-owned authorized vehicles.",
      ar: "تجهيز متكامل لملفات قروض السيارات للموظفين وأصحاب المهن الحرة والشركات عبر البرامج البنكية المناسبة في مصر.",
    },
    eligibilityHighlight: {
      en: "Checks total monthly obligations against Central Bank of Egypt (~50% DBR) thresholds before bank submission.",
      ar: "فحص دقيق لنسبة عبء الدين الشهرية وفق ضوابط البنك المركزي المصري قبل التقديم.",
    },
    documents: [
      { en: "Valid Egyptian National ID", ar: "بطاقة رقم قومي مصرية سارية" },
      { en: "Recent HR salary certificate or CPA income proof", ar: "خطاب مفردات مرتب حديث أو شهادة دخل من محاسب قانوني" },
      { en: "6-month stamped bank statement", ar: "كشف حساب بنكي مختوم لآخر ٦ أشهر" },
      { en: "Recent utility bill (electricity, gas, or landline)", ar: "إيصال مرافق حديث (كهرباء أو غاز أو تليفون أرضي)" },
      { en: "Official showroom / dealer vehicle price quotation", ar: "عرض سعر رسمي للسيارة من الوكيل أو المعرض" },
    ],
  },
  {
    id: "home-mortgage",
    index: "02",
    segment: "B2C",
    inReel: true,
    title: { en: "Home Mortgage & Finishing", ar: "التمويل العقاري وتشطيب الوحدات" },
    shortLabel: { en: "Mortgage & Finishing", ar: "تمويل عقاري" },
    egpRange: { en: "EGP 800K – 15M", ar: "٨٠٠ ألف – ١٥ مليون ج.م" },
    timeline: { en: "2 – 5 Weeks", ar: "٢ – ٥ أسابيع" },
    image: "/images/flux-penthouse-mortgage.jpg",
    imageAlt: {
      en: "Warm twilight Cairo residence interior overlooking city lights",
      ar: "وحدة سكنية فاخرة في القاهرة بإطلالة مسائية دافئة",
    },
    cairoReality: {
      en: "Unit registrability, developer chain of title, and appraisal timing make or break mortgage timelines.",
      ar: "قابلية الوحدة للتسجيل وسلامة تسلسل الملكية والتقييم العقاري هي أساس سرعة الموافقة.",
    },
    summary: {
      en: "End-to-end dossier organization for primary residential purchase, home finishing programs, or structured liquidity backed by owned Cairo residential units.",
      ar: "تنظيم شامل لملفات شراء الوحدات السكنية، برامج التشطيب، أو السيولة المضمونة بالوحدات السكنية المملوكة.",
    },
    eligibilityHighlight: {
      en: "Pre-screens legal ownership chain and realistic bank valuation criteria ahead of appraisal fees.",
      ar: "مراجعة مسبقة لمستندات ملكية الوحدة ومعايير التقييم البنكي قبل سداد رسوم التقييم.",
    },
    documents: [
      { en: "Valid National ID & recent utility bill", ar: "بطاقة رقم قومي سارية وإيصال مرافق حديث" },
      { en: "Verified income proof + 6–12 months bank statements", ar: "إثبات دخل معتمد + كشف حساب بنكي لآخر ٦ إلى ١٢ شهراً" },
      { en: "Property contract / developer allocation & payment schedule", ar: "عقد ملكية الوحدة أو خطاب التخصيص وجدول الأقساط" },
      { en: "Building permit / unit registration chain documents", ar: "رخصة البناء ومستندات تسلسل ملكية الوحدة" },
      { en: "Finishing bill of quantities (for finishing tracks)", ar: "مقايسة التشطيب المعتمدة (لبرامج التمويل العقاري والتشطيب)" },
    ],
  },
  {
    id: "corporate-sme-expansion",
    index: "03",
    segment: "B2B",
    inReel: true,
    title: { en: "Corporate & SME Expansion", ar: "توسع الشركات والمشروعات المتوسطة" },
    shortLabel: { en: "SME Expansion", ar: "توسع الشركات" },
    egpRange: { en: "EGP 1M – 40M+", ar: "١ مليون – ٤٠ مليون+ ج.م" },
    timeline: { en: "3 – 6 Weeks", ar: "٣ – ٦ أسابيع" },
    image: "/images/flux-cairo-hq.jpg",
    imageAlt: {
      en: "Architectural corporate headquarters building in Cairo at evening",
      ar: "مبنى مقر إداري حديث للشركات في القاهرة",
    },
    cairoReality: {
      en: "Credit committees inspect 3-year margins, tax compliance, and contract backlog — never rough pitch decks.",
      ar: "لجان الائتمان تراجع القوائم المالية والوضع الضريبي وعقود التشغيل بدقة — وليس العروض الإنشائية.",
    },
    summary: {
      en: "Bank-ready credit dossiers for established Egyptian companies opening new branches, scaling operations, or onboarding major commercial contracts.",
      ar: "إعداد ملفات ائتمان احترافية للشركات المصرية الراغبة في فتح فروع جديدة أو توسيع نطاق التعاقدات والتشغيل.",
    },
    eligibilityHighlight: {
      en: "Aligns CBE SME definitions, audited financials, and realistic repayment covenants with suitable corporate desks.",
      ar: "مواءمة تعريفات المشروعات الصغيرة والمتوسطة والقوائم المعتمدة مع إدارات ائتمان الشركات المناسبة.",
    },
    documents: [
      { en: "Recent Commercial Register extract (< 3 months)", ar: "مستخرج حديث من السجل التجاري (أقل من ٣ أشهر)" },
      { en: "Valid Tax Card & tax status certificate", ar: "البطاقة الضريبية السارية وشهادة الموقف الضريبي" },
      { en: "Last 2–3 years audited financial statements + current trial balance", ar: "قوائم مالية معتمدة لآخر سنتين أو ٣ سنوات + ميزان مراجعة حديث" },
      { en: "12-month corporate bank statements across active accounts", ar: "كشف حساب بنكي للشركة لآخر ١٢ شهراً عبر الحسابات النشطة" },
      { en: "Articles of Association & authorized signatories IDs", ar: "عقد تأسيس الشركة وبطاقات أصحاب حق التوقيع" },
    ],
  },
  {
    id: "commercial-fleet",
    index: "04",
    segment: "B2B",
    inReel: true,
    title: { en: "Commercial Fleet & Logistics", ar: "تمويل الأساطيل والمركبات التجارية" },
    shortLabel: { en: "Commercial Fleet", ar: "الأساطيل التجارية" },
    egpRange: { en: "EGP 1.5M – 30M+", ar: "١.٥ مليون – ٣٠ مليون+ ج.م" },
    timeline: { en: "2 – 4 Weeks", ar: "٢ – ٤ أسابيع" },
    image: "/images/atelier-b2b-fleet.jpg",
    imageAlt: {
      en: "Commercial vans and executive corporate vehicles parked at a New Cairo logistics depot",
      ar: "أسطول مركبات تجارية وإدارية أمام مركز لوجستي في القاهرة الجديدة",
    },
    cairoReality: {
      en: "Fleet facilities succeed when vehicle depreciation schedules match active distribution contracts.",
      ar: "ينجح تمويل الأساطيل عند ربط جدول السداد بعقود التوزيع والتشغيل الفعلية للشركة.",
    },
    summary: {
      en: "Asset-backed multi-vehicle financing files for FMCG distributors, pharma logistics, corporate transport, and service fleets across Egypt.",
      ar: "هيكلة ملفات تمويل متعددة المركبات لشركات التوزيع واللوجستيات والأدوية والنقل المؤسسي في مصر.",
    },
    eligibilityHighlight: {
      en: "Organizes dealer fleet quotations, insurance terms, and operating cash-flow coverage into one clean package.",
      ar: "تجميع عروض الوكلاء وشروط التأمين وتدفقات التشغيل في ملف ائتماني موحد.",
    },
    documents: [
      { en: "Updated Commercial Register & valid Tax Card", ar: "سجل تجاري حديث وبطاقة ضريبية سارية" },
      { en: "Audited financial statements & 12-month corporate bank statements", ar: "القوائم المالية المعتمدة وكشف حساب بنكي لآخر ١٢ شهراً" },
      { en: "Fleet price quotations from authorized dealers", ar: "عروض أسعار رسمية للأسطول من الوكلاء المعتمدين" },
      { en: "Active client logistics / distribution agreements", ar: "نسخ من عقود التوزيع أو النقل السارية مع العملاء" },
      { en: "Existing fleet schedule & insurance overview", ar: "بيان بالأسطول الحالي والتزاماته التأمينية" },
    ],
  },
  {
    id: "medical-industrial-capex",
    index: "05",
    segment: "B2B",
    inReel: true,
    title: { en: "Medical, Lab & Industrial Capex", ar: "تجهيز المراكز الطبية والمعامل" },
    shortLabel: { en: "MedTech & Capex", ar: "تجهيزات طبية" },
    egpRange: { en: "EGP 2M – 40M+", ar: "٢ مليون – ٤٠ مليون+ ج.م" },
    timeline: { en: "3 – 6 Weeks", ar: "٣ – ٦ أسابيع" },
    image: "/images/flux-medtech-lab.jpg",
    imageAlt: {
      en: "Modern diagnostic medical laboratory equipped with precision imaging systems",
      ar: "معمل ومركز تشخيص طبي حديث مجهز بأجهزة دقيقة",
    },
    cairoReality: {
      en: "Egyptian banks treat syndicate-licensed clinics, labs, and diagnostic centers under dedicated medical-equipment programs.",
      ar: "تخصص البنوك المصرية برامج مميزة للعيادات والمعامل والمراكز الطبية المرخصة بشروط فنية محددة.",
    },
    summary: {
      en: "Specialized dossier preparation for diagnostic centers, private hospitals, dental chains, and medical labs financing high-value clinical equipment.",
      ar: "تجهيز متخصص لملفات تمويل الأجهزة الطبية والتشخيصية للمستشفيات الخاصة والمعامل وسلاسل العيادات.",
    },
    eligibilityHighlight: {
      en: "Combines Ministry of Health / Syndicate licensing, vendor maintenance warranties, and patient-flow projections.",
      ar: "دمج تراخيص الصحة والنقابة مع ضمانات الوكيل وتوقعات الإيرادات التشغيلية.",
    },
    documents: [
      { en: "Ministry of Health / Syndicate clinic or lab license", ar: "ترخيص وزارة الصحة أو النقابة للمركز الطبي أو المعمل" },
      { en: "Commercial Register, Tax Card & professional union ID", ar: "السجل التجاري والبطاقة الضريبية وكارنيه النقابة" },
      { en: "Supplier equipment pro-forma invoice & maintenance spec", ar: "عرض سعر الجهاز الطبي من الوكيل المعتمد وشهادة الضمان والصيانة" },
      { en: "12-month bank statements & recent financial statements", ar: "كشف حساب بنكي لآخر ١٢ شهراً وآخر قوائم مالية" },
      { en: "Premises lease or ownership deed", ar: "عقد إيجار أو تمليك مقر المركز الطبي" },
    ],
  },
  {
    id: "trade-working-capital",
    index: "06",
    segment: "B2B",
    inReel: true,
    title: { en: "Suez Trade & Working Capital", ar: "رأس المال العامل وتمويل التجارة" },
    shortLabel: { en: "Working Capital", ar: "رأس مال عامل" },
    egpRange: { en: "EGP 2M – 50M+", ar: "٢ مليون – ٥٠ مليون+ ج.م" },
    timeline: { en: "3 – 6 Weeks", ar: "٣ – ٦ أسابيع" },
    image: "/images/flux-trade-port.jpg",
    imageAlt: {
      en: "Egyptian maritime trade container port illuminated at golden dusk",
      ar: "ميناء تجاري مصري للحاويات بإضاءة غروب ذهبية",
    },
    cairoReality: {
      en: "Collection gaps and supplier credit cycles require revolving working-capital lines — not rigid term loans.",
      ar: "فجوات التحصيل ودورات الموردين تحتاج تسهيلات جاري مدين ورأس مال عامل مرنة وليست قروضاً جامدة.",
    },
    summary: {
      en: "Structured revolving credit lines, receivables bridging, import/export trade facilities, and inventory working-capital dossiers for active Egyptian enterprises.",
      ar: "هيكلة تسهيلات رأس المال العامل، سد فجوات التحصيل، واعتمادات التجارة وتمويل المخزون للشركات المصرية.",
    },
    eligibilityHighlight: {
      en: "Maps receivables aging, inventory turn, and supplier payment days into clear credit-committee language.",
      ar: "تحويل أعمار الديون ودورة المخزون والموردين إلى ملف واضح ومقنع للجنة الائتمان.",
    },
    documents: [
      { en: "Commercial Register, Tax Card & Import/Export Registry (if applicable)", ar: "السجل التجاري والبطاقة الضريبية وسجل المستوردين/المصدرين" },
      { en: "3-year audited financials + receivables & payables aging", ar: "قوائم مالية لآخر ٣ سنوات + بيان أعمار العملاء والموردين" },
      { en: "12-month bank statements showing operational turnover", ar: "كشف حساب بنكي لآخر ١٢ شهراً يوضح حجم التدفقات التشغيلية" },
      { en: "Major buyer contracts or purchase orders", ar: "أبرز عقود العملاء أو أوامر التوريد القائمة" },
      { en: "Existing credit-line & I-Score corporate summary", ar: "ملخص التسهيلات الائتمانية القائمة للشركة" },
    ],
  },
  {
    id: "personal-buyout-self-employed",
    index: "07",
    segment: "B2C",
    inReel: false,
    title: { en: "Personal, Buyout & Self-Employed", ar: "التمويل الشخصي والمهن الحرة وسداد المديونية" },
    shortLabel: { en: "Personal & Buyout", ar: "شخصي ومهن حرة" },
    egpRange: { en: "EGP 100K – 3M", ar: "١٠٠ ألف – ٣ ملايين ج.م" },
    timeline: { en: "4 – 10 Business Days", ar: "٤ – ١٠ أيام عمل" },
    image: "/images/b2c-personal-loan.jpg",
    imageAlt: {
      en: "Calm private Cairo advisory desk reviewing structured personal financing documents",
      ar: "مكتب استشاري هادئ في القاهرة لمراجعة مستندات التمويل الشخصي",
    },
    cairoReality: {
      en: "Existing borrowers and self-employed professionals lose weeks when income proofs or buyout clearance letters are mismatched.",
      ar: "أصحاب المهن الحرة وأصحاب القروض القائمة يهدرون أسابيع بسبب عدم تطابق شهادات الدخل أو خطابات السداد.",
    },
    summary: {
      en: "Tailored retail facilitation for salaried employees, syndicate professionals, credit-card holders with clean i-Score, education financing, and structured loan buyouts/top-ups.",
      ar: "تنظيم ملفات التمويل الشخصي للموظفين وأصحاب المهن الحرة وأصحاب السجل الائتماني الجيد، وبرامج سداد المديونيات والتعليم.",
    },
    eligibilityHighlight: {
      en: "Structures clean buyout/top-up sequences and CPA/syndicate documentation to maximize bank clarity without blind applications.",
      ar: "تنظيم تسلسل سداد المديونية وإثبات دخل المهن الحرة بدقة دون تقديم عشوائي يضر بسجلك الائتماني.",
    },
    documents: [
      { en: "Valid National ID & recent utility bill", ar: "بطاقة رقم قومي سارية وإيصال مرافق حديث" },
      { en: "Salary transfer/HR letter OR Tax Card + Commercial Register / Syndicate ID", ar: "مفردات مرتب أو بطاقة ضريبية وسجل تجاري / كارنيه نقابة" },
      { en: "6-month personal bank statement", ar: "كشف حساب بنكي شخصي لآخر ٦ أشهر" },
      { en: "Active loan / credit card obligation summary (for buyouts/top-ups)", ar: "بيان بالالتزامات أو القروض القائمة (لبرامج الشراء أو الزيادة)" },
    ],
  },
  {
    id: "industrial-machinery-restructuring",
    index: "08",
    segment: "B2B",
    inReel: false,
    title: { en: "Machinery Capex & Debt Restructuring", ar: "تمويل الآلات وإعادة هيكلة الديون" },
    shortLabel: { en: "Machinery & Restructuring", ar: "آلات وإعادة هيكلة" },
    egpRange: { en: "EGP 2M – 45M+", ar: "٢ مليون – ٤٥ مليون+ ج.م" },
    timeline: { en: "4 – 8 Weeks", ar: "٤ – ٨ أسابيع" },
    image: "/images/b2b-machinery-factory.jpg",
    imageAlt: {
      en: "Precision industrial production line inside an Egyptian manufacturing facility",
      ar: "خط إنتاج وآلات صناعية حديثة داخل مصنع مصري",
    },
    cairoReality: {
      en: "Both factory expansion and distressed-debt restructuring depend on defensible cash-flow projections and clean collateral documentation.",
      ar: "سواء لتمويل خطوط الإنتاج أو إعادة هيكلة المديونيات، نجاح الملف يعتمد على تدفقات نقدية واقعية ومستندات دقيقة.",
    },
    summary: {
      en: "Dual industrial & turnaround desk supporting Egyptian factories acquiring new machinery lines AND distressed companies negotiating realistic bank debt-restructuring plans.",
      ar: "مكتب متخصص لتمويل خطوط الإنتاج والآلات الصناعية، وكذلك إعداد خطط إعادة هيكلة الديون الواقعية للشركات المتعثرة.",
    },
    eligibilityHighlight: {
      en: "Reconciles technical vendor specs, industrial registry status, or distressed-debt schedules before facing bank credit review.",
      ar: "تجهيز السجل الصناعي وعروض الموردين أو جداول إعادة الجدولة قبل العرض على إدارات الائتمان.",
    },
    documents: [
      { en: "Industrial Registry / Operating License + Commercial Register", ar: "السجل الصناعي ورخصة التشغيل + السجل التجاري" },
      { en: "Valid Tax Card & audited financial statements", ar: "البطاقة الضريبية السارية والقوائم المالية المعتمدة" },
      { en: "Machinery vendor pro-forma & technical datasheet (for Capex)", ar: "عروض أسعار الآلات والمواصفات الفنية (لتمويل المعدات)" },
      { en: "Full existing bank liability schedule & turnaround cash-flow plan (for Restructuring)", ar: "جدول كامل بالالتزامات البنكية وخطة التدفقات النقدية (لإعادة الهيكلة)" },
    ],
  },
];

export const BUYER_PERSONAS: BuyerPersona[] = [
  // B2C (6 exact personas from briefs/canva-brand.md)
  {
    id: "salaried-employees",
    number: "01",
    segment: "B2C",
    title: { en: "Salaried Employees", ar: "الموظف الدخل الثابت" },
    need: {
      en: "Organizing HR/salary proof, understanding CBE DBR limits, and eliminating repeated branch visits.",
      ar: "تجهيز مفردات المرتب وفهم حدود عبء الدين لتقليل مشاوير الفروع وتوفير وقتك.",
    },
    specialtyId: "personal-buyout-self-employed",
  },
  {
    id: "professionals-self-employed",
    number: "02",
    segment: "B2C",
    title: { en: "Professionals & Self-Employed", ar: "صاحب المهنة أو الشغل الحر" },
    need: {
      en: "Documenting freelance, clinic, engineering, or office income accurately for bank underwriting.",
      ar: "توثيق دخل العيادات والمكاتب والعمل الحر بصورة واضحة ومقبولة للبنوك.",
    },
    specialtyId: "personal-buyout-self-employed",
  },
  {
    id: "credit-card-holders",
    number: "03",
    segment: "B2C",
    title: { en: "Credit Card Holders", ar: "صاحب الكريديت كارد أو التاريخ الائتماني الجيد" },
    need: {
      en: "Leveraging a strong i-Score and clean repayment track record into structured bank financing.",
      ar: "استثمار السجل الائتماني القوي والالتزام في السداد للحصول على خيارات تمويل أنسب.",
    },
    specialtyId: "personal-buyout-self-employed",
  },
  {
    id: "existing-borrowers",
    number: "04",
    segment: "B2C",
    title: { en: "Existing Borrowers (Buyout / Top-Up)", ar: "الشخص اللي عنده قرض قائم ومحتاج تمويل تاني" },
    need: {
      en: "Navigating loan buyouts, top-ups, or secondary facilities safely within CBE 50% DBR rules.",
      ar: "تنظيم شراء المديونية أو زيادة القرض القائم بأمان داخل حدود عبء الدين.",
    },
    specialtyId: "personal-buyout-self-employed",
  },
  {
    id: "property-owners-liquidity",
    number: "05",
    segment: "B2C",
    title: { en: "Property Owners Seeking Liquidity", ar: "مالك الوحدة السكنية اللي محتاج سيولة" },
    need: {
      en: "Unlocking structured bank financing backed by existing Cairo residential ownership documentation.",
      ar: "الحصول على تمويل منظم بضمان أوراق ومستندات الوحدة السكنية المملوكة.",
    },
    specialtyId: "home-mortgage",
  },
  {
    id: "vehicle-education-property-buyers",
    number: "06",
    segment: "B2C",
    title: { en: "Vehicle, Education & Property Buyers", ar: "طالب تمويل سيارة أو تعليم أو شراء عقار" },
    need: {
      en: "Matching car purchases, university tuition, or home finishing directly with the right retail program.",
      ar: "مطابقة هدفك (سيارة أو تعليم أو شراء وتشطيب عقار) مع البرنامج البنكي الأنسب.",
    },
    specialtyId: "auto-financing",
  },
  // B2B (6 exact personas from briefs/canva-brand.md)
  {
    id: "working-capital-companies",
    number: "07",
    segment: "B2B",
    title: { en: "Businesses Seeking Working Capital", ar: "شركة قائمة محتاجة رأس مال عامل" },
    need: {
      en: "Structuring revolving credit and working-capital dossiers for operations, inventory, and payroll.",
      ar: "هيكلة ملفات رأس المال العامل لتمويل التشغيل والمخزون والرواتب بسلاسة.",
    },
    specialtyId: "trade-working-capital",
  },
  {
    id: "machinery-equipment-businesses",
    number: "08",
    segment: "B2B",
    title: { en: "Businesses Financing Machinery & Equipment", ar: "شركة أو مصنع محتاج آلات ومعدات" },
    need: {
      en: "Assembling industrial capex, medical equipment, and commercial fleet files for credit review.",
      ar: "تجهيز ملفات تمويل خطوط الإنتاج والآلات والأساطيل والتجهيزات الطبية للجان الائتمان.",
    },
    specialtyId: "industrial-machinery-restructuring",
  },
  {
    id: "expansion-businesses",
    number: "09",
    segment: "B2B",
    title: { en: "Businesses Planning Expansion", ar: "شركة عايزة تتوسع أو تفتح فرع جديد" },
    need: {
      en: "Preparing growth projections, audited financials, and facility proposals for new branches.",
      ar: "إعداد دراسات التوسع والقوائم المالية المعتمدة لفتح فروع جديدة أو عقود أكبر.",
    },
    specialtyId: "corporate-sme-expansion",
  },
  {
    id: "collection-gap-businesses",
    number: "10",
    segment: "B2B",
    title: { en: "Businesses Facing Collection Gaps", ar: "شركة عندها فجوة تحصيل مؤقتة" },
    need: {
      en: "Bridging receivables timing mismatches with disciplined short-term bank liquidity lines.",
      ar: "سد فجوات التحصيل المؤقتة عبر تسهيلات سيولة قصيرة الأجل مناسبة لدورة العمل.",
    },
    specialtyId: "trade-working-capital",
  },
  {
    id: "distressed-restructuring-businesses",
    number: "11",
    segment: "B2B",
    title: { en: "Financially Distressed Businesses", ar: "شركة متعثرة ومحتاجة إعادة هيكلة" },
    need: {
      en: "Auditing existing obligations and organizing realistic bank debt-restructuring proposals.",
      ar: "مراجعة الالتزامات القائمة وإعداد مقترحات واقعية لإعادة هيكلة المديونيات مع البنوك.",
    },
    specialtyId: "industrial-machinery-restructuring",
  },
  {
    id: "new-businesses-startups",
    number: "12",
    segment: "B2B",
    title: { en: "New Businesses & Startups", ar: "مشروع جديد أو شركة ناشئة" },
    need: {
      en: "Clarifying early-stage bank eligibility, collateral options, and realistic documentation readiness.",
      ar: "توضيح شروط الأهلية المبكرة وخيارات الضمانات وتجهيز مستندات الشركات الناشئة بواقعية.",
    },
    specialtyId: "corporate-sme-expansion",
  },
];

export const CLARITY_STAGES: ClarityStage[] = [
  {
    index: "01",
    tag: { en: "Stage 01 · Diagnostic", ar: "المرحلة ٠١ · الفحص المبدئي" },
    title: { en: "Diagnostic & Realistic DBR", ar: "الاستشارة وفهم احتياجك بدقة" },
    summary: {
      en: "We review your B2C income profile or B2B financials, assess Central Bank of Egypt eligibility ratios, and explain our transparent success-based fee terms upfront.",
      ar: "ندرس وضعك المالي (أفراد أو شركات)، نراجع نسبة عبء الدين بواقعية، ونوضح نطاق الأتعاب بشفافية قبل البدء.",
    },
    deliverable: {
      en: "Output: Written scope, realistic EGP bracket & gap map",
      ar: "المخرج: نطاق عمل واضح وتقدير واقعي وخريطة النواقص",
    },
    image: "/images/flux-advisory-desk.jpg",
    imageAlt: {
      en: "Cairo advisory table with organized financial dossiers and architectural lighting",
      ar: "مكتب استشارات مالية في القاهرة مع ملفات منظمة",
    },
  },
  {
    index: "02",
    tag: { en: "Stage 02 · Alignment", ar: "المرحلة ٠٢ · المطابقة المصرفية" },
    title: { en: "Egyptian Bank Channel Matching", ar: "اختيار القناة والبرنامج البنكي الأنسب" },
    summary: {
      en: "Instead of shotgun applications that hurt your credit record, we map your exact profile to Egyptian banks whose current credit policy fits your sector and tenure.",
      ar: "بدلاً من التقديم العشوائي الذي يضر بسجلك الائتماني، نطابق ملفك مع البنوك المصرية التي تناسب قطاعك وظروفك.",
    },
    deliverable: {
      en: "Output: Curated bank-program shortlist & comparison",
      ar: "المخرج: قائمة مختارة بالبرامج البنكية الأنسب ومقارنة واضحة",
    },
  },
  {
    index: "03",
    tag: { en: "Stage 03 · Architecture", ar: "المرحلة ٠٣ · هندسة الملف" },
    title: { en: "Underwriting-Ready Dossier Assembly", ar: "تجهيز وتنظيم ملف بنكي متكامل" },
    summary: {
      en: "We verify Commercial Registers, bank statements, income certificates, and cash-flow notes so credit reviewers receive one cohesive, discrepancy-free dossier.",
      ar: "نراجع السجل التجاري وكشوف الحسابات وإثباتات الدخل والبيانات المالية لتسليم ملف موحد خالٍ من التعارضات.",
    },
    deliverable: {
      en: "Output: Complete, pre-audited bank submission pack",
      ar: "المخرج: ملف تقديم بنكي كامل ومراجع مسبقاً",
    },
    image: "/images/flux-hero-portal.jpg",
    imageAlt: {
      en: "Sculptural obsidian and brushed champagne-gold architectural portal symbolizing financial clarity",
      ar: "بوابة معمارية من الأوبسيديان والذهب الشمباني ترمز للوضوح والتنظيم المالي",
    },
  },
  {
    index: "04",
    tag: { en: "Stage 04 · Execution", ar: "المرحلة ٠٤ · المتابعة الفعالة" },
    title: { en: "Active Bank Follow-Up Until Decision", ar: "المتابعة المستمرة حتى قرار البنك" },
    summary: {
      en: "We coordinate appraisal steps, respond swiftly to supplemental credit-committee requests, and keep you updated until the bank issues its independent credit decision.",
      ar: "نتابع خطوات الاستعلام والتقييم والرد السريع على طلبات البنك التكميلية حتى صدور قرار البنك المستقل.",
    },
    deliverable: {
      en: "Note: Final credit decision rests exclusively with the lending bank",
      ar: "تنويه: قرار الموافقة النهائي يخص البنك المموّل وحده",
    },
    image: "/images/mg-advisory-handshake.jpg",
    imageAlt: {
      en: "Two professionals shaking hands across a dark wood Cairo boardroom table",
      ar: "مصافحة مهنية بعد إتمام تنظيم الملف الائتماني في القاهرة",
    },
  },
];

export const SERVICES_PILLARS: ServicePillar[] = [
  {
    index: "01",
    title: { en: "Eligibility & CBE DBR Diagnostic", ar: "فحص الأهلية ونسبة عبء الدين" },
    summary: {
      en: "Before approaching any bank, we stress-test repayment capacity, i-Score context, and realistic financing ceilings.",
      ar: "قبل التوجه لأي بنك، نقيّم القدرة على السداد والوضع الائتماني والسقف التمويلي الواقعي بدقة.",
    },
    outcome: { en: "Eliminates avoidable rejections", ar: "يمنع الرفض غير المبرر" },
  },
  {
    index: "02",
    title: { en: "Document Architecture & Gap Resolution", ar: "هيكلة المستندات واستكمال النواقص" },
    summary: {
      en: "We translate scattered HR letters, tax cards, bank statements, and financial statements into a structured underwriting dossier.",
      ar: "نحوّل الأوراق المتفرقة وكشوف الحسابات والقوائم المالية إلى ملف ائتماني منظم وجاهز للدراسة.",
    },
    outcome: { en: "Faster credit-committee review", ar: "مراجعة أسرع من لجان الائتمان" },
  },
  {
    index: "03",
    title: { en: "Independent Multi-Bank Channel Alignment", ar: "المواءمة المستقلة مع القنوات البنكية" },
    summary: {
      en: "As an independent facilitation partner — not tied to a single bank branch — we compare program requirements objectively.",
      ar: "بصفتنا شريك تيسير مستقل غير مقيد بفرع واحد، نقارن متطلبات البرامج البنكية بموضوعية كاملة.",
    },
    outcome: { en: "Right product for the right goal", ar: "المنتج الصحيح للهدف الصحيح" },
  },
  {
    index: "04",
    title: { en: "Active Underwriting & Appraisal Follow-Up", ar: "المتابعة الفعالة مع البنك والتقييم" },
    summary: {
      en: "We track every post-submission checkpoint, field inquiry, and supplemental document request so files never stall silently.",
      ar: "نتابع خطوات الاستعلام والتقييم والطلبات التكميلية باستمرار حتى لا يتوقف الملف دون متابعة.",
    },
    outcome: { en: "Consistent weekly visibility", ar: "وضوح مستمر في كل مرحلة" },
  },
  {
    index: "05",
    title: { en: "Buyout, Top-Up & Debt Restructuring Advisory", ar: "استشارات شراء المديونية وإعادة الهيكلة" },
    summary: {
      en: "Structured guidance for existing B2C borrowers optimizing obligations and B2B companies restructuring distressed credit lines.",
      ar: "توجيه منظم للأفراد الراغبين في تسوية القروض القائمة، وللشركات التي تحتاج إعادة هيكلة واقعية للديون.",
    },
    outcome: { en: "Healthier monthly cash flow", ar: "تدفقات نقدية شهرية أكثر استقراراً" },
  },
];

export const FEE_TRANSPARENCY_ROWS: Array<{
  dimension: BilingualText;
  moneyMakers: BilingualText;
  lendingBank: BilingualText;
}> = [
  {
    dimension: { en: "Who Sets & Collects It", ar: "الجهة المحددة والمحصّلة" },
    moneyMakers: {
      en: "Money Makers Egypt (independent facilitation partner), agreed in writing before engagement.",
      ar: "ماني ميكرز مصر (شريك تيسير مستقل)، ويتم الاتفاق عليها كتابياً بوضوح قبل البدء.",
    },
    lendingBank: {
      en: "The licensed Egyptian lending bank directly under your bank loan contract.",
      ar: "البنك المصري المموّل مباشرة بموجب عقد التمويل الرسمي مع البنك.",
    },
  },
  {
    dimension: { en: "What It Covers", ar: "ماذا تغطي؟" },
    moneyMakers: {
      en: "Diagnostic consultation, document organization, bank matching, and end-to-end follow-up.",
      ar: "الاستشارة، تجهيز وتنظيم الملف، المطابقة البنكية، والمتابعة المستمرة حتى القرار.",
    },
    lendingBank: {
      en: "Interest rate, bank administrative fees, valuation/appraisal fees, stamp duty, and credit insurance.",
      ar: "سعر الفائدة، المصاريف الإدارية البنكية، التقييم، الدمغة، والتأمين الائتماني.",
    },
  },
  {
    dimension: { en: "Timing & Structure", ar: "توقيت الاستحقاق والهيكل" },
    moneyMakers: {
      en: "Transparent success-based facilitation model aligned with agreed milestones — zero hidden surprises.",
      ar: "نموذج أتعاب قائم على الإنجاز والنجاح متفق عليه بشفافية كاملة دون أي رسوم خفية.",
    },
    lendingBank: {
      en: "Deducted or billed strictly according to the lending bank's official tariff and repayment schedule.",
      ar: "تُخصم أو تُسدّد وفق التعريفة الرسمية وجدول السداد الصادر من البنك المموّل.",
    },
  },
  {
    dimension: { en: "Credit Approval Authority", ar: "صلاحية قرار الموافقة" },
    moneyMakers: {
      en: "Zero lending authority — we organize and follow up; we NEVER guarantee bank approval.",
      ar: "لا نمنح قروضاً ولا نضمن الموافقة — دورنا التنظيم والمتابعة باحترافية.",
    },
    lendingBank: {
      en: "Holds 100% exclusive authority over credit underwriting, approval, rates, and disbursement.",
      ar: "يمتلك الصلاحية الحصرية الكاملة للدراسة الائتمانية والموافقة وسعر الفائدة والصرف.",
    },
  },
];

export const FIVE_THINGS_TO_KNOW: Array<{ num: string; title: BilingualText; body: BilingualText }> = [
  {
    num: "01",
    title: { en: "Check Eligibility First", ar: "تحقق من الأهلية أولاً" },
    body: {
      en: "Understand how Egyptian banks weigh income stability, business age, and credit history before submitting.",
      ar: "افهم كيف تقيّم البنوك استقرار الدخل وعمر النشاط والتاريخ الائتماني قبل التقديم.",
    },
  },
  {
    num: "02",
    title: { en: "Understand Total Costs", ar: "احسب التكلفة الإجمالية" },
    body: {
      en: "Compare principal, total interest over tenure, bank admin fees, and written facilitation fees clearly.",
      ar: "قارن بين أصل التمويل وإجمالي الفائدة والمصاريف الإدارية البنكية وأتعاب التيسير بوضوح.",
    },
  },
  {
    num: "03",
    title: { en: "Prepare Accurate Documents", ar: "جهّز مستنداتك بدقة" },
    body: {
      en: "Complete, consistent paperwork upfront eliminates weeks of avoidable underwriting pauses.",
      ar: "استيفاء المستندات بدقة وتطابق من البداية يختصر أسابيع من التأخير غير الضروري.",
    },
  },
  {
    num: "04",
    title: { en: "Know Repayment Terms", ar: "راجع شروط السداد" },
    body: {
      en: "Evaluate monthly cash-flow impact, interest type, and early-settlement rules before signing.",
      ar: "قيّم أثر القسط الشهري ونوع الفائدة وشروط السداد المعجل قبل التوقيع.",
    },
  },
  {
    num: "05",
    title: { en: "Choose the Right Facility", ar: "اختر التمويل المناسب لهدفك" },
    body: {
      en: "Match the banking product (working capital, capex, auto, mortgage, buyout) directly to the financial need.",
      ar: "طابق نوع التسهيل (رأس مال عامل، آلات، سيارة، عقاري، سداد مديونية) مع احتياجك الفعلي.",
    },
  },
];

export const FIVE_MISTAKES_TO_AVOID: Array<{ num: string; title: BilingualText; body: BilingualText }> = [
  {
    num: "01",
    title: { en: "Missing Documents", ar: "تقديم ملف ناقص المستندات" },
    body: {
      en: "Incomplete applications bounce back repeatedly from credit desks and lose dealer or contract windows.",
      ar: "الملفات غير المكتملة تعود مراراً من إدارات الائتمان وتضيع فرصاً تجارية أو سعرية مهمة.",
    },
  },
  {
    num: "02",
    title: { en: "Unclear Financial Records", ar: "سجلات مالية غير واضحة" },
    body: {
      en: "Disorganized bank statements, expired Commercial Registers, or unverified income proofs stall underwriting.",
      ar: "كشوف الحسابات غير المنظمة أو السجل التجاري المنتهي يوقفان الدراسة الائتمانية.",
    },
  },
  {
    num: "03",
    title: { en: "Ignoring Repayment Capacity", ar: "تجاهل القدرة الفعلية على السداد" },
    body: {
      en: "Pushing monthly Debt Burden Ratio past comfortable cash flow triggers bank rejection or household strain.",
      ar: "تجاوز نسبة عبء الدين الآمنة يعرّض الطلب للرفض أو يضغط على تدفقاتك الشهرية.",
    },
  },
  {
    num: "04",
    title: { en: "Choosing the Wrong Loan", ar: "اختيار نوع تمويل غير ملائم" },
    body: {
      en: "Using short-term personal credit for long-term factory capex — or term debt for short collection gaps — distorts cash flow.",
      ar: "استخدام قرض شخصي قصير الأجل لأصل صناعي طويل الأجل يربك التدفقات النقدية.",
    },
  },
  {
    num: "05",
    title: { en: "Applying Blindly Without Guidance", ar: "التقديم العشوائي دون توجيه متخصص" },
    body: {
      en: "Submitting to mismatched banks wastes months and leaves unnecessary inquiry footprints.",
      ar: "التقديم لعدة بنوك غير مناسبة يهدر الوقت ويترك استعلامات متكررة غير مفيدة.",
    },
  },
];

export const MANDATORY_FAQS: FaqItem[] = [
  {
    question: {
      en: "Does a lower monthly installment mean a lower total cost?",
      ar: "هل القسط الشهري الأقل يعني دائماً تكلفة إجمالية أقل؟",
    },
    answer: {
      en: "No. Extending repayment tenure lowers the monthly installment to ease cash flow, but it increases cumulative interest paid over the life of the loan. We walk you through both monthly comfort and total cost side by side.",
      ar: "لا. إطالة مدة السداد تقلل القسط الشهري لتخفيف الضغط الشهري، لكنها تزيد إجمالي الفائدة المدفوعة على مدار مدة القرض. نساعدك على مقارنة القسط الشهري والتكلفة الإجمالية معاً بوضوح.",
    },
  },
  {
    question: {
      en: "Working capital vs. equipment financing — what is the difference?",
      ar: "ما الفرق بين تمويل رأس المال العامل وتمويل الآلات والمعدات؟",
    },
    answer: {
      en: "Working capital funds recurring operational cycles such as inventory, payroll, supplier cycles, and temporary collection gaps. Equipment and machinery financing matches longer-term productive assets like factory lines, medical systems, or commercial fleets.",
      ar: "تمويل رأس المال العامل يغطي دورات التشغيل المتكررة مثل المخزون والرواتب والموردين وفجوات التحصيل. أما تمويل الآلات والمعدات فيُخصص للأصول الإنتاجية طويلة الأجل مثل خطوط الإنتاج والأجهزة الطبية والأساطيل.",
    },
  },
  {
    question: {
      en: "Why do Egyptian banks request proof of income and bank statements?",
      ar: "لماذا تطلب البنوك المصرية إثبات الدخل وكشوف الحسابات البنكية؟",
    },
    answer: {
      en: "Banks verify sustainable repayment capacity, source-of-income clarity, and Central Bank of Egypt Debt Burden Ratio (DBR) rules before extending credit. Well-organized records accelerate that review.",
      ar: "تتحقق البنوك من استمرارية الدخل والقدرة الواقعية على السداد والالتزام بضوابط البنك المركزي المصري لنسبة عبء الدين قبل منح الائتمان، وتنظيم هذه المستندات يسرّع الدراسة.",
    },
  },
  {
    question: {
      en: "What if the bank requests an additional document after submission?",
      ar: "ماذا لو طلب البنك مستنداً إضافياً بعد تقديم الملف؟",
    },
    answer: {
      en: "Supplemental document requests are a routine part of credit underwriting — NOT an automatic rejection. Money Makers stays on your file to clarify exactly what the bank needs and coordinate prompt submission.",
      ar: "طلب مستند إضافي إجراء طبيعي جداً ضمن الدراسة الائتمانية ولا يعني الرفض إطلاقاً. يتابع فريق ماني ميكرز معك فوراً لتوضيح المطلوب بدقة واستكماله بسرعة.",
    },
  },
  {
    question: {
      en: "When do you pay Money Makers' service fee, and how does it differ from lender fees?",
      ar: "متى يتم سداد أتعاب ماني ميكرز، وما الفرق بينها وبين مصاريف البنك؟",
    },
    answer: {
      en: "Money Makers operates on a transparent success-based facilitation service fee model agreed clearly in writing upfront, covering consultation, file preparation, matching, and follow-up. Bank administrative fees, interest rates, appraisals, and insurance are separate charges set and collected exclusively by the lending bank.",
      ar: "تعمل ماني ميكرز بنموذج أتعاب تيسير شفاف قائم على الإنجاز يتم الاتفاق عليه كتابياً قبل البدء، ويغطي الاستشارة وتجهيز الملف والمطابقة والمتابعة. أما الفائدة والمصاريف الإدارية والتقييم والتأمين فهي رسوم منفصلة يحددها ويحصّلها البنك المموّل وحده.",
    },
  },
  {
    question: {
      en: "Can Money Makers guarantee bank loan approval?",
      ar: "هل تضمن ماني ميكرز الموافقة على القرض البنكي؟",
    },
    answer: {
      en: "No — no legitimate independent intermediary can guarantee bank approval. Final credit decisions, interest rates, and disbursement terms rest exclusively with the licensed lending bank. Our commitment is ensuring your file is accurate, complete, matched realistically, and followed through professionally.",
      ar: "لا — لا يمكن لأي وسيط مهني مستقل ضمان موافقة البنك. القرار الائتماني النهائي وسعر الفائدة وشروط الصرف تخص البنك المموّل وحده. التزامنا هو تجهيز ملفك بدقة واكتمال ومطابقته بواقعية ومتابعته باحترافية.",
    },
  },
];

export const CORE_PILLARS: Array<{ index: string; title: BilingualText; body: BilingualText }> = [
  {
    index: "01",
    title: { en: "Simplicity", ar: "البساطة" },
    body: {
      en: "Turning dense banking jargon and multi-page checklists into plain, actionable Cairo guidance.",
      ar: "تحويل المصطلحات البنكية المعقدة إلى خطوات عملية واضحة وسهلة التنفيذ.",
    },
  },
  {
    index: "02",
    title: { en: "Guidance", ar: "التوجيه الحقيقي" },
    body: {
      en: "Real people walking beside you — never generic scripts, chatbots, or informal promises.",
      ar: "دعم حقيقي من متخصصين يرافقونك في كل مرحلة وليس مجرد أوراق أو ردود آلية.",
    },
  },
  {
    index: "03",
    title: { en: "Transparency", ar: "الشفافية" },
    body: {
      en: "Clear separation between our written success-based service terms and the lending bank's official charges.",
      ar: "فصل صريح ومكتوب بين أتعاب التيسير الخاصة بنا وبين مصاريف وفوائد البنك المموّل.",
    },
  },
  {
    index: "04",
    title: { en: "Professionalism", ar: "الاحترافية" },
    body: {
      en: "Institutional-grade dossier formatting calibrated to what Egyptian bank credit committees expect.",
      ar: "تنظيم ملفات بمستوى مؤسسي يتوافق مع معايير لجان الائتمان في البنوك المصرية.",
    },
  },
  {
    index: "05",
    title: { en: "Follow-Through", ar: "المتابعة حتى النهاية" },
    body: {
      en: "Consistent accountability from initial diagnostic through submission, inquiries, and final bank decision.",
      ar: "التزام فعلي بالمتابعة من أول استشارة وحتى استكمال التقييم وصدور قرار البنك.",
    },
  },
];

export function formatEGP(amount: number, lang: Lang): string {
  const formatted = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
  return lang === "ar" ? `${formatted} ج.م` : `EGP ${formatted}`;
}
