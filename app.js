/* ================================================================
   معامل بلازما — سكربت الصفحة
   صفحة ستاتيك بالكامل: HTML + CSS + JS. مفيش سيرفر ولا قاعدة بيانات.
   الطلب بيتم على واتساب المعمل — الصفحة مش بتبعت أي بيانات.
   ================================================================ */

/* ================================================================
   ⚙️  الإعدادات — عدّل من هنا وبس (كل حاجة تانية في الملف ده متتلمسش)
   ================================================================ */
const CONFIG = {

  /* ---------- ١) بيانات المعمل اللي تظهر في الصفحة ---------- */
  LAB_NAME: "معامل بلازما",
  LAB_TAGLINE: "تحاليل معملية · إمبابة، الجيزة",
  LAB_PHONE: "01132082205",                 // الرقم اللي بيظهر في الهيدر والفوتر
  LAB_WHATSAPP: "201132082205",             // نفس الرقم بصيغة دولية بدون + (لينك الواتساب)
  LAB_ADDRESS: "٢١ شارع ترعة بشتيل، آخر سهم الدائري، إمبابة، الجيزة",
  LAB_HOURS: "كل يوم من ٩ الصبح لـ٣ الفجر",
  LAB_LOGO: "assets/logo.png",              // شعار المعمل

  /* ---------- ٢) وضع المراجعة ----------
     true  = بيظهر شريط فوق بيقول إن الصفحة نسخة مراجعة.
     false = الشريط بيختفي (يتغير لما المعمل يوافق على النسخة النهائية). */
  REVIEW_MODE: false,

  /* ---------- ٣) طريقة الاستلام ---------- */
  COLLECTION_METHODS: [
    {
      id: "lab",
      name: "في المعمل",
      hint: "تيجي المعمل في أي وقت من ٩ الصبح لـ٣ الفجر."
    },
    {
      id: "home",
      name: "من المنزل",
      hint: "مجانًا — المندوب بيوصل لحد عندك."
    }
  ],

  /* ---------- ٤) طرق الدفع ----------
     الأرقام والأسماء ظاهرة للمراجعة والنسخ اليدوي فقط. الاختيار والنسخ لا يبدآن أي دفع. */
  PAYMENT_METHODS: [
    { id: "instapay", name: "إنستا باي", accountNumber: "01159431354", recipient: "فؤاد", hint: "انسخ الرقم يدويًا عند الحاجة" },
    { id: "vodafone", name: "فودافون كاش", accountNumber: "01050580288", recipient: "أدهم", hint: "انسخ الرقم يدويًا عند الحاجة" },
    { id: "cash", name: "كاش في المعمل أو للمندوب", hint: "تدفع وقت الاستلام أو السحب" }
  ],

  /* ---------- ٥) ملاحظة طريقة الدفع (بتظهر تحت اختيار الدفع) ---------- */
  PAYMENT_NOTE: "الأرقام والأسماء للعرض فقط. تقدر تنسخ الرقم يدويًا؛ الصفحة لا تبدأ أي دفع ولا ترسل بيانات.",

  /* ---------- ٦) استلام النتيجة ----------
     تفضيل على الصفحة بس. مفيش أي نتيجة حقيقية بتوصل من هنا ومفيش أي إرسال. */
  RESULT_DELIVERY: [
    { id: "whatsapp", name: "على واتساب", hint: "المعمل يبعتلك النتيجة على نفس رقم الواتساب." },
    { id: "lab", name: "من المعمل", hint: "تستلم النتيجة من المعمل بنفسك." }
  ],

  /* ---------- ٧) خدمات التمريض المنزلي ----------
     الأسماء والأوصاف دي جاية من قائمة المعمل زي ما اتبعتت بالحرف: نفس الصياغة،
     نفس الترتيب، من غير ترجمة ولا إعادة صياغة ولا إضافات. مفيش أسعار تمريض
     على الصفحة، ومفيش أي ملاحظات داخلية أو إشارة للشيت.
     ١٥ بند: بند «سحب عينات» اتشال لأنه كان مكرر مع خطوة سحب العينة (في المعمل / من المنزل).
     ٤ بنود description فاضي عن قصد (اختبار حساسية، محلول حديد، محلول واختبار حساسية،
     تعليق دم): الكارت بيعرض الاسم بس، والنص الكامل محفوظ بالحرف في README-AR.md.
     supplies: true على ٤ خدمات بس، وبيظهر معاها اختيار «المستلزمات معايا» / «محتاج المستلزمات».
     الاختيار شكلي: مش بيغيّر سعر ومش بيضيف أي حاجة للينك واتساب. */
  NURSING_SERVICES: [
    { id: "ns-01", name: "تركيب المحاليل", description: "تركيب محلول وريدي في المنزل", supplies: true },
    { id: "ns-02", name: "تركيب كانيولا", description: "تركيب كانيولا وريدية", supplies: true },
    { id: "ns-03", name: "تركيب قسطرة", description: "تركيب قسطرة بولية", supplies: true },
    { id: "ns-04", name: "تركيب رايل", description: "تركيب رايل", supplies: false },
    { id: "ns-05", name: "قياس ضغط", description: "قياس ضغط الدم", supplies: false },
    { id: "ns-06", name: "قياس سكر", description: "قياس سكر الدم", supplies: false },
    { id: "ns-07", name: "جلسات استنشاق", description: "جلسة استنشاق بالجهاز", supplies: true },
    { id: "ns-08", name: "حجامة على جسم كامل", description: "جلسة حجامة كاملة", supplies: false },
    { id: "ns-09", name: "اختبار حساسية", description: "اختبار حساسية قبل الحقن أو المحاليل", supplies: false },
    { id: "ns-10", name: "حقن وريد", description: "حقن في الوريد", supplies: false },
    { id: "ns-11", name: "حقن تحت الجلد", description: "حقن تحت الجلد", supplies: false },
    { id: "ns-12", name: "حقن عضل", description: "حقن عضلي", supplies: false },
    { id: "ns-13", name: "محلول حديد", description: "محلول حديد وريدي مع اختبار حساسية قبله", supplies: false },
    { id: "ns-14", name: "محلول واختبار حساسية", description: "محلول مع اختبار حساسية قبل التعليق", supplies: false },
    { id: "ns-15", name: "تعليق دم", description: "تعليق دم مع متابعة الحرارة كل نصف ساعة", supplies: false }
  ],

  /* ---------- ٦) تصنيفات التحاليل ---------- */
  CATEGORIES: [
    { id: "all", name: "كل التحاليل" },
    { id: "packages", name: "الباقات" },
    { id: "blood", name: "الدم" },
    { id: "sugar", name: "السكر" },
    { id: "vitamins", name: "الفيتامينات والمعادن" },
    { id: "hormones", name: "الهرمونات" },
    { id: "organs", name: "وظائف الأعضاء" }
  ],

  /* ---------- ٧) قائمة التحاليل والباقات ----------
     kind: "test" = تحليل فردي (من غير سعر خالص)،
           "package" = باقة بسعر ثابت (price)،
           "service" = خدمة منزلية.
     التحاليل الفردية ملهاش سعر في الصفحة ولا في الكود، والمعمل بيرد بسعرها على واتساب.
     turnaround (مدة ظهور النتيجة) و requirements (شروط التحليل): فاضيين دلوقتي،
     ومش بيتعرضوا على الصفحة خالص طول ما هما فاضيين — مفيش Placeholder ولا «سيتم التحديث». */
  TESTS: [
    { id: "cbc",      name: "صورة الدم الكاملة",        en: "CBC",                  cat: "blood",    kind: "test", turnaround: "", requirements: "" },
    { id: "hba1c",    name: "السكر التراكمي",           en: "HbA1c",                cat: "sugar",    kind: "test", turnaround: "", requirements: "" },
    { id: "ferritin", name: "مخزون الحديد",             en: "Ferritin",             cat: "vitamins", kind: "test", turnaround: "", requirements: "" },
    { id: "vitd3",    name: "فيتامين د٣",               en: "Vitamin D3",           cat: "vitamins", kind: "test", turnaround: "", requirements: "" },
    { id: "ca-total", name: "الكالسيوم الكلي",          en: "Calcium Total",        cat: "vitamins", kind: "test", turnaround: "", requirements: "" },
    { id: "ca-ion",   name: "الكالسيوم المتأين",        en: "Calcium Ionized",      cat: "vitamins", kind: "test", turnaround: "", requirements: "" },
    { id: "ph",       name: "الفسفور",                  en: "Phosphorus (PH)",      cat: "vitamins", kind: "test", turnaround: "", requirements: "" },
    { id: "mg",       name: "الماغنسيوم",               en: "Mg",                   cat: "vitamins", kind: "test", turnaround: "", requirements: "" },
    { id: "alp",      name: "إنزيم الفوسفاتيز القلوي",  en: "Alkaline Phosphatase", cat: "organs",   kind: "test", turnaround: "", requirements: "" },
    { id: "pth",      name: "هرمون الغدة الجاردرقية",   en: "PTH",                  cat: "hormones", kind: "test", turnaround: "", requirements: "" },

    /* بقية تحاليل شيت المعمل — من غير أسعار */
    { id: "hb", name: "نسبه الانيميا في الجسم", en: "HB%", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "lipid-profile", name: "ملف الدهون", en: "Lipid Profile", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "asot", name: "التهابات الروماتزم", en: "ASOT", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "crp", name: "التهابات عامتا", en: "CRP", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "esr", name: "نسبه الالتهابات في جسم", en: "ESR", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "iron", name: "حديد", en: "Iron", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "rf", name: "التهابات الروماتويد", en: "RF", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "hiv-ab", name: "فيروس الايدز", en: "Hiv ab", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "hbs-ab", name: "فيروس بي", en: "HBs ab", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "hcv-ab", name: "فيروس سي", en: "Hcv ab", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "pcr", name: "تحليل نسبه الفيروسات", en: "pcr", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "ana", name: "مؤشرات مرض المناعه", en: "ANA", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "g6pd", name: "انيميا الفول", en: "G6PD", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "pt", name: "سيولة الدم", en: "PT", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "ptt", name: "سيولة الدم", en: "PTT", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "inr", name: "زمن التخثر", en: "INR", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "anti-ccp", name: "الروماتويد", en: "Anti ccp", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "fdp", name: "نواتج تكسير الفيبرين", en: "FDP", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "fibriogen-level", name: "الفيبرينوجين", en: "Fibriogen Level.", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "diret-coombs", name: "كومبس مباشر", en: "Diret Coombs", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "indrect-coombs", name: "كومبس غير مباشر", en: "InDrect coombs", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "lupus-anticoagulant", name: "مرض الذئبه", en: "Lupus Anticoagulant", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "blood-c-s", name: "مزرعة الدم", en: "Blood c/s", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "abo", name: "فصيلة دم", en: "ABO", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "c3", name: "مناعه", en: "C3", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "c4", name: "مناعه", en: "C4", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "total-ige", name: "حساسيه", en: "Total IgE", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "total-igm", name: "مناعه", en: "Total Igm", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "total-iga", name: "مناعه", en: "Total IgA", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "plt", name: "صفائح", en: "PLT", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "drug", name: "مخدرات", en: "Drug", cat: "blood", kind: "test", turnaround: "", requirements: "" },
    { id: "fbs", name: "سكر صايم", en: "FBS", cat: "sugar", kind: "test", turnaround: "", requirements: "" },
    { id: "rbs", name: "سكر عشوني", en: "RBS", cat: "sugar", kind: "test", turnaround: "", requirements: "" },
    { id: "ppbs", name: "سكر فاطر", en: "PPBS", cat: "sugar", kind: "test", turnaround: "", requirements: "" },
    { id: "homa-ir", name: "مقاومة الانسولين", en: "HOMA-IR", cat: "sugar", kind: "test", turnaround: "", requirements: "" },
    { id: "k", name: "بوتاسيوم", en: "K", cat: "vitamins", kind: "test", turnaround: "", requirements: "" },
    { id: "na", name: "صوديوم", en: "Na", cat: "vitamins", kind: "test", turnaround: "", requirements: "" },
    { id: "zinc", name: "الزنك", en: "Zinc", cat: "vitamins", kind: "test", turnaround: "", requirements: "" },
    { id: "chlorids-cl", name: "الكلور", en: "chlorids (cl)", cat: "vitamins", kind: "test", turnaround: "", requirements: "" },
    { id: "vitamin-b12", name: "فيتامين ب12", en: "Vitamin B12", cat: "vitamins", kind: "test", turnaround: "", requirements: "" },
    { id: "tsh", name: "الغده الدرقيه", en: "TSH", cat: "hormones", kind: "test", turnaround: "", requirements: "" },
    { id: "free-t3", name: "الغده الدرقيه", en: "Free T3", cat: "hormones", kind: "test", turnaround: "", requirements: "" },
    { id: "free-t4", name: "الغده الدرقيه", en: "Free T4", cat: "hormones", kind: "test", turnaround: "", requirements: "" },
    { id: "pregnancy-test", name: "تحليل حمل عادي", en: "Pregnancy test", cat: "hormones", kind: "test", turnaround: "", requirements: "" },
    { id: "b-hcg", name: "حمل رقمي", en: "B-HCG", cat: "hormones", kind: "test", turnaround: "", requirements: "" },
    { id: "fsh", name: "غده نخاميه", en: "FSH", cat: "hormones", kind: "test", turnaround: "", requirements: "" },
    { id: "lh", name: "غده نخاميه", en: "LH", cat: "hormones", kind: "test", turnaround: "", requirements: "" },
    { id: "e2", name: "الاستروجين", en: "E2", cat: "hormones", kind: "test", turnaround: "", requirements: "" },
    { id: "testosterone-total", name: "هرمون ذكوره", en: "testosterone ( total )", cat: "hormones", kind: "test", turnaround: "", requirements: "" },
    { id: "testosterone-freel", name: "هرمون ذكور", en: "testosterone ( freel )", cat: "hormones", kind: "test", turnaround: "", requirements: "" },
    { id: "amh", name: "مخزون المبياض", en: "AMH", cat: "hormones", kind: "test", turnaround: "", requirements: "" },
    { id: "cortisol-am", name: "كورتيزول", en: "Cortisol ( Am )", cat: "hormones", kind: "test", turnaround: "", requirements: "" },
    { id: "cortisol-pm", name: "كورتيزول", en: "Cortisol ( Pm )", cat: "hormones", kind: "test", turnaround: "", requirements: "" },
    { id: "prolactin", name: "هرمون اللبن", en: "Prolactin", cat: "hormones", kind: "test", turnaround: "", requirements: "" },
    { id: "progesterone", name: "بروجيسترون ( هرمون الحمل )", en: "Progesterone", cat: "hormones", kind: "test", turnaround: "", requirements: "" },
    { id: "acth-am", name: "تحفيز افراز من الكظرية الكورتيزول", en: "ACTH ( AM )", cat: "hormones", kind: "test", turnaround: "", requirements: "" },
    { id: "acth-pm", name: "تحفيز افراز من الكظرية الكورتيزول", en: "ACTH ( PM )", cat: "hormones", kind: "test", turnaround: "", requirements: "" },
    { id: "creatinine", name: "انزيم كلي", en: "CREATININE", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "urea", name: "انزيم كلي", en: "UREA", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "uric-acid", name: "مرض النقرص", en: "URIC ACID", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "ast", name: "انزيم كبد", en: "AST", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "alt", name: "انزيم كبد", en: "ALT", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "bilirubin-total-direct", name: "الصفره", en: "Bilirubin ( Total+ Direct )", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "psa-total", name: "بروستاتا الكلي", en: "PSA Total", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "psa-free", name: "بروستاتا الحر", en: "PSA Free", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "a-c-ratio", name: "زلال في البول", en: "A/c ratio", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "ggt", name: "انزيم الكبد", en: "GGT", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "amylas", name: "التهاب البنكرياس", en: "Amylas", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "lipase", name: "التهاب البنكرياس", en: "Lipase", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "occult-blood-in-stool", name: "دم خفي في البراز", en: "Occult blood in stool", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "h-pylori-in-serum", name: "جرثومه المعده بالدم", en: "H pylori in serum", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "egfr", name: "معدل فتره الكلي", en: "EGFR", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "calprotectin-in-stool", name: "التهاب القاولون", en: "Calprotectin in stool", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "microalbumin-in-24h", name: "زلال دقيق في البول", en: "Microalbumin in 24h", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "ck-mp", name: "انزيمات قلب", en: "CK MP", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "troponin", name: "انزيمات قلب", en: "TROPONIN", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "albumin", name: "بروتين الكبد والكلي", en: "Albumin", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "ldh", name: "انزيم التكسير للدم", en: "LDH", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "ck-total", name: "انزيم القلب والعضلات", en: "ck ( total )", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "total-protein", name: "بروتين الكلي", en: "total protein", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "urine-c-r", name: "مزرعة بول", en: "Urine c/r", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "stool-c-s", name: "مزرعة براز", en: "Stool c/s", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "stool", name: "براز", en: "Stool", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "urine", name: "بول", en: "Urine", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "pus-c-s", name: "مزرعه صديد", en: "Pus c/s", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "sputum-c-s", name: "مزرعه بلغم", en: "Sputum c/s", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "vaginal-swap-discharge-c-s", name: "مسحة مهبليه", en: "Vaginal swap discharge c/s", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "h-pylori-ag-in-stool", name: "جرثومة معده في البراز", en: "H pylori (Ag) in stool", cat: "organs", kind: "test", turnaround: "", requirements: "" },
    { id: "amonia", name: "الامونيا", en: "Amonia", cat: "organs", kind: "test", turnaround: "", requirements: "" },

    {
      id: "pkg-bone",
      name: "باقة تحاليل العظام",
      en: "٧ تحاليل لمتابعة صحة العظام",
      cat: "packages",
      kind: "package",
      price: 666,
      turnaround: "",
      requirements: "",
    },
    {
      id: "pkg-full",
      name: "الباقة الشاملة",
      en: "٢٠ تحليل بالمجمل",
      cat: "packages",
      kind: "package",
      price: 1450,
      turnaround: "",
      requirements: "",
      badge: "١٩ تحليل + فيتامين د٣ مجانًا",
      /* محتوى الباقة زي ما مكتوب في فلاير المعمل بالحرف: ١٩ تحليل في ٦ مجموعات،
         مع فيتامين د٣ المجاني اللي مكتوب في الشارة فوق.
         الأسماء والأختصارات اللاتينية زي ما هي في الفلاير، ومن غير أي سعر لأي تحليل. */
      contents: [
        { title: "صورة الدم والحديد", tests: ["صورة دم كاملة (CBC)", "مخزون الحديد (Ferritin)"] },
        { title: "السكر", tests: ["السكر العشوائي (RBG)", "السكر التراكمي (HbA1c)"] },
        { title: "دهون وصحة القلب", tests: ["الكوليسترول الكلي", "الدهون الثلاثية", "الكوليسترول النافع HDL", "الكوليسترول الضار LDL", "جزء من الدهون الثلاثية VLDL"] },
        { title: "وظائف الكبد", tests: ["إنزيم الكبد ALT", "إنزيم الكبد AST", "البيليروبين الكلي", "البيليروبين المباشر", "الألبومين"] },
        { title: "المعادن والعناصر المهمة", tests: ["الكالسيوم", "المغنيسيوم", "البوتاسيوم"] },
        { title: "مؤشرات الالتهاب", tests: ["سرعة الترسيب ESR", "بروتين الالتهاب CRP"] }
      ]
    },

  ],

  /* ---------- ٨) بيانات معاينة رسالة الواتساب ----------
     دي بيانات تجريبية بتظهر في معاينة الرسالة جوه الصفحة بس.
     مفيش أي بيانات حقيقية بتتحفظ ولا بتتبعت من الصفحة. */
  PREVIEW_SAMPLE: {
    name: "اسم تجريبي",
    phone: "01xxxxxxxxx",
    tests: ["صورة الدم الكاملة", "فيتامين د٣", "باقة تحاليل العظام"],
    collectionId: "home",
    paymentId: "vodafone",
    resultDeliveryId: "whatsapp"
  }
};

