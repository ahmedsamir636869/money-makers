import type { BilingualText } from "@/data/atelierData";

export interface AdvisoryService {
  number: string;
  title: BilingualText;
  summary: BilingualText;
  bullets: BilingualText[];
  image: string;
  caseId: string;
}

export const ADVISORY_SERVICES: AdvisoryService[] = [
  {
    number: "01",
    title: { en: "Eligibility & Credit File Review", ar: "تقييم الأهلية وفحص الملف الائتماني" },
    summary: {
      en: "Before submitting anywhere, we review your income stability, CBE Debt Burden Ratio (DBR), and realistic banking eligibility so you never apply blindly.",
      ar: "قبل التقديم لأي بنك، نراجع ثبات الدخل ونسبة عبء الدين والأهلية الواقعية لتجنب التقديم العشوائي أو الرفض غير الضروري.",
    },
    bullets: [
      { en: "Honest B2C & B2B readiness diagnostic", ar: "تقييم واقعي لجاهزية ملف الأفراد أو الشركات" },
      { en: "DBR & total-repayment sensitivity review", ar: "مراجعة نسبة عبء الدين وإجمالي تكلفة السداد" },
      { en: "Clear upfront explanation of scope & terms", ar: "توضيح كامل لنطاق الخدمة والشروط قبل البدء" },
    ],
    image: "/images/flux-advisory-desk.jpg",
    caseId: "credit-file-audit",
  },
  {
    number: "02",
    title: { en: "Egyptian Bank Program Shortlisting", ar: "اختيار وترشيح البرامج البنكية المناسبة" },
    summary: {
      en: "Different Egyptian banks favor different employment tiers, professions, and corporate sectors. We match your profile to suitable channels based on current underwriting criteria.",
      ar: "تختلف تفضيلات البنوك المصرية حسب قطاع العمل والمهنة وحجم الشركة؛ نرشح لك القنوات البنكية الأكثر ملاءمة لملفك الفعلي.",
    },
    bullets: [
      { en: "Sector-fit matching for salaried, self-employed & SMEs", ar: "مطابقة الملف مع البرامج الأنسب للموظفين والمهن الحرة والشركات" },
      { en: "Clear breakdown of principal vs. cumulative tenure cost", ar: "مقارنة شفافة بين مبلغ التمويل وإجمالي التكلفة على كامل المدة" },
      { en: "Independent guidance—never tied to one single lender", ar: "توجيه مستقل تماماً يضع مصلحة ووضوح العميل أولاً" },
    ],
    image: "/images/mg-capital-sculpture.jpg",
    caseId: "sme-expansion",
  },
  {
    number: "03",
    title: { en: "Bank-Ready Dossier Organization", ar: "تنظيم وتجهيز الملف المستندي بالكامل" },
    summary: {
      en: "Incomplete records are the #1 cause of avoidable delays. We organize HR letters, CPA statements, tax positions, property chains, and financials into one clean dossier.",
      ar: "نقص الأوراق هو السبب الأول لتعطل الطلبات؛ ننظم مفردات المرتب أو القوائم المالية والسجل التجاري وأوراق العقار في ملف متكامل.",
    },
    bullets: [
      { en: "Pre-submission verification checklist across every document", ar: "قائمة تدقيق شاملة لكل مستند قبل تسليمه للبنك" },
      { en: "Gap-resolution guidance for self-employed & corporate records", ar: "إرشاد دقيق لاستكمال ثغرات ملفات المهن الحرة والشركات" },
      { en: "Structured presentation tailored to bank credit officers", ar: "عرض احترافي منظم يسهل عمل إدارات المراجعة والائتمان" },
    ],
    image: "/images/mg-mortgage-blueprint.jpg",
    caseId: "home-mortgage",
  },
  {
    number: "04",
    title: { en: "Structured Bank Submission", ar: "التقديم الإجرائي المنظم لدى البنوك" },
    summary: {
      en: "We guide and coordinate formal file submission through appropriate Egyptian banking channels so your file enters review complete, coherent, and properly framed.",
      ar: "ننسق التقديم الرسمي لملفك عبر القنوات البنكية المناسبة بحيث يبدأ الفحص بملف مكتمل ومتماسك من اليوم الأول.",
    },
    bullets: [
      { en: "Disciplined handoff with zero disorganized branch chasing", ar: "تقديم منضبط يغنيك عن التشتت بين الفروع" },
      { en: "Consistent documentation alignment across all forms", ar: "تطابق تام بين بيانات الطلب والمستندات المرفقة" },
      { en: "Strict confidentiality & data-minimization standards", ar: "سرية تامة ومعايير عالية لحماية خصوصية بياناتك" },
    ],
    image: "/images/flux-cairo-hq.jpg",
    caseId: "working-capital",
  },
  {
    number: "05",
    title: { en: "Dedicated Follow-Up & Debt Restructuring", ar: "المتابعة المستمرة وإعادة الهيكلة" },
    summary: {
      en: "From routine bank inquiries and valuation scheduling to supplemental corporate requests and restructuring proposals, we stay beside you through the bank's independent decision.",
      ar: "من تنسيق الاستعلامات والمعاينات والمستندات الإضافية وحتى ملفات إعادة هيكلة ديون الشركات، نتابع معك حتى قرار البنك المستقل.",
    },
    bullets: [
      { en: "Proactive coordination of supplemental bank requests", ar: "استجابة سريعة ومنظمة لأي مستند إضافي يطلبه البنك" },
      { en: "Restructuring & liquidity file advisory for distressed SMEs", ar: "تنظيم ملفات إعادة الهيكلة والسيولة للشركات المتعثرة" },
      { en: "Transparent progress updates through final bank decision", ar: "متابعة دورية واضحة حتى صدور قرار البنك وصرف التمويل" },
    ],
    image: "/images/mg-liquidity-ribbons.jpg",
    caseId: "debt-restructuring",
  },
];
