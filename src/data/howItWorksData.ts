export type Sector = "b2c" | "b2b";

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface ChecklistProfile {
  id: string;
  sector: Sector;
  label: LocalizedText;
  docs: {
    id: string;
    label: LocalizedText;
    why: LocalizedText;
  }[];
}

// Official 4-Step Client Journey
export const FOUR_STEPS = [
  {
    num: "01",
    title: { en: "Consult & Scope", ar: "الاستشارة وفهم احتياجك" },
    short: { en: "Goal · Criteria · Written Fee Terms", ar: "الهدف · المعايير · وضوح الرسوم" },
    detail: {
      en: "Clarify your B2C or B2B goal, realistic Egyptian bank criteria, and our transparent success-based fee terms before starting.",
      ar: "تحديد هدف التمويل للأفراد أو الشركات، ومعايير البنوك الواقعية، وتوضيح شروط رسوم التسهيل القائمة على الإنجاز كتابةً قبل البدء.",
    },
  },
  {
    num: "02",
    title: { en: "Research & Organize File", ar: "البحث وتجهيز وتنظيم الملف" },
    short: { en: "Audit · Resolve Gaps · Bank-Ready", ar: "فحص · سد النواقص · ملف جاهز" },
    detail: {
      en: "Audit document completeness, fix income or financial statement gaps, and assemble a clean underwriting-ready dossier.",
      ar: "مراجعة اكتمال المستندات، ومعالجة أي ثغرات في إثبات الدخل أو القوائم المالية، وتجهيز ملف ائتماني منظم للبنك.",
    },
  },
  {
    num: "03",
    title: { en: "Submit & Process", ar: "التقديم والمتابعة الإجرائية" },
    short: { en: "Channel Alignment · Clean Filing", ar: "اختيار القناة · تقديم منضبط" },
    detail: {
      en: "Align your profile with suitable Egyptian banking channels and submit the complete file cleanly without blind rejections.",
      ar: "مواءمة ملفك مع القنوات البنكية المصرية المناسبة وتقديم ملف مكتمل بدقة لتجنب الرفض العشوائي أو التأخير.",
    },
  },
  {
    num: "04",
    title: { en: "Follow-Up to Decision", ar: "المتابعة حتى قرار البنك" },
    short: { en: "Extra Docs · Bank Credit Decision", ar: "استيفاء الطلبات · قرار البنك" },
    detail: {
      en: "Track underwriting progress, coordinate supplemental bank requests, and support through the bank's independent decision.",
      ar: "متابعة مراحل الدراسة الائتمانية وتنسيق أي مستندات إضافية يطلبها البنك حتى صدور القرار الائتماني المستقل من البنك.",
    },
  },
];