/* ================================================================
   من هنا وطالع: كود الصفحة. مش محتاج تعديل.
   ================================================================ */

const state = {
  query: "",
  category: "all",
  selected: new Set(),
  collection: null,
  payment: null,
  delivery: null,
  nursing: new Set(),
  nursingSupplies: {}
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const el = {
  form: $("#orderForm"),
  grid: $("#testsGrid"),
  chips: $("#categoryChips"),
  search: $("#searchInput"),
  searchClear: $("#searchClear"),
  resultCount: $("#resultCount"),
  empty: $("#emptyState"),
  cartBar: $("#cartBar"),
  cartCount: $("#cartCount"),
  cartLabel: $("#cartLabel"),
  summaryList: $("#summaryList"),
  summaryCollection: $("#summaryCollection"),
  summaryDelivery: $("#summaryDelivery"),
  summaryNursingRow: $("#summaryNursingRow"),
  summaryNursing: $("#summaryNursing"),
  summaryPayment: $("#summaryPayment"),
  collectionOptions: $("#collectionOptions"),
  deliveryOptions: $("#deliveryOptions"),
  nursingOptions: $("#nursingOptions"),
  payOptions: $("#payOptions"),
  paymentHint: $("#paymentHint"),
  addressField: $("#addressField"),
  addressInput: $("#patientAddress"),
  submitBtn: $("#submitBtn"),
  copyOrderBtn: $("#copyOrderBtn"),
  status: $("#status"),
  banner: $("#reviewBanner"),
  waPreviewBubble: $("#waPreviewBubble")
};

/* ------------------------- أدوات مساعدة ------------------------- */

const byId = (list, id) => list.find((item) => item.id === id) || null;

function digits(value) {
  return String(value == null ? "" : value).replace(/[^\d]/g, "");
}

/* لينك واتساب المعمل: محادثة فاضية، من غير أي query string.
   مفيش أي بيانات مريض بتتحط في الرابط — ولا الاسم ولا السن ولا التحاليل. */
function waLink(text) {
  const base = "https://wa.me/" + digits(CONFIG.LAB_WHATSAPP);
  return text ? base + "?text=" + encodeURIComponent(text) : base;
}

/** تطبيع النص العربي للبحث: شيل التشكيل ووحّد الألف والياء والتاء المربوطة */
function normalize(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/\s+/g, " ")
    .trim();
}

