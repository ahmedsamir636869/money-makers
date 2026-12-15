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
    role: {
      en: "Client Advisory & Application Support",
      ar: "استشارات العملاء وتجهيز الملفات",
    },
    email: "info@moneymakerseg.com",
    scope: {
      en: "Individual and business financing inquiries, initial review, and written service terms.",
      ar: "استفسارات تمويل الأفراد والشركات، الفحص المبدئي للملف، وتوضيح تفاصيل الخدمة.",
    },
  },
  {
    id: "leadership",
    role: {
      en: "Executive & Corporate Financing",
      ar: "الإدارة وتمويل الشركات",
    },
    person: { en: "Mahmoud Mansour", ar: "محمود منصور" },
    email: "m.mansour@moneymakerseg.com",
    scope: {
      en: "Corporate financing requests, institutional partnerships, and executive support.",
      ar: "تمويل الشركات والشراكات المؤسسية والتنسيق التنفيذي.",
    },
  },
  {
    id: "careers",
    role: {
      en: "Careers",
      ar: "الوظائف والانضمام لفريق العمل",
    },
    email: "hr@moneymakerseg.com",
    scope: {
      en: "Credit analysts, banking relationship specialists, and application-coordination roles.",
      ar: "محللو الائتمان، أخصائيو العلاقات المصرفية، وفريق تنسيق الملفات.",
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
    title: { en: "Car Financing", ar: "تمويل السيارات" },
    shortLabel: { en: "Car Financing", ar: "تمويل السيارات" },
    egpRange: { en: "Based on bank assessment", ar: "حسب تقييم البنك" },
    timeline: { en: "Per bank review", ar: "حسب دراسة البنك" },
    image: "/images/flux-auto-tunnel.jpg",
    imageAlt: {
      en: "Executive automobile inside a sculptural dark stone and bronze tunnel",
      ar: "سيارة حديثة داخل ممر معماري داكن بإضاءة برونزية",
    },
    cairoReality: {
      en: "We help you prepare income documents and vehicle quotations where required.",
      ar: "بنساعدك تجهّز مستندات الدخل وعروض أسعار العربية عند الحاجة.",
    },
    summary: {
      en: "Explore bank financing options for new or pre-owned vehicles, depending on your eligibility and the bank's requirements.",
      ar: "اعرف خيارات التمويل البنكي لشراء عربية جديدة أو مستعملة، حسب شروط البنك ومدى انطباقها على حالتك.",
    },
    eligibilityHighlight: {
      en: "Reviews your income evidence, existing obligations, and applicable bank program requirements before submission.",
      ar: "مراجعة مستندات الدخل والالتزامات الحالية وشروط البرنامج البنكي المناسب قبل التقديم.",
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
    title: { en: "Property & Home Financing", ar: "التمويل العقاري وتشطيب الوحدات" },
    shortLabel: { en: "Property Financing", ar: "التمويل العقاري" },
    egpRange: { en: "Based on bank assessment", ar: "حسب تقييم البنك" },
    timeline: { en: "Per bank review", ar: "حسب دراسة البنك" },
    image: "/images/flux-penthouse-mortgage.jpg",
    imageAlt: {
      en: "Warm twilight Cairo residence interior overlooking city lights",
      ar: "وحدة سكنية فاخرة في القاهرة بإطلالة مسائية دافئة",
    },
    cairoReality: {
      en: "We help identify the ownership and income documents relevant to your application.",
      ar: "بنساعدك تحدد مستندات الملكية والدخل المطلوبة لحالتك.",
    },
    summary: {
      en: "Explore residential purchase, finishing or financing based on existing property ownership, subject to available bank programs.",
      ar: "اعرف خيارات تمويل شراء أو تشطيب وحدة سكنية، أو التمويل بناءً على ملكية عقار قائم، حسب البرامج البنكية المتاحة.",
    },
    eligibilityHighlight: {
      en: "Helps identify ownership records, income proof, and applicable bank program requirements prior to submission.",
      ar: "تحديد مستندات الملكية وإثبات الدخل وشروط البرامج البنكية المناسبة قبل التقديم.",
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
    title: { en: "Business Expansion", ar: "تمويل التوسع" },
    shortLabel: { en: "Business Expansion", ar: "تمويل التوسع" },
    egpRange: { en: "Based on bank assessment", ar: "حسب تقييم البنك" },
    timeline: { en: "Per bank review", ar: "حسب دراسة البنك" },
    image: "/images/flux-cairo-hq.jpg",
    imageAlt: {
      en: "Architectural corporate headquarters building in Cairo at evening",
      ar: "مبنى مقر إداري حديث للشركات في القاهرة",
    },
    cairoReality: {
      en: "Financial statements, tax records and growth projections may support the bank's assessment.",
      ar: "القوائم المالية والمستندات الضريبية وتوقعات النمو ممكن تدعم دراسة البنك للطلب.",
    },
    summary: {
      en: "Prepare a bank financing application for new branches, increased operating capacity or new commercial contracts.",
      ar: "لو بتخطط تفتح فرع جديد، تزود قدرتك التشغيلية أو تنفذ تعاقدات جديدة، بنساعدك تجهّز طلب التمويل البنكي.",
    },
    eligibilityHighlight: {
      en: "Organizes financial statements, tax compliance records, and expansion documentation for bank review.",
      ar: "تنظيم القوائم المالية والمستندات الضريبية وملفات التوسع لدراسة البنك.",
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
    title: { en: "Commercial Fleet & Logistics", ar: "تمويل أساطيل النقل" },
    shortLabel: { en: "Commercial Fleet", ar: "أساطيل النقل" },
    egpRange: { en: "Based on bank assessment", ar: "حسب تقييم البنك" },
    timeline: { en: "Per bank review", ar: "حسب دراسة البنك" },
    image: "/images/atelier-b2b-fleet.jpg",
    imageAlt: {
      en: "Commercial vans and executive corporate vehicles parked at a New Cairo logistics depot",
      ar: "أسطول مركبات تجارية وإدارية أمام مركز لوجستي في القاهرة الجديدة",
    },
    cairoReality: {
      en: "We help organize vehicle quotations, business records and operating cash-flow information.",
      ar: "بنساعدك تجهّز عروض الأسعار ومستندات الشركة وبيانات التدفقات النقدية.",
    },
    summary: {
      en: "Explore financing options for vehicles used in distribution, logistics and corporate transport.",
      ar: "اعرف خيارات تمويل السيارات التجارية المستخدمة في التوزيع والنقل والخدمات اللوجستية.",
    },
    eligibilityHighlight: {
      en: "Organizes dealer fleet quotations, business records, and operating cash-flow documentation for bank review.",
      ar: "تنظيم عروض أسعار السيارات ومستندات الشركة وبيانات التدفقات النقدية لدراسة البنك.",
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
    title: { en: "Medical & Laboratory Equipment", ar: "تمويل المعدات الطبية والمعامل" },
    shortLabel: { en: "Medical & Lab", ar: "معدات طبية ومعامل" },
    egpRange: { en: "Based on bank assessment", ar: "حسب تقييم البنك" },
    timeline: { en: "Per bank review", ar: "حسب دراسة البنك" },
    image: "/images/flux-medtech-lab.jpg",
    imageAlt: {
      en: "Modern diagnostic medical laboratory equipped with precision imaging systems",
      ar: "معمل ومركز تشخيص طبي حديث مجهز بأجهزة دقيقة",
    },
    cairoReality: {
      en: "We help organize licensing, equipment quotations and financial documentation for bank review.",
      ar: "بنساعدك تجهّز التراخيص وعروض أسعار المعدات والمستندات المالية المطلوبة.",
    },
    summary: {
      en: "Explore equipment financing for clinics, hospitals, laboratories and diagnostic centers.",
      ar: "اعرف خيارات تمويل المعدات للعيادات والمستشفيات والمعامل ومراكز الأشعة والتشخيص.",
    },
    eligibilityHighlight: {
      en: "Helps align clinic or lab licensing, supplier quotations, and financial records for bank assessment.",
      ar: "تنظيم التراخيص الطبية وعروض أسعار المعدات والمستندات المالية لدراسة البنك.",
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
    title: { en: "Trade & Working Capital", ar: "تمويل التجارة ورأس المال العامل" },
    shortLabel: { en: "Working Capital", ar: "رأس المال العامل" },
    egpRange: { en: "Based on bank assessment", ar: "حسب تقييم البنك" },
    timeline: { en: "Per bank review", ar: "حسب دراسة البنك" },
    image: "/images/flux-trade-port.jpg",
    imageAlt: {
      en: "Egyptian maritime trade container port illuminated at golden dusk",
      ar: "ميناء تجاري مصري للحاويات بإضاءة غروب ذهبية",
    },
    cairoReality: {
      en: "We help organize cash-flow and receivables information to support the application.",
      ar: "بنساعدك تجهّز بيانات التدفقات النقدية والمستحقات لدعم طلب التمويل.",
    },
    summary: {
      en: "Explore financing options for inventory, supplier payments, trade activities and operating expenses.",
      ar: "اعرف خيارات التمويل لتغطية احتياجات المخزون والموردين والأنشطة التجارية والمصروفات التشغيلية.",
    },
    eligibilityHighlight: {
      en: "Organizes receivables, cash-flow records, and commercial trade documentation for bank review.",
      ar: "تنظيم بيانات المستحقات والتدفقات النقدية ومستندات النشاط التجاري لدراسة البنك.",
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
    title: { en: "Personal Financing & Loan Buyout", ar: "التمويل الشخصي وشراء المديونية" },
    shortLabel: { en: "Personal & Buyout", ar: "شخصي وشراء مديونية" },
    egpRange: { en: "Based on bank assessment", ar: "حسب تقييم البنك" },
    timeline: { en: "Per bank review", ar: "حسب دراسة البنك" },
    image: "/images/b2c-personal-loan.jpg",
    imageAlt: {
      en: "Calm private Cairo advisory desk reviewing structured personal financing documents",
      ar: "مكتب استشاري هادئ في القاهرة لمراجعة مستندات التمويل الشخصي",
    },
    cairoReality: {
      en: "We help prepare the documents relevant to your employment or income source and existing loans.",
      ar: "بنساعدك تجهّز الأوراق المناسبة لمصدر دخلك والقروض القائمة.",
    },
    summary: {
      en: "Explore personal financing, loan buyout and additional financing options based on your income, existing obligations and credit profile.",
      ar: "اعرف خيارات القروض الشخصية وشراء المديونية والتمويل الإضافي، حسب دخلك والتزاماتك الحالية وتاريخك الائتماني.",
    },
    eligibilityHighlight: {
      en: "Helps prepare income documentation and existing loan details aligned with relevant bank programs.",
      ar: "المساعدة في تجهيز مستندات الدخل وتفاصيل القروض القائمة بما يناسب البرامج البنكية المتاحة.",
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
    title: { en: "Machinery & Debt Restructuring", ar: "تمويل الماكينات وإعادة هيكلة المديونيات" },
    shortLabel: { en: "Machinery & Restructuring", ar: "ماكينات وإعادة هيكلة" },
    egpRange: { en: "Based on bank assessment", ar: "حسب تقييم البنك" },
    timeline: { en: "Per bank review", ar: "حسب دراسة البنك" },
    image: "/images/b2b-machinery-factory.jpg",
    imageAlt: {
      en: "Precision industrial production line inside an Egyptian manufacturing facility",
      ar: "خط إنتاج وآلات صناعية حديثة داخل مصنع مصري",
    },
    cairoReality: {
      en: "We help organize financial records, existing obligations and cash-flow projections for review.",
      ar: "بنساعدك تنظم المستندات المالية والالتزامات الحالية وتوقعات التدفقات النقدية.",
    },
    summary: {
      en: "Explore financing for machinery and production lines, or assistance preparing a bank debt-restructuring proposal.",
      ar: "لو محتاج تمويل لماكينات أو خطوط إنتاج، أو بتبحث عن إعادة هيكلة مديونيات شركتك مع البنك، بنساعدك تجهّز الطلب.",
    },
    eligibilityHighlight: {
      en: "Helps organize financial statements, vendor specifications, existing obligations, and cash-flow projections for bank review.",
      ar: "المساعدة في تنظيم المستندات المالية ومواصفات الماكينات والالتزامات القائمة وتوقعات التدفقات النقدية لدراسة البنك.",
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
  // Individuals (6 profiles)
  {
    id: "salaried-employees",
    number: "01",
    segment: "B2C",
    title: { en: "Salaried Employees", ar: "الموظفين وأصحاب الدخل الثابت" },
    need: {
      en: "Organizing HR/salary proof, understanding repayment capacity, and preparing a complete bank application.",
      ar: "تجهيز مفردات المرتب وفهم القدرة على السداد وتنظيم ملف التمويل البنكي.",
    },
    specialtyId: "personal-buyout-self-employed",
  },
  {
    id: "professionals-self-employed",
    number: "02",
    segment: "B2C",
    title: {
      en: "Professionals & Self-Employed",
      ar: "أصحاب المهن الحرة والأعمال الخاصة",
    },
    need: {
      en: "Documenting independent, clinic, engineering, or office income clearly for relevant bank programs.",
      ar: "توثيق دخل العيادات والمكاتب والأعمال الخاصة بصورة واضحة ومقبولة للبنوك.",
    },
    specialtyId: "personal-buyout-self-employed",
  },
  {
    id: "credit-card-holders",
    number: "03",
    segment: "B2C",
    title: { en: "Credit Card Holders", ar: "أصحاب الكروت الائتمانية" },
    need: {
      en: "Understanding how your credit history and card record fit relevant bank financing programs.",
      ar: "استثمار التاريخ الائتماني الجيد والالتزام في السداد لفهم خيارات التمويل المناسبة.",
    },
    specialtyId: "personal-buyout-self-employed",
  },
  {
    id: "existing-borrowers",
    number: "04",
    segment: "B2C",
    title: {
      en: "Existing Borrowers | Buyout & Top-Up",
      ar: "أصحاب القروض الحالية | شراء المديونية أو تمويل إضافي",
    },
    need: {
      en: "Navigating loan buyouts, top-ups, or additional financing options within bank eligibility rules.",
      ar: "تنظيم شراء المديونية أو التمويل الإضافي وفق شروط التقديم البنكية.",
    },
    specialtyId: "personal-buyout-self-employed",
  },
  {
    id: "property-owners-liquidity",
    number: "05",
    segment: "B2C",
    title: {
      en: "Property Owners Seeking Liquidity",
      ar: "أصحاب العقارات اللي محتاجين سيولة",
    },
    need: {
      en: "Exploring bank financing programs supported by owned residential property documentation.",
      ar: "استكشاف برامج التمويل البنكي المتاحة لأصحاب العقارات المملوكة.",
    },
    specialtyId: "home-mortgage",
  },
  {
    id: "vehicle-education-property-buyers",
    number: "06",
    segment: "B2C",
    title: {
      en: "Vehicle, Education & Property Buyers",
      ar: "تمويل عربية أو تعليم أو عقار",
    },
    need: {
      en: "Reviewing bank requirements for vehicle, education, or property financing goals.",
      ar: "مراجعة شروط البنوك لتمويل عربية أو تعليم أو عقار حسب احتياجك.",
    },
    specialtyId: "auto-financing",
  },
  // Businesses (6 profiles)
  {
    id: "working-capital-companies",
    number: "07",
    segment: "B2B",
    title: { en: "Working Capital", ar: "تمويل رأس المال العامل" },
    need: {
      en: "Preparing working-capital documentation for operations, inventory, and supplier cycles.",
      ar: "تجهيز ملفات رأس المال العامل لتمويل التشغيل والمخزون والرواتب.",
    },
    specialtyId: "trade-working-capital",
  },
  {
    id: "machinery-equipment-businesses",
    number: "08",
    segment: "B2B",
    title: { en: "Machinery & Equipment", ar: "تمويل الماكينات والمعدات" },
    need: {
      en: "Assembling machinery, medical equipment, and commercial fleet files for bank review.",
      ar: "تجهيز ملفات تمويل الماكينات والمعدات وخطوط الإنتاج للعرض على البنك.",
    },
    specialtyId: "industrial-machinery-restructuring",
  },
  {
    id: "expansion-businesses",
    number: "09",
    segment: "B2B",
    title: { en: "Business Expansion", ar: "تمويل توسعات الشركات" },
    need: {
      en: "Organizing audited financials and expansion records for new branches or larger contracts.",
      ar: "تنظيم القوائم المالية ومستندات التوسع لفتح فروع جديدة أو الدخول في تعاقدات أكبر.",
    },
    specialtyId: "corporate-sme-expansion",
  },
  {
    id: "collection-gap-businesses",
    number: "10",
    segment: "B2B",
    title: {
      en: "Collection Gaps",
      ar: "تمويل احتياجات السيولة بسبب تأخر التحصيل",
    },
    need: {
      en: "Reviewing short-term liquidity options to bridge temporary receivables timing gaps.",
      ar: "دراسة خيارات السيولة المناسبة لسد فجوات التحصيل المؤقتة.",
    },
    specialtyId: "trade-working-capital",
  },
  {
    id: "distressed-restructuring-businesses",
    number: "11",
    segment: "B2B",
    title: { en: "Financial Challenges", ar: "شركات بتواجه تحديات مالية" },
    need: {
      en: "Reviewing existing obligations and preparing realistic restructuring proposals for bank discussions.",
      ar: "مراجعة الالتزامات الحالية وتجهيز مقترحات واقعية لمناقشتها مع البنك.",
    },
    specialtyId: "industrial-machinery-restructuring",
  },
  {
    id: "new-businesses-startups",
    number: "12",
    segment: "B2B",
    title: { en: "New Businesses & Startups", ar: "الشركات الجديدة والناشئة" },
    need: {
      en: "Clarifying early-stage bank requirements and documentation readiness realistically.",
      ar: "توضيح شروط التقديم والورق المطلوب للشركات الجديدة والناشئة بواقعية.",
    },
    specialtyId: "corporate-sme-expansion",
  },
];

export const CLARITY_STAGES: ClarityStage[] = [
  {
    index: "01",
    tag: { en: "Stage 01", ar: "المرحلة 01" },
    title: {
      en: "Financial Profile & Eligibility Review",
      ar: "دراسة وضعك المالي وشروط التقديم",
    },
    summary: {
      en: "We review your income or business financials, existing commitments and relevant eligibility requirements, and explain our service terms.",
      ar: "بنراجع دخلك أو الوضع المالي لشركتك والتزاماتك الحالية، ونوضحلك شروط التقديم وتفاصيل خدمتنا.",
    },
    deliverable: {
      en: "Written service scope, indicative financing range and missing requirements.",
      ar: "تفاصيل الخدمة مكتوبة، ونطاق تمويل تقديري، والورق اللي محتاج تكمله.",
    },
    image: "/images/flux-advisory-desk.jpg",
    imageAlt: {
      en: "Cairo advisory table with organized financial dossiers and architectural lighting",
      ar: "مكتب استشارات مالية في القاهرة مع ملفات منظمة",
    },
  },
  {
    index: "02",
    tag: { en: "Stage 02", ar: "المرحلة 02" },
    title: {
      en: "Finding Relevant Bank Financing Programs",
      ar: "تحديد برامج التمويل المناسبة ليك",
    },
    summary: {
      en: "We assess relevant bank programs based on your employment, business activity, income evidence and credit history, where applicable.",
      ar: "بندرس برامج التمويل حسب طبيعة شغلك أو نشاطك، وإثبات دخلك وتاريخك الائتماني، حسب شروط كل برنامج.",
    },
    deliverable: {
      en: "A shortlist of relevant financing options and their requirements.",
      ar: "خيارات التمويل المناسبة لحالتك وشروط كل اختيار.",
    },
  },
  {
    index: "03",
    tag: { en: "Stage 03", ar: "المرحلة 03" },
    title: {
      en: "Preparing Your Financing Application",
      ar: "تجهيز ملف التمويل",
    },
    summary: {
      en: "We review and organize the required documents, which may include income evidence, bank statements, commercial registration or professional licenses, depending on the program.",
      ar: "بنراجع ونرتب الورق المطلوب، سواء إثبات الدخل أو كشوف الحساب أو السجل التجاري أو ترخيص مزاولة المهنة، حسب البرنامج اللي هتقدم عليه.",
    },
    deliverable: {
      en: "Reviewed application documents ready for submission.",
      ar: "ملف متراجع ومترتب للتقديم للبنك.",
    },
    image: "/images/flux-hero-portal.jpg",
    imageAlt: {
      en: "Sculptural obsidian and brushed champagne-gold architectural portal symbolizing financial clarity",
      ar: "بوابة معمارية من الأوبسيديان والذهب الشمباني ترمز للوضوح والتنظيم المالي",
    },
  },
  {
    index: "04",
    tag: { en: "Stage 04", ar: "المرحلة 04" },
    title: {
      en: "Following Up Until the Bank’s Decision",
      ar: "متابعة الطلب لحد قرار البنك",
    },
    summary: {
      en: "We follow up on your application, coordinate additional document requests and keep you informed of updates.",
      ar: "بنتابع طلبك مع البنك، وننسق معاك لو فيه ورق إضافي مطلوب، ونطلعك على آخر التطورات.",
    },
    deliverable: {
      en: "The final credit decision rests exclusively with the lending bank.",
      ar: "قرار الموافقة على التمويل أو رفضه بيرجع للبنك وحده.",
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