// 7-Profile Document Readiness Checklist
export const CHECKLIST_PROFILES: ChecklistProfile[] = [
  {
    id: "salaried",
    sector: "b2c",
    label: { en: "Salaried Employee", ar: "موظف بدخل ثابت" },
    docs: [
      { id: "id", label: { en: "Valid National ID", ar: "بطاقة الرقم القومي سارية" }, why: { en: "Mandatory identity & i-Score check.", ar: "أساسية للتحقق من الهوية والاستعلام الائتماني." } },
      { id: "hr", label: { en: "Recent HR / Salary Certificate (< 30 days)", ar: "مفردات مرتب حديثة (أقل من 30 يوم)" }, why: { en: "Confirms net monthly income & tenure.", ar: "تثبت صافي الدخل الشهري ومدة الخدمة." } },
      { id: "bank", label: { en: "3–6 Month Bank Statement", ar: "كشف حساب بنكي 3–6 أشهر" }, why: { en: "Verifies salary credits & cash flow.", ar: "يؤكد انتظام تحويل الراتب والحركة البنكية." } },
      { id: "util", label: { en: "Recent Utility Bill", ar: "إيصال مرافق حديث" }, why: { en: "Verifies residential address for field check.", ar: "يثبت محل الإقامة للاستعلام الميداني." } },
      { id: "oblig", label: { en: "Existing Installments Summary (if any)", ar: "بيان الأقساط القائمة إن وجدت" }, why: { en: "Ensures accurate CBE 50% DBR check.", ar: "لضبط حساب نسبة عبء الدين 50% بدقة." } },
    ],
  },
  {
    id: "self-employed",
    sector: "b2c",
    label: { en: "Self-Employed / Professional", ar: "مهن حرة / عمل حر" },
    docs: [
      { id: "id", label: { en: "Valid National ID", ar: "بطاقة الرقم القومي سارية" }, why: { en: "Primary borrower verification.", ar: "للتحقق الأساسي من هوية العميل." } },
      { id: "cr", label: { en: "Recent Commercial Register OR Syndicate Card", ar: "مستخرج سجل تجاري حديث أو كارنيه نقابة" }, why: { en: "Proves active legal practice or trade.", ar: "يثبت مزاولة النشاط أو المهنة بشكل قانوني." } },
      { id: "tax", label: { en: "Valid Tax Card & Tax Position", ar: "البطاقة الضريبية والموقف الضريبي" }, why: { en: "Confirms formal tax compliance.", ar: "تؤكد انتظام الوضع الضريبي للنشاط." } },
      { id: "cpa", label: { en: "CPA-Certified Income Certificate", ar: "شهادة دخل معتمدة من محاسب قانوني" }, why: { en: "Quantifies verifiable net income for banks.", ar: "توثّق صافي الدخل السنوي والشهري للبنك." } },
      { id: "bank", label: { en: "6–12 Month Personal / Business Statements", ar: "كشف حساب بنكي 6–12 شهر" }, why: { en: "Demonstrates real banking turnover.", ar: "يعكس حجم التدفقات والحركة البنكية الفعلية." } },
    ],
  },
  {
    id: "credit-card",
    sector: "b2c",
    label: { en: "Credit Card Track", ar: "حاملي الكريديت كارد" },
    docs: [
      { id: "id", label: { en: "Valid National ID", ar: "بطاقة الرقم القومي سارية" }, why: { en: "Identity & i-Score verification.", ar: "التحقق من الهوية وسجل آي سكور." } },
      { id: "card", label: { en: "Active Credit Card Details (Limit & Tenure)", ar: "بيانات الحد الائتماني وتاريخ إصدار البطاقة" }, why: { en: "Banks evaluate limit size & 6m+ repayment history.", ar: "تقيم البنوك حجم الحد الائتماني وانتظام السداد." } },
      { id: "util", label: { en: "Recent Utility Bill", ar: "إيصال مرافق حديث" }, why: { en: "Confirms current residence.", ar: "تأكيد عنوان السكن الحالي." } },
      { id: "stmt", label: { en: "3-Month Card / Bank Statement", ar: "كشف حساب لآخر 3 أشهر" }, why: { en: "Shows healthy utilization below max limit.", ar: "يوضح معدل الاستخدام المنضبط للبطاقة." } },
    ],
  },
  {
    id: "existing-borrower",
    sector: "b2c",
    label: { en: "Buyout / Top-Up", ar: "شراء مديونية / قرض تكميلي" },
    docs: [
      { id: "id", label: { en: "Valid National ID", ar: "بطاقة الرقم القومي سارية" }, why: { en: "Mandatory identification.", ar: "مستند هوية أساسي." } },
      { id: "bal", label: { en: "Current Bank Balance / Settlement Letter", ar: "شهادة بالرصيد القائم للقرض الحالي" }, why: { en: "Defines exact buyout principal.", ar: "تحدد مبلغ شراء المديونية بدقة." } },
      { id: "hr", label: { en: "Updated Salary or CPA Income Proof", ar: "إثبات دخل محدث (مفردات أو محاسب)" }, why: { en: "Confirms updated repayment capacity under CBE limits.", ar: "يؤكد القدرة المحدثة على السداد وفق ضوابط البنك المركزي." } },
      { id: "bank", label: { en: "6-Month Bank Statement", ar: "كشف حساب 6 أشهر" }, why: { en: "Confirms punctual payment of current loan.", ar: "يثبت انتظام سداد الأقساط الحالية." } },
    ],
  },
  {
    id: "property-owner",
    sector: "b2c",
    label: { en: "Property / Mortgage", ar: "تمويل أو سيولة عقارية" },
    docs: [
      { id: "id", label: { en: "Valid National ID & Utility Bill", ar: "الرقم القومي وإيصال مرافق حديث" }, why: { en: "Borrower identity & residence check.", ar: "التحقق من الهوية ومحل الإقامة." } },
      { id: "inc", label: { en: "Income Proof + 6-Month Bank Statement", ar: "إثبات الدخل وكشف حساب 6 أشهر" }, why: { en: "Confirms installment affordability.", ar: "يؤكد القدرة على سداد القسط الشهري." } },
      { id: "deed", label: { en: "Unit Contract / Registered Ownership Deed", ar: "عقد ملكية أو تخصيص الوحدة" }, why: { en: "Required for bank legal review.", ar: "مستند أساسي للمراجعة القانونية بالبنك." } },
      { id: "lic", label: { en: "Building License & Legal Chain", ar: "رخصة المبنى وتسلسل الملكية" }, why: { en: "Confirms property is bank-financeable.", ar: "يؤكد صلاحية العقار للتمويل والتقييم البنكي." } },
    ],
  },
  {
    id: "sme-growth",
    sector: "b2b",
    label: { en: "SME Growth & Machinery", ar: "توسع شركات وآلات ومعدات" },
    docs: [
      { id: "cr", label: { en: "Recent Commercial Register (< 3 months) & Tax Card", ar: "سجل تجاري حديث (أقل من 3 أشهر) وبطاقة ضريبية" }, why: { en: "Verifies signatories & active entity.", ar: "يحدد أصحاب حق التوقيع واستمرار النشاط." } },
      { id: "fin", label: { en: "Last 2–3 Years Audited Financial Statements", ar: "القوائم المالية المعتمدة لآخر 2–3 سنوات" }, why: { en: "Core basis for corporate credit limits.", ar: "الأساس الرئيسي لتحديد الحدود الائتمانية." } },
      { id: "bank", label: { en: "12-Month Corporate Bank Statements", ar: "كشف حساب بنكي للشركة لآخر 12 شهراً" }, why: { en: "Measures true cash-flow turnover.", ar: "يعكس حجم التدفقات والمبيعات الفعلية." } },
      { id: "taxpos", label: { en: "Tax & Social Insurance Status Certificates", ar: "شهادة الموقف الضريبي والتأميني" }, why: { en: "Required by Egyptian corporate credit committees.", ar: "متطلب أساسي للجان الائتمان بالبنوك." } },
      { id: "capex", label: { en: "Active Contracts / Supplier Proforma Invoice", ar: "العقود القائمة أو فواتير الماكينات المبدئية" }, why: { en: "Links facility amount to productive use.", ar: "يربط قيمة التمويل بالاستخدام الإنتاجي الفعلي." } },
    ],
  },
  {
    id: "corporate-restructuring",
    sector: "b2b",
    label: { en: "Corporate Debt Restructuring", ar: "إعادة هيكلة ديون الشركات" },
    docs: [
      { id: "cr", label: { en: "Updated Commercial Register & Articles", ar: "سجل تجاري حديث وعقد التأسيس" }, why: { en: "Establishes corporate authority.", ar: "يثبت الصفة القانونية وأصحاب التوقيع." } },
      { id: "debt", label: { en: "Complete Schedule of Existing Bank Facilities", ar: "بيان تفصيلي بجميع التسهيلات والالتزامات القائمة" }, why: { en: "Full visibility is essential before approaching banks.", ar: "الشفافية الكاملة أساس أي مقترح هيكلة ناجح." } },
      { id: "tb", label: { en: "Latest Audited Financials + Recent Trial Balance", ar: "آخر قوائم مالية معتمدة وميزان مراجعة حديث" }, why: { en: "Captures current working-capital gap.", ar: "يوضح فجوة السيولة الحالية بدقة." } },
      { id: "cash", label: { en: "12-Month Bank Statements & Receivables Aging", ar: "كشوف حساب 12 شهراً وأعمار التحصيلات" }, why: { en: "Demonstrates real repayment capacity.", ar: "يبرهن على القدرة الواقعية على السداد بعد الهيكلة." } },
      { id: "plan", label: { en: "Realistic Recovery & Cash-Flow Plan", ar: "خطة تدفقات نقدية واقعية للتعافي" }, why: { en: "Shows credit committees a credible path forward.", ar: "تقدم للبنك مسار سداد منضبط وقابل للتنفيذ." } },
    ],
  },
];