function money(value) {
  return Number(value).toLocaleString("en-US") + " ج.م";
}

function testById(id) {
  return CONFIG.TESTS.find((t) => t.id === id) || null;
}

function selectedTests() {
  return CONFIG.TESTS.filter((t) => state.selected.has(t.id));
}

/** عدد البنود على الصفحة: تحاليل فردية + باقات + خدمات منزلية */
function catalogCounts() {
  const counts = { tests: 0, packages: 0, services: 0 };
  CONFIG.TESTS.forEach((t) => {
    if (t.kind === "package") counts.packages += 1;
    else if (t.kind === "service") counts.services += 1;
    else counts.tests += 1;
  });
  return counts;
}

function servicesLabel(n) {
  if (n === 1) return "خدمة منزلية";
  if (n === 2) return "خدمتين منزليتين";
  return `${n} خدمات منزلية`;
}

/** نص عدّاد سكشن التحاليل لما كل البنود ظاهرة — نفس أرقام الهيرو */
function allItemsLabel() {
  const c = catalogCounts();
  const items = c.tests + c.packages;
  const total = items + c.services;
  if (!c.services) return `كل البنود (${total}): ${items} تحليل وباقة`;
  return `كل البنود (${total}): ${items} تحليل وباقة + ${servicesLabel(c.services)}`;
}

