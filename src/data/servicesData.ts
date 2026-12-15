import type { BilingualText } from "@/data/atelierData";

export interface AdvisoryService {
  number: string;
  arNumber: string;
  title: BilingualText;
  summary: BilingualText;
  bullets: BilingualText[];
  image: string;
  caseId: string;
}

export const ADVISORY_SERVICES: AdvisoryService[] = [
  {
    number: "01",
    arNumber: "٠١",
    title: {
      en: "Eligibility & Credit Profile Review",
      ar: "تقييم الأهلية ومراجعة الحالة الائتمانية",
    },
    summary: {
      en: "We review your income, existing financial obligations and applicable bank requirements before you apply, helping you understand your financing options.",
      ar: "قبل التقديم، بنراجع دخلك والتزاماتك المالية الحالية وشروط البنك، عشان تكون عندك صورة واضحة عن خيارات التمويل المتاحة لحالتك.",
    },
    bullets: [
      {
        en: "Initial eligibility assessment for individuals and businesses",
        ar: "تقييم مبدئي للأهلية للأفراد والشركات",
      },
      {
        en: "Review of debt burden and estimated repayment obligations",
        ar: "مراجعة نسبة عبء الدين والالتزامات المتوقعة للسداد",
      },
      {
        en: "Clear explanation of service scope and terms before engagement",
        ar: "توضيح نطاق الخدمة وشروط التعامل قبل البدء",
      },
    ],
    image: "/images/flux-advisory-desk.jpg",
    caseId: "credit-file-audit",
  },
  {
    number: "02",
    arNumber: "٠٢",
    title: {
      en: "Finding Suitable Bank Programs",
      ar: "تحديد البرامج البنكية المناسبة",
    },
    summary: {
      en: "We identify bank programs that may suit your employment, profession or business activity, based on applicable eligibility criteria.",
      ar: "بنساعدك تحدد البرامج البنكية اللي ممكن تناسب طبيعة شغلك أو مهنتك أو نشاط شركتك، وفقًا لشروط كل برنامج.",
    },
    bullets: [
      {
        en: "Program matching for employees, self-employed professionals and SMEs",
        ar: "تحديد البرامج المناسبة للموظفين وأصحاب الأعمال الحرة والشركات الصغيرة والمتوسطة",
      },
      {
        en: "Explanation of financing amounts and estimated total borrowing costs",
        ar: "توضيح مبلغ التمويل والتكلفة الإجمالية التقديرية للسداد",
      },
      {
        en: "Independent guidance across relevant banks",
        ar: "مساعدتك في المقارنة بين الخيارات المتاحة لدى البنوك المعنية",
      },
    ],
    image: "/images/mg-capital-sculpture.jpg",
    caseId: "sme-expansion",
  },
  {
    number: "03",
    arNumber: "٠٣",
    title: {
      en: "Financing Application & Document Preparation",
      ar: "تجهيز ملف التمويل والمستندات",
    },
    summary: {
      en: "We help organize the documents required for your application, including employment records, income statements, tax documents, property ownership records and business financials, where applicable.",
      ar: "بنساعدك تجهّز الأوراق المطلوبة للتقديم، سواء مستندات العمل والدخل أو الأوراق الضريبية أو مستندات ملكية العقارات أو القوائم المالية للشركة، حسب حالتك.",
    },
    bullets: [
      {
        en: "Document review before submission",
        ar: "مراجعة المستندات قبل التقديم",
      },
      {
        en: "Guidance on missing or incomplete documents",
        ar: "توضيح الأوراق الناقصة ومساعدتك في استكمالها",
      },
      {
        en: "Organized application files prepared for bank review",
        ar: "تنظيم ملف التمويل بما يناسب متطلبات دراسة البنك",
      },
    ],
    image: "/images/mg-mortgage-blueprint.jpg",
    caseId: "home-mortgage",
  },
  {
    number: "04",
    arNumber: "٠٤",
    title: {
      en: "Bank Application Submission",
      ar: "تنسيق تقديم طلب التمويل للبنك",
    },
    summary: {
      en: "We help coordinate your application submission through the relevant bank channels, ensuring the required information is organized and consistent.",
      ar: "بنساعدك في تنسيق تقديم ملفك من خلال القنوات البنكية المناسبة، والتأكد من تنظيم البيانات والمستندات المطلوبة واتساقها.",
    },
    bullets: [
      {
        en: "Coordinated submission to reduce unnecessary branch visits",
        ar: "تنسيق إجراءات التقديم لتقليل الزيارات غير الضرورية للفروع",
      },
      {
        en: "Consistency checks across application forms and supporting documents",
        ar: "مراجعة تطابق البيانات في النماذج والمستندات",
      },
      {
        en: "Confidential handling of information and collection of relevant documents only",
        ar: "التعامل بسرية مع بياناتك والاقتصار على المستندات اللازمة",
      },
    ],
    image: "/images/flux-cairo-hq.jpg",
    caseId: "working-capital",
  },
  {
    number: "05",
    arNumber: "٠٥",
    title: {
      en: "Application Follow-Up & Debt Restructuring Support",
      ar: "متابعة طلب التمويل",
    },
    summary: {
      en: "We follow up on bank inquiries, valuation arrangements and additional document requests. Where applicable, we also help businesses prepare debt-restructuring proposals for bank review.",
      ar: "بنتابع استفسارات البنك ومواعيد التقييم وطلبات المستندات الإضافية، وبنساعد الشركات، حسب حالتها، في تجهيز مقترحات إعادة هيكلة المديونيات لدراستها من البنك.",
    },
    bullets: [
      {
        en: "Coordination of additional bank requirements",
        ar: "تنسيق استكمال متطلبات البنك الإضافية",
      },
      {
        en: "Support preparing restructuring and liquidity applications for eligible businesses",
        ar: "دعم الشركات المؤهلة في تجهيز طلبات السيولة وإعادة هيكلة المديونيات",
      },
      {
        en: "Clear progress updates until the bank communicates its decision",
        ar: "إطلاعك على تطورات الطلب لحد ما البنك يصدر قراره",
      },
    ],
    image: "/images/mg-liquidity-ribbons.jpg",
    caseId: "debt-restructuring",
  },
];