// 5 Things to Know, 5 Common Mistakes, 5 Myths vs Reality
export const FIVE_THINGS_TO_KNOW = [
  {
    num: "01",
    title: { en: "Check Eligibility First", ar: "افهم معايير الأهلية أولاً" },
    desc: { en: "Banks weigh income stability, tenure, and i-Score before reviewing amounts.", ar: "البنوك تقيم استقرار الدخل ومدة العمل وآي سكور قبل تحديد قيمة التمويل." },
  },
  {
    num: "02",
    title: { en: "Understand Total Costs", ar: "احسب التكلفة الإجمالية" },
    desc: { en: "Compare principal, reducing interest, bank fees, and facilitation fees clearly.", ar: "قارن بين أصل القرض وإجمالي الفوائد والمصاريف الإدارية ورسوم التسهيل." },
  },
  {
    num: "03",
    title: { en: "Prepare Complete Docs", ar: "جهّز الأوراق كاملة مسبقاً" },
    desc: { en: "Fresh, consistent proofs eliminate weeks of avoidable branch bounces.", ar: "المستندات الحديثة والمنظمة تمنع أسابيع من التأخير والذهاب والإياب للفروع." },
  },
  {
    num: "04",
    title: { en: "Know Repayment Terms", ar: "راجع شروط السداد بوضوح" },
    desc: { en: "Inspect tenor, monthly cash-flow comfort, and early-settlement terms.", ar: "راجع مدة القرض وتأثير القسط الشهري وشروط السداد المعجل قبل التوقيع." },
  },
  {
    num: "05",
    title: { en: "Match the Right Product", ar: "اختر المنتج التمويلي الصحيح" },
    desc: { en: "Match working capital, machinery, mortgage, or personal loans to the real goal.", ar: "طابق نوع القرض (رأس مال عامل، معدات، عقاري، شخصي) مع الهدف الفعلي." },
  },
];