/* ------------------------- تجهيز بيانات المعمل في الصفحة ------------------------- */

function applyLabDetails() {
  $("#labName").textContent = CONFIG.LAB_NAME;
  $("#labTagline").textContent = CONFIG.LAB_TAGLINE;
  $("#footerLabName").textContent = CONFIG.LAB_NAME;
  $("#footerAddress").textContent = CONFIG.LAB_ADDRESS;
  $("#footerHours").textContent = CONFIG.LAB_HOURS;
  $("#heroAddress").textContent = CONFIG.LAB_ADDRESS;
  $("#heroHours").textContent = CONFIG.LAB_HOURS;
  $("#labPhone").textContent = CONFIG.LAB_PHONE;
  $("#footerWhatsappNum").textContent = CONFIG.LAB_PHONE;

  $("#brandLogo").src = CONFIG.LAB_LOGO;
  $("#heroLogo").src = CONFIG.LAB_LOGO;

  const href = waLink();
  ["#phoneLink", "#footerWhatsapp"].forEach((sel) => {
    const node = $(sel);
    if (!node) return;
    node.href = href;
    node.hidden = false;
  });

  const counts = catalogCounts();
  $("#testCountBadge").textContent = String(counts.tests + counts.packages);
  $("#totalCountBadge").textContent = String(counts.tests + counts.packages + counts.services);

  if (CONFIG.REVIEW_MODE && el.banner) el.banner.hidden = false;
}

/* ------------------------- سكشن التحاليل ------------------------- */

function renderChips() {
  el.chips.innerHTML = "";
  CONFIG.CATEGORIES.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip" + (state.category === cat.id ? " is-active" : "");
    btn.textContent = cat.name;
    btn.dataset.cat = cat.id;
    btn.setAttribute("aria-pressed", String(state.category === cat.id));
    btn.addEventListener("click", () => {
      state.category = cat.id;
      renderChips();
      renderTests();
    });
    el.chips.appendChild(btn);
  });
}

function filteredTests() {
  const q = normalize(state.query);
  const list = CONFIG.TESTS.filter((t) => {
    if (state.category !== "all" && t.cat !== state.category) return false;
    if (!q) return true;
    return normalize([t.name, t.en, t.id].join(" ")).includes(q);
  });

  /* الباقات الأول، بعدها التحاليل، بعدها الخدمات */
  const order = { package: 0, test: 1, service: 2 };
  return list.sort((a, b) => (order[a.kind] ?? 1) - (order[b.kind] ?? 1));
}

/* أرقام عربية-هندية لترتيب مجموعات الباقة (١…٦) */
const AR_NUMERALS = ["١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩", "١٠"];

function arabicNumeral(n) {
  return AR_NUMERALS[n - 1] || String(n);
}