export const FIVE_COMMON_MISTAKES = [
  {
    num: "01",
    title: { en: "Missing Documents", ar: "تقديم ملف ناقص المستندات" },
    desc: { en: "Incomplete files stall inside bank underwriting queues.", ar: "الأوراق الناقصة توقف الملف أو تعيده من لجان الدراسة الائتمانية." },
  },
  {
    num: "02",
    title: { en: "Unclear Financial Records", ar: "سجلات مالية غير واضحة" },
    desc: { en: "Outdated commercial registers or unverified income weaken bank confidence.", ar: "السجل التجاري المنتهي أو كشوف الحساب غير المنتظمة تضعف تقييم البنك." },
  },
  {
    num: "03",
    title: { en: "Ignoring Repayment Capacity", ar: "تجاهل نسبة عبء الدين" },
    desc: { en: "Stretching monthly obligations past safe CBE DBR thresholds strains cash flow.", ar: "تجاوز نسبة عبء الدين المقررة يضغط على سيولتك الشهرية ويرفع فرص الرفض." },
  },
  {
    num: "04",
    title: { en: "Choosing the Wrong Loan", ar: "اختيار نوع قرض غير مناسب" },
    desc: { en: "Using short-term personal credit for long-term business machinery creates squeeze.", ar: "استخدام قرض شخصي قصير الأجل لتمويل معدات مصنع يخلق أزمة تدفقات نقدية." },
  },
  {
    num: "05",
    title: { en: "Applying Blindly Without Guidance", ar: "التقديم العشوائي لعدة بنوك" },
    desc: { en: "Shotgun applications leave unnecessary inquiries without fixing root file gaps.", ar: "التقديم غير المدروس يراكم استعلامات ورفضاً يمكن تفاديه بالتجهيز الصحيح." },
  },
];

export const FIVE_MYTHS_VS_REALITY = [
  {
    myth: { en: "Having a regular salary guarantees bank approval.", ar: "وجود مرتب ثابت يعني موافقة مضمونة من البنك." },
    reality: { en: "Banks also evaluate i-Score, employer listing, existing DBR obligations, and document accuracy.", ar: "البنك يقيم أيضاً سجل آي سكور، تكويد جهة العمل، عبء الدين القائم، ودقة الأوراق." },
  },
  {
    myth: { en: "The highest offered loan amount is always best.", ar: "أكبر مبلغ قرض متاح هو دائماً الخيار الأفضل." },
    reality: { en: "Higher principal or longer tenure raises total interest paid; balance need with safe monthly cash flow.", ar: "المبلغ الأكبر والمدة الأطول يرفعان إجمالي الفوائد؛ الخيار الأصح يوازن بين الاحتياج والقدرة الشهرية." },
  },
  {
    myth: { en: "Only the monthly installment matters.", ar: "القسط الشهري وحده هو ما يهم في القرض." },
    reality: { en: "Always review reducing vs. flat rate, bank admin fees, insurance, and cumulative repayment.", ar: "يجب مراجعة نوع العائد المتناقص، المصاريف الإدارية، التأمين، وإجمالي السداد طوال المدة." },
  },
  {
    myth: { en: "Extra bank document requests mean rejection.", ar: "طلب البنك لأوراق إضافية يعني رفض الطلب." },
    reality: { en: "Supplemental requests are routine underwriting verification — prompt response keeps your file moving.", ar: "استيفاء المستندات خطوة طبيعية في الدراسة الائتمانية ولا تعني الرفض؛ سرعة التجهيز تحافظ على المسار." },
  },
  {
    myth: { en: "Some agencies can guarantee bank approval.", ar: "بعض الجهات تستطيع ضمان موافقة البنك." },
    reality: { en: "No legitimate intermediary can guarantee approval. Final credit decisions rest exclusively with the lending bank.", ar: "لا يوجد وسيط شرعي يضمن موافقة البنك. القرار الائتماني حصري للبنك المانح؛ ودورنا تنظيم ملفك ومتابعته باحترافية." },
  },
];