/** سكشن «اللي جوه الباقة» — بيتفتح ويقفل، ومابيغيّرش اختيار الباقة نفسها */
function packageContents(test) {
  const more = document.createElement("div");
  more.className = "test-card__more";

  /* أي كليك جوه السكشن مايعلّمش/يشيل الباقة: مانع الانتشار بيمنع وصول الحدث للكارت،
     ومانع السلوك الافتراضي بيلغي تفعيل الـ label (اللي بيعلّم الـ checkbox). */
  more.addEventListener("click", (event) => {
    event.stopPropagation();
    event.preventDefault();
  });

  const panelId = "pkgContents-" + test.id;

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "test-card__toggle";
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-controls", panelId);

  const toggleLabel = document.createElement("span");
  toggleLabel.className = "test-card__toggle-label";
  toggleLabel.textContent = "اللي جوه الباقة";

  const chevron = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  chevron.setAttribute("viewBox", "0 0 24 24");
  chevron.setAttribute("fill", "none");
  chevron.setAttribute("stroke", "currentColor");
  chevron.setAttribute("stroke-width", "2.2");
  chevron.setAttribute("stroke-linecap", "round");
  chevron.setAttribute("stroke-linejoin", "round");
  chevron.setAttribute("aria-hidden", "true");
  const chevronPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
  chevronPath.setAttribute("d", "m6 9 6 6 6-6");
  chevron.appendChild(chevronPath);

  toggle.append(toggleLabel, chevron);

  const panel = document.createElement("div");
  panel.className = "test-card__contents";
  panel.id = panelId;
  panel.hidden = true;

  const groups = document.createElement("ul");
  groups.className = "contents__groups";

  test.contents.forEach((group, index) => {
    const item = document.createElement("li");
    item.className = "contents__group";

    const title = document.createElement("span");
    title.className = "contents__group-title";

    const num = document.createElement("span");
    num.className = "contents__num";
    num.setAttribute("aria-hidden", "true");
    num.textContent = arabicNumeral(index + 1) + ".";

    const titleText = document.createElement("span");
    titleText.textContent = group.title;

    title.append(num, titleText);

    const tests = document.createElement("ul");
    tests.className = "contents__tests";
    group.tests.forEach((name) => {
      const line = document.createElement("li");
      line.textContent = name;
      tests.appendChild(line);
    });

    item.append(title, tests);
    groups.appendChild(item);
  });

  panel.appendChild(groups);

  toggle.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    const willOpen = panel.hidden;
    panel.hidden = !willOpen;
    toggle.setAttribute("aria-expanded", String(willOpen));
    more.classList.toggle("is-open", willOpen);
  });

  more.append(toggle, panel);
  return more;
}

function renderTests() {
  const list = filteredTests();
  el.grid.innerHTML = "";

  list.forEach((test) => {
    const label = document.createElement("label");
    label.className = "test-card" + (state.selected.has(test.id) ? " is-selected" : "");
    if (test.kind === "package") label.classList.add("test-card--package");
    label.dataset.id = test.id;

    const input = document.createElement("input");
    input.type = "checkbox";
    input.className = "test-card__input";
    input.value = test.id;
    input.checked = state.selected.has(test.id);
    input.addEventListener("change", () => {
      if (input.checked) state.selected.add(test.id);
      else state.selected.delete(test.id);
      label.classList.toggle("is-selected", input.checked);
      syncOrder();
    });

    const check = document.createElement("span");
    check.className = "test-card__check";
    check.setAttribute("aria-hidden", "true");

    const body = document.createElement("span");
    body.className = "test-card__body";

    const name = document.createElement("span");
    name.className = "test-card__name";
    name.textContent = test.name;
    body.appendChild(name);

    if (test.badge) {
      const badge = document.createElement("span");
      badge.className = "test-card__badge";
      badge.textContent = test.badge;
      body.appendChild(badge);
    }

    if (test.en) {
      const en = document.createElement("span");
      en.className = "test-card__en";
      en.textContent = test.en;
      body.appendChild(en);
    }

    label.append(input, check, body);

    /* السعر بيظهر على الباقات بس. التحاليل الفردية من غير سعر خالص. */
    if (test.kind === "package" && typeof test.price === "number") {
      const price = document.createElement("span");
      price.className = "test-card__price";
      price.innerHTML = `${Number(test.price).toLocaleString("en-US")} <small>ج.م</small>`;
      label.appendChild(price);
    } else if (test.free) {
      const tag = document.createElement("span");
      tag.className = "test-card__free";
      tag.textContent = "مجانًا";
      label.appendChild(tag);
    }

    /* الباقات اللي ليها محتوى معروف: سكشن بيتفتح ويقفل تحت الكارت */
    if (Array.isArray(test.contents) && test.contents.length) {
      label.appendChild(packageContents(test));
    }

    el.grid.appendChild(label);
  });

  el.empty.hidden = list.length > 0;
  el.resultCount.textContent =
    list.length === CONFIG.TESTS.length
      ? allItemsLabel()
      : list.length === 0
        ? "مفيش نتائج"
        : `${list.length} ${list.length === 1 ? "نتيجة" : "نتائج"}`;
}

/* ------------------------- الملخص والسلة ------------------------- */

function syncOrder() {
  const chosen = selectedTests();

  el.summaryList.innerHTML = "";
  if (!chosen.length) {
    const li = document.createElement("li");
    li.className = "summary__empty";
    li.textContent = "لسه مختارتش أي تحليل.";
    el.summaryList.appendChild(li);
  } else {
    chosen.forEach((t) => {
      const li = document.createElement("li");
      const name = document.createElement("span");
      name.textContent = t.name;
      li.appendChild(name);
      el.summaryList.appendChild(li);
    });
  }

  const collection = byId(CONFIG.COLLECTION_METHODS, state.collection);
  const payment = byId(CONFIG.PAYMENT_METHODS, state.payment);
  const delivery = byId(CONFIG.RESULT_DELIVERY, state.delivery);
  const nursingList = CONFIG.NURSING_SERVICES.filter((s) => state.nursing.has(s.id));

  el.summaryCollection.textContent = collection ? collection.name : "—";
  el.summaryDelivery.textContent = delivery ? delivery.name : "—";
  el.summaryPayment.textContent = payment ? payment.name : "—";

  /* صف التمريض بيظهر بس لو اتختارت خدمة حقيقية من القائمة المعتمدة. */
  el.summaryNursingRow.hidden = nursingList.length === 0;
  el.summaryNursing.textContent = nursingList.length ? nursingList.map((s) => s.name).join("، ") : "—";
  renderPreview();

  el.cartCount.textContent = String(chosen.length);
  el.cartLabel.textContent = chosen.length === 1 ? "بند مختار" : "بنود مختارة";
  el.cartBar.hidden = chosen.length === 0;
  document.body.classList.toggle("has-cart", chosen.length > 0);
  syncBottomSpace();

  syncAddressField(collection);
}

/** مساحة تحت الصفحة قدّ شريط السلة بالظبط، عشان آخر سطر في الفوتر مايتغطاش */
function syncBottomSpace() {
  if (el.cartBar.hidden) {
    document.body.style.paddingBottom = "";
    return;
  }
  const barHeight = el.cartBar.offsetHeight || 0;
  document.body.style.paddingBottom = barHeight + 20 + "px";
}

function syncAddressField(collection) {
  const needsAddress = collection && collection.id === "home";
  el.addressField.hidden = !needsAddress;
  el.addressInput.required = !!needsAddress;
  if (!needsAddress) {
    el.addressInput.value = "";
    clearError("patientAddress");
  }
}

/* ------------------------- الاستلام والدفع ------------------------- */

const PAY_ICONS = {
  instapay: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M2.5 10h19"/><path d="M6.5 15h4"/></svg>',
  wallet:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 18.5h3"/><path d="M9 6.5h6"/></svg>',
  cash:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6 12h.01M18 12h.01"/></svg>',
  lab:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v6.5L5.6 17a3 3 0 0 0 2.6 4.5h7.6A3 3 0 0 0 18.4 17L14 9.5V3"/><path d="M7.2 15h9.6"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 11.7a8.4 8.4 0 0 1-12.4 7.4L3.5 20.5l1.4-4.5A8.4 8.4 0 1 1 20.5 11.7Z"/><path d="M8.8 8.6c.3-.6.6-.6.9-.6h.5c.2 0 .4 0 .6.5l.7 1.6c.1.2 0 .4-.1.5l-.5.6c-.1.1-.2.3-.1.5.4.7 1.2 1.5 1.9 1.9.2.1.4.1.5-.1l.6-.6c.1-.2.3-.2.5-.1l1.6.7c.2.1.3.2.3.4v.5c0 .6-.6 1.2-1.2 1.3-.6.1-1.3 0-2.4-.5a9.6 9.6 0 0 1-3.9-3.7c-.4-.9-.4-1.6-.3-2.1Z"/></svg>',
  home:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 10.5 12 3.5l8.5 7"/><path d="M6 10v9.5h12V10"/><path d="M10 19.5v-5h4v5"/></svg>'
};

function payIcon(id) {
  if (id === "instapay") return PAY_ICONS.instapay;
  if (id === "cash") return PAY_ICONS.cash;
  return PAY_ICONS.wallet;
}

function renderCollection() {
  el.collectionOptions.innerHTML = "";
  CONFIG.COLLECTION_METHODS.forEach((method) => {
    const label = document.createElement("label");
    label.className = "pick-option" + (state.collection === method.id ? " is-selected" : "");
    label.dataset.id = method.id;

    const input = document.createElement("input");
    input.type = "radio";
    input.name = "collection_method";
    input.value = method.name;
    input.checked = state.collection === method.id;
    input.addEventListener("change", () => {
      state.collection = method.id;
      renderCollection();
      clearError("collection_method");
      syncOrder();
    });

    const icon = document.createElement("span");
    icon.className = "pick-option__icon";
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = PAY_ICONS[method.id] || PAY_ICONS.lab;

    const text = document.createElement("span");
    text.className = "pick-option__text";
    const name = document.createElement("span");
    name.className = "pick-option__name";
    name.textContent = method.name;
    const hint = document.createElement("span");
    hint.className = "pick-option__hint";
    hint.textContent = method.hint;
    text.append(name, hint);

    label.append(input, icon, text);
    el.collectionOptions.appendChild(label);
  });
}

/* خدمة التمريض المنزلي: الاختيارات بتيجي من CONFIG.NURSING_SERVICES زي ما المعمل بعتها.
   الاختيار متعدد، ومفيش أسعار تمريض على الصفحة.
   لو الوصف فاضي في الإعدادات، الكارت بيعرض الاسم بس من غير سطر وصف.
   اختيار المستلزمات بيظهر بس للخدمات اللي عليها supplies: true، وشكلي بحت:
   مش بيغيّر سعر، ومش بيضيف أي حاجة للينك واتساب. */
function renderNursing() {
  if (!el.nursingOptions) return;
  el.nursingOptions.innerHTML = "";

  CONFIG.NURSING_SERVICES.forEach((service) => {
    const card = document.createElement("div");
    card.className = "nursing-card" + (state.nursing.has(service.id) ? " is-selected" : "");
    card.dataset.id = service.id;

    const head = document.createElement("label");
    head.className = "nursing-card__head";

    const input = document.createElement("input");
    input.type = "checkbox";
    input.className = "nursing-card__input";
    input.value = service.name;
    input.checked = state.nursing.has(service.id);

    const check = document.createElement("span");
    check.className = "nursing-card__check";
    check.setAttribute("aria-hidden", "true");

    const body = document.createElement("span");
    body.className = "nursing-card__body";

    const name = document.createElement("span");
    name.className = "nursing-card__name";
    name.textContent = service.name;
    body.appendChild(name);

    if (service.description) {
      const desc = document.createElement("span");
      desc.className = "nursing-card__desc";
      desc.textContent = service.description;
      body.appendChild(desc);
    }

    head.append(input, check, body);
    card.appendChild(head);

    let suppliesBox = null;
    if (service.supplies) {
      suppliesBox = document.createElement("div");
      suppliesBox.className = "nursing-card__supplies";
      suppliesBox.hidden = !input.checked;
      buildSuppliesChoice(suppliesBox, service);
      card.appendChild(suppliesBox);
    }

    input.addEventListener("change", () => {
      if (input.checked) {
        state.nursing.add(service.id);
      } else {
        state.nursing.delete(service.id);
        delete state.nursingSupplies[service.id];
        if (suppliesBox) buildSuppliesChoice(suppliesBox, service);
      }
      card.classList.toggle("is-selected", input.checked);
      if (suppliesBox) suppliesBox.hidden = !input.checked;
      syncOrder();
    });

    el.nursingOptions.appendChild(card);
  });
}

/* اختيار المستلزمات: شكلي بس. مش داخل في السعر ولا في النص المنسوخ ولا في لينك واتساب. */
function buildSuppliesChoice(box, service) {
  box.innerHTML = "";

  const label = document.createElement("span");
  label.className = "supplies__label";
  label.textContent = "المستلزمات";

  const group = document.createElement("div");
  group.className = "supplies";

  [
    { id: "mine", name: "المستلزمات معايا" },
    { id: "needed", name: "محتاج المستلزمات" }
  ].forEach((option) => {
    const pill = document.createElement("label");
    pill.className = "supplies__option" + (state.nursingSupplies[service.id] === option.id ? " is-selected" : "");

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "supplies-" + service.id;
    radio.value = option.id;
    radio.checked = state.nursingSupplies[service.id] === option.id;
    radio.addEventListener("change", () => {
      state.nursingSupplies[service.id] = option.id;
      Array.from(group.children).forEach((child) => {
        child.classList.toggle("is-selected", child.querySelector("input").checked);
      });
      syncOrder();
    });

    const text = document.createElement("span");
    text.textContent = option.name;

    pill.append(radio, text);
    group.appendChild(pill);
  });

  box.append(label, group);
}