// 6 Mandatory FAQs
export const MANDATORY_FAQS = [
  {
    q: {
      en: "Does a lower monthly installment mean a lower total cost?",
      ar: "هل القسط الشهري الأقل يعني تكلفة إجمالية أقل؟",
    },
    a: {
      en: "No. Extending repayment tenure lowers the monthly installment, but interest accrues over more years, increasing cumulative total repayment. We walk you through both monthly comfort and total cost side by side.",
      ar: "لا. إطالة مدة السداد تقلل القسط الشهري لكنها تزيد عدد سنوات احتساب العائد، مما يرفع إجمالي المبلغ المسدد في النهاية. نساعدك على مقارنة القسط الشهري والتكلفة الإجمالية معاً بوضوح.",
    },
  },
  {
    q: {
      en: "Working capital vs. equipment financing — what is the difference?",
      ar: "ما الفرق بين تمويل رأس المال العامل وتمويل الآلات والمعدات؟",
    },
    a: {
      en: "Working capital funds recurring operational cycles (inventory, payroll, receivables collection gaps), whereas equipment and machinery financing matches longer-term productive industrial assets to medium-term repayment.",
      ar: "رأس المال العامل يغطي دورات التشغيل اليومية والمخزون وفجوات التحصيل قصيرة الأجل، بينما تمويل الآلات والمعدات يمول الأصول الإنتاجية وخطوط الإنتاج بآجال سداد متوسطة الأجل تناسب عمر المعدة.",
    },
  },
  {
    q: {
      en: "Why do Egyptian banks request proof of income and bank statements?",
      ar: "لماذا تطلب البنوك المصرية إثبات الدخل وكشوف الحساب البنكي؟",
    },
    a: {
      en: "Banks must verify sustainable repayment capacity and Central Bank of Egypt (CBE) Debt Burden Ratio (DBR) standards before extending credit. Organized proofs prevent underwriting delays.",
      ar: "تلتزم البنوك بالتحقق من القدرة المستدامة على السداد وتطبيق ضوابط البنك المركزي المصري لنسبة عبء الدين قبل منح أي تمويل؛ وتنظيم هذه المستندات يمنع تأخير الدراسة.",
    },
  },
  {
    q: {
      en: "What if the bank requests an additional document after submission?",
      ar: "ماذا لو طلب البنك مستنداً إضافياً بعد تقديم الملف؟",
    },
    a: {
      en: "It is a routine step in bank credit underwriting — not a rejection. Money Makers coordinates rapid clarification, document preparation, and prompt follow-up with the bank desk.",
      ar: "هذه خطوة طبيعية تماماً في مرحلة الدراسة الائتمانية ولا تعني الرفض. يقوم فريق موني ميكرز بتنسيق وتجهيز المستند المطلوب بسرعة لضمان استمرار سير الملف بسلاسة.",
    },
  },
  {
    q: {
      en: "When do you pay Money Makers' service fee, and how does it differ from bank fees?",
      ar: "متى تُدفع رسوم خدمة موني ميكرز، وما الفرق بينها وبين مصاريف البنك؟",
    },
    a: {
      en: "Money Makers operates on a transparent success-based facilitation service fee model, agreed in writing before engagement. It covers consultation, file organization, channel alignment, and follow-up — completely separate from interest rates, administrative fees, and insurance charged directly by the lending bank.",
      ar: "تعمل موني ميكرز بنموذج رسوم خدمة تسهيل شفاف قائم على الإنجاز يتم الاتفاق عليه كتابةً قبل البدء، ويغطي الاستشارة وتجهيز الملف والمتابعة — وهو منفصل تماماً عن الفوائد والمصاريف الإدارية والتأمين التي يحددها ويحصلها البنك المانح مباشرة.",
    },
  },
  {
    q: {
      en: "Can Money Makers guarantee bank loan approval?",
      ar: "هل تضمن موني ميكرز موافقة البنك على القرض؟",
    },
    a: {
      en: "No. No legitimate financial intermediary can guarantee bank approval. Money Makers is an independent facilitation partner — not a bank or direct lender. All credit underwriting, interest rates, and final approval decisions rest exclusively with the lending bank.",
      ar: "لا. لا يمكن لأي وسيط تمويل شرعي ضمان موافقة البنك. موني ميكرز شريك وساطة وتسهيل إجراءات مستقل وليست بنكاً أو جهة إقراض مباشر؛ وجميع قرارات التقييم الائتماني وأسعار العائد والموافقة النهائية تخص البنك المانح وحده.",
    },
  },
];