/* استلام النتيجة: اختيار تفضيل بس، ومفيش أي إرسال أو حفظ. */
function renderDelivery() {
  el.deliveryOptions.innerHTML = "";
  CONFIG.RESULT_DELIVERY.forEach((method) => {
    const label = document.createElement("label");
    label.className = "pick-option" + (state.delivery === method.id ? " is-selected" : "");
    label.dataset.id = method.id;

    const input = document.createElement("input");
    input.type = "radio";
    input.name = "result_delivery";
    input.value = method.name;
    input.checked = state.delivery === method.id;
    input.addEventListener("change", () => {
      state.delivery = method.id;
      renderDelivery();
      syncOrder();
    });

    const icon = document.createElement("span");
    icon.className = "pick-option__icon";
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = method.id === "whatsapp" ? PAY_ICONS.whatsapp : PAY_ICONS.lab;

    const text = document.createElement("span");
    text.className = "pick-option__text";
    const name = document.createElement("span");
    name.className = "pick-option__name";
    name.textContent = method.name;
    const hint = document.createElement("span");
    hint.className = "pick-option__hint";
    hint.textContent = method.hint;
    text.append(name, hint);

    label.append(input, icon, text);
    el.deliveryOptions.appendChild(label);
  });
}

function renderPayments() {
  el.payOptions.innerHTML = "";
  CONFIG.PAYMENT_METHODS.forEach((method) => {
    const choice = document.createElement("div");
    choice.className = "payment-option" + (state.payment === method.id ? " is-selected" : "");

    const input = document.createElement("input");
    input.type = "radio";
    input.name = "payment_method";
    input.id = "payment-" + method.id;
    input.value = method.name;
    input.checked = state.payment === method.id;
    input.addEventListener("change", () => {
      state.payment = method.id;
      renderPayments();
      clearError("payment_method");
      syncOrder();
    });

    const label = document.createElement("label");
    label.className = "payment-option__label";
    label.htmlFor = input.id;

    const icon = document.createElement("span");
    icon.className = "pick-option__icon";
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = payIcon(method.id);

    const text = document.createElement("span");
    text.className = "pick-option__text";
    const name = document.createElement("span");
    name.className = "pick-option__name";
    name.textContent = method.name;
    const hint = document.createElement("span");
    hint.className = "pick-option__hint";
    hint.textContent = method.hint;
    text.append(name, hint);
    label.append(input, icon, text);
    choice.appendChild(label);

    if (method.accountNumber) {
      const details = document.createElement("div");
      details.className = "payment-option__details";
      const number = document.createElement("span");
      number.className = "payment-option__number num";
      number.dir = "ltr";
      number.textContent = method.accountNumber;

      const recipient = document.createElement("span");
      recipient.className = "payment-option__recipient";
      recipient.textContent = "(باسم " + method.recipient + ")";

      const copy = document.createElement("button");
      copy.className = "payment-option__copy";
      copy.type = "button";
      copy.textContent = "نسخ الرقم";
      copy.setAttribute("aria-label", "انسخ رقم " + method.name);
      copy.addEventListener("click", () => copyPaymentNumber(method.accountNumber, copy));

      details.append(number, recipient, copy);
      choice.appendChild(details);
    }

    el.payOptions.appendChild(choice);
  });
}

async function copyPaymentNumber(number, button) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(number);
    } else if (!copyWithFallback(number)) {
      throw new Error("Clipboard unavailable");
    }
    button.textContent = "اتنسخ";
    window.setTimeout(() => { button.textContent = "نسخ الرقم"; }, 1600);
  } catch (error) {
    if (copyWithFallback(number)) {
      button.textContent = "اتنسخ";
      window.setTimeout(() => { button.textContent = "نسخ الرقم"; }, 1600);
      return;
    }
    button.textContent = "تعذر النسخ";
    window.setTimeout(() => { button.textContent = "نسخ الرقم"; }, 1800);
  }
}

/* ------------------------- معاينة رسالة الواتساب ------------------------- */

/* اسم اختيار المستلزمات زي ما بيظهر في الرسالة */
const SUPPLIES_LABELS = { mine: "المستلزمات معايا", needed: "محتاج المستلزمات" };

function nursingTextLines(list) {
  return list.map((service) => {
    const supplies = state.nursingSupplies[service.id];
    return "• " + service.name + (supplies ? " — " + SUPPLIES_LABELS[supplies] : "");
  });
}

function orderMessageLines(usePlaceholders) {
  const name = $("#patientName").value.trim();
  const phone = $("#patientPhone").value.trim();
  const age = $("#patientAge").value.trim();
  const address = $("#patientAddress").value.trim();
  const chosen = selectedTests().filter((item) => item.kind === "test" || item.kind === "package");
  const nursingList = CONFIG.NURSING_SERVICES.filter((s) => state.nursing.has(s.id));
  const collection = byId(CONFIG.COLLECTION_METHODS, state.collection);
  const delivery = byId(CONFIG.RESULT_DELIVERY, state.delivery);
  const payment = byId(CONFIG.PAYMENT_METHODS, state.payment);

  const hasTests = chosen.length > 0;
  const hasNursing = nursingList.length > 0;

  let intro = "عايز أحجز";
  if (hasTests && hasNursing) intro += " تحاليل وخدمة تمريض منزلي";
  else if (hasNursing) intro += " خدمة تمريض منزلي";
  else intro += " تحاليل";

  const dash = (value) => value || (usePlaceholders ? "—" : "");

  const lines = [
    "مرحبًا " + CONFIG.LAB_NAME,
    intro,
    "الاسم: " + dash(name),
    "الموبايل: " + dash(phone),
    "سن المريض: " + dash(age)
  ];
  if (state.collection === "home" && address) lines.push("العنوان: " + address);
  if (hasTests) {
    lines.push("التحاليل والباقات:");
    chosen.forEach((item) => lines.push("• " + item.name));
  }
  if (hasNursing) {
    lines.push("خدمات التمريض:");
    nursingTextLines(nursingList).forEach((line) => lines.push(line));
  }
  if (collection) lines.push("طريقة سحب العينة: " + collection.name);
  if (delivery) lines.push("استلام النتيجة: " + delivery.name);
  if (payment) {
    lines.push("طريقة الدفع: " + payment.name);
    lines.push("السعر: مستني رد المعمل");
  }
  return lines;
}

function buildPreviewMessage() {
  return orderMessageLines(true).join("\n");
}

function renderPreview() {
  el.waPreviewBubble.textContent = buildPreviewMessage();
}

/* النص المنسوخ بيعرض نفس اللي اتختار بالظبط: تحاليل بس، تمريض بس، أو الاتنين. */
function copyOrderText() {
  const chosen = selectedTests().filter((item) => item.kind === "test" || item.kind === "package");
  const nursingList = CONFIG.NURSING_SERVICES.filter((s) => state.nursing.has(s.id));
  if (!chosen.length && !nursingList.length) return null;
  if (!state.collection || !state.payment) return null;
  return orderMessageLines(false).join("\n");
}

function copyWithFallback(text) {
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.insetInlineStart = "-9999px";
  document.body.appendChild(field);
  field.select();
  const copied = document.execCommand("copy");
  field.remove();
  return copied;
}

async function onCopyOrder() {
  const nameValue = $("#patientName").value.trim();
  const phoneValue = $("#patientPhone").value.replace(/[\s\-()]/g, "");
  if (nameValue.length < 3) {
    setError("patientName", "اكتب اسمك الأول (٣ حروف على الأقل).");
    $("#patientName").scrollIntoView({ behavior: "smooth", block: "center" });
    $("#patientName").focus();
    return;
  }
  if (!/^01\d{9}$/.test(phoneValue)) {
    setError("patientPhone", "اكتب رقم موبايل صحيح يبدأ بـ 01.");
    $("#patientPhone").scrollIntoView({ behavior: "smooth", block: "center" });
    $("#patientPhone").focus();
    return;
  }
  clearError("patientName");
  clearError("patientPhone");
  const ageValue = $("#patientAge").value.trim();
  if (!/^\d{1,3}$/.test(ageValue) || Number(ageValue) < 0 || Number(ageValue) > 120) {
    setError("patientAge", "اكتب سن المريض الأول (من ٠ لـ ١٢٠).");
    $("#patientAge").scrollIntoView({ behavior: "smooth", block: "center" });
    $("#patientAge").focus();
    return;
  }
  clearError("patientAge");
  const text = copyOrderText();
  if (!text) {
    el.status.className = "status status--error";
    el.status.textContent = "اختار تحليل أو خدمة تمريض، وطريقة سحب العينة، والدفع الأول.";
    return;
  }

  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else if (!copyWithFallback(text)) {
      throw new Error("Clipboard unavailable");
    }
    el.status.className = "status status--demo";
    el.status.textContent = "اتنسخ الطلب: الاسم والموبايل والسن والتحاليل وطريقة سحب العينة والدفع.";
  } catch (error) {
    if (copyWithFallback(text)) {
      el.status.className = "status status--demo";
      el.status.textContent = "اتنسخ الطلب: الاسم والموبايل والسن والتحاليل وطريقة سحب العينة والدفع.";
      return;
    }
    el.status.className = "status status--error";
    el.status.textContent = "تعذر النسخ. جرّب مرة تانية من المتصفح.";
  }
}

/* ------------------------- الفاليديشن ------------------------- */

function setError(fieldId, message) {
  const holder = document.querySelector(`[data-error-for="${fieldId}"]`);
  if (holder) holder.textContent = message;
  const field = document.getElementById(fieldId);
  if (field) field.closest(".field")?.classList.add("is-invalid");
}

function clearError(fieldId) {
  const holder = document.querySelector(`[data-error-for="${fieldId}"]`);
  if (holder) holder.textContent = "";
  const field = document.getElementById(fieldId);
  if (field) field.closest(".field")?.classList.remove("is-invalid");
}

function validate() {
  let firstBad = null;
  const fail = (id, msg) => {
    setError(id, msg);
    if (!firstBad) firstBad = id;
  };

  ["patientName", "patientPhone", "patientAge", "patientAddress"].forEach(clearError);
  clearError("collection_method");
  clearError("payment_method");
  el.status.className = "status";
  el.status.textContent = "";

  const name = $("#patientName").value.trim();
  const phone = $("#patientPhone").value.replace(/[\s\-()]/g, "");

  if (name.length < 3) fail("patientName", "اكتب اسمك (٣ حروف على الأقل).");
  if (!/^01\d{9}$/.test(phone)) fail("patientPhone", "رقم الموبايل لازم يكون ١١ رقم ويبدأ بـ 01.");

  const age = $("#patientAge").value.trim();
  if (!/^\d{1,3}$/.test(age) || Number(age) < 0 || Number(age) > 120) {
    fail("patientAge", "اكتب سن المريض (من ٠ لـ ١٢٠).");
  }

  if (state.selected.size === 0) {
    el.status.className = "status status--error";
    el.status.textContent = "اختار بند واحد على الأقل من سكشن التحاليل.";
    document.getElementById("tests").scrollIntoView({ behavior: "smooth", block: "start" });
    return false;
  }

  if (!state.collection) {
    setError("collection_method", "اختار الاستلام في المعمل أو سحب من البيت.");
    if (!firstBad) firstBad = "collectionOptions";
  } else if (state.collection === "home" && $("#patientAddress").value.trim().length < 6) {
    fail("patientAddress", "اكتب عنوان السحب من البيت (الشارع ورقم العمارة).");
  }

  if (!state.payment) {
    setError("payment_method", "اختار طريقة الدفع.");
    if (!firstBad) firstBad = "payOptions";
  }

  if (firstBad) {
    const node = document.getElementById(firstBad) || el.payOptions;
    node.scrollIntoView({ behavior: "smooth", block: "center" });
    return false;
  }
  return true;
}

/* ------------------------- فتح واتساب المعمل ------------------------- */

function onSubmit(event) {
  event.preventDefault();
  if (!validate()) return;

  const text = copyOrderText();
  const url = waLink(text || "");
  const opened = window.open(url, "_blank", "noopener");

  el.status.className = "status status--demo";
  el.status.innerHTML =
    "فتحنا واتساب المعمل والطلب مكتوب جاهز. دوس إرسال في واتساب والمعمل يرد عليك بالسعر ويأكد. " +
    (opened ? "" : `لو المحادثة مفتحتش، <a href="${url}" target="_blank" rel="noopener">اضغط هنا</a>.`) +
    "<br><span class=\"status__small\">الصفحة مش بتبعت أي بيانات لوحدها.</span>";
}

/* ------------------------- ربط الأحداث ------------------------- */

function bindEvents() {
  el.search.addEventListener("input", () => {
    state.query = el.search.value;
    el.searchClear.hidden = !state.query;
    renderTests();
  });

  el.searchClear.addEventListener("click", () => {
    state.query = "";
    el.search.value = "";
    el.searchClear.hidden = true;
    renderTests();
    el.search.focus();
  });

  el.form.addEventListener("submit", onSubmit);
  el.copyOrderBtn.addEventListener("click", onCopyOrder);

  $("#patientName").addEventListener("input", () => clearError("patientName"));
  $("#patientPhone").addEventListener("input", () => clearError("patientPhone"));
  $("#patientAge").addEventListener("input", () => clearError("patientAge"));
  ["patientName", "patientPhone", "patientAge", "patientAddress"].forEach((id) => {
    $("#" + id).addEventListener("input", renderPreview);
  });
  $("#patientAddress").addEventListener("input", () => clearError("patientAddress"));
}

/* ------------------------- التشغيل ------------------------- */

function init() {
  applyLabDetails();
  renderChips();
  renderTests();
  renderCollection();
  renderNursing();
  renderDelivery();
  renderPayments();
  renderPreview();
  el.paymentHint.textContent = CONFIG.PAYMENT_NOTE;
  syncOrder();
  bindEvents();

  window.addEventListener("resize", syncBottomSpace);
  window.addEventListener("load", syncBottomSpace);
}

document.addEventListener("DOMContentLoaded", init);
