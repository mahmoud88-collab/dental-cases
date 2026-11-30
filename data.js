/* ==========================================================================
   ملف البيانات — ده الملف الوحيد اللي هتعدّل فيه
   --------------------------------------------------------------------------
   كل حاجة بتتغير في الموقع بتتكتب هنا: بياناتك، الأقسام، والحالات.
   بعد ما تعدّل، اضغط Commit على GitHub واستنى دقيقة، والتعديل يظهر.

   قواعد مهمة:
   1) سيب اسم المريض ورقمه وعنوانه برة. اكتب كود للحالة زي: "حالة 07".
   2) ترتيب الصور في الموقع = ترتيبها في القايمة اللي تحت.
   3) بين كل حالة والتانية فاصلة ,  وكل حالة بتقفل بـ } .
   4) أي نص فيه علامة تنصيص " خليها عادية "" ومتكتبش " جوه النص.
   5) اسم ملف الصورة لازم يطابق اللي مرفوع في فولدر images/<القسم>/ بالحرف.
   ========================================================================== */

window.PORTFOLIO = {

  /* ----------------------------- بياناتك ----------------------------- */
  profile: {
    name: "محمود ماضي",          /* ← غيّر الاسم العربي من هنا */
    nameEn: "Mahmoud Madl",      /* ← والاسم بالإنجليزي من هنا */
    title: "طالب بكالوريوس طب الأسنان — الفرقة الخامسة",
    faculty: "كلية طب الأسنان — جامعة الأزهر",
    tagline: "شغل مرتب، وكل خطوة موثقة.",
    bio: "بشتغل الحالات في الأقسام الإكلينيكية، وده سجل مرتب لشغلي: صور كل حالة بترتيبها، والتشخيص وخطوات العلاج.",
    yearLabel: "الفرقة الخامسة · 2026",
    photo: "",          /* مثال: "images/profile.jpg" — سيبها فاضية لو مش عايز صورة */
    contact: "",        /* اختياري: "واتساب: 0100 000 0000" أو إيميل */
    updated: "نوفمبر 2026"
  },

  /* ----------------------------- كود فتح الموقع ----------------------------- */
  /* سيبها "" لو عايز الموقع يفتح على طول من غير كود.
     ملاحظة: الكود ده حماية خفيفة بس — أي حد يقدر يقرأ ملفات الموقع ويعرف الكود. */
  access: {
    code: "1234"
  },

  /* ----------------------------- الأقسام ----------------------------- */
  sections: [
    { id: "operative",    en: "Operative",   ar: "حشو تجميلي",     desc: "حشوات تجميلية، Class I–V، تبييض" },
    { id: "fixed",        en: "Fixed",       ar: "تركيبات ثابتة",  desc: "كراون، بريدج، فينير" },
    { id: "oral-surgery", en: "Oral Surgery",ar: "جراحة فم",       desc: "خلع، جراحة، خياطة" },
    { id: "endo",         en: "Endo",        ar: "حشو عصب",        desc: "علاج جذور وحشو قنوات" },
    { id: "pedo",         en: "Pedo",        ar: "أسنان أطفال",    desc: "حالات أطفال وحشو أسنان لبني" },
    { id: "prosthesis",   en: "Prosthesis",  ar: "تركيبات متحركة", desc: "أطقم كاملة وجزئية" },
    { id: "perio",        en: "Perio",       ar: "لثة",            desc: "تنظيف، علاج لثة، جراحة لثة" }
  ],

  /* ----------------------------- الحالات ----------------------------- */
  /* امسح الحالتين التجريبيتين بعد ما تضيف أول حالة حقيقية. */
  cases: [

    {
      id: "case-01",
      section: "operative",
      code: "حالة تجريبية 01",
      age: 24,
      sex: "أنثى",
      date: "نوفمبر 2026",
      complaint: "ألم عند الأكل الحلو في الضرس السفلي الشمال، من غير ألم تلقائي ولا ألم بالليل.",
      history: "مفيش أمراض مزمنة، مفيش حساسية من البنج، مش بتاخد أدوية بشكل منتظم.",
      diagnosis: "تسوس عميق Class II في الضرس 36 قريب من اللب، من غير علامات التهاب لب لا رجعي.",
      treatment: [
        "تخدير موضعي وعزل الحالة.",
        "إزالة التسوس بالكامل والتحقق من حيوية اللب.",
        "حشو قاعدة ثم كومبوزيت على طبقات.",
        "تشطيب وتلميع وضبط الإطباق."
      ],
      notes: "متابعة بعد أسبوعين: مفيش ألم، والحشو سليم.",
      photos: [
        { file: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27600%27%20height%3D%27450%27%3E%3Crect%20width%3D%27600%27%20height%3D%27450%27%20fill%3D%27%23eaf1ef%27%2F%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27186%27%20r%3D%2742%27%20fill%3D%27none%27%20stroke%3D%27%23a9c0bb%27%20stroke-width%3D%273%27%2F%3E%3Cpath%20d%3D%27M300%20164v34M300%20212h.1%27%20stroke%3D%27%23a9c0bb%27%20stroke-width%3D%275%27%20stroke-linecap%3D%27round%27%2F%3E%3Ctext%20x%3D%27300%27%20y%3D%27276%27%20text-anchor%3D%27middle%27%20font-family%3D%27Tahoma%27%20font-size%3D%2726%27%20fill%3D%27%235c7672%27%3E%D8%B5%D9%88%D8%B1%D8%A9%20%D8%AA%D8%AC%D8%B1%D9%8A%D8%A8%D9%8A%D8%A9%3C%2Ftext%3E%3Ctext%20x%3D%27300%27%20y%3D%27312%27%20text-anchor%3D%27middle%27%20font-family%3D%27Tahoma%27%20font-size%3D%2718%27%20fill%3D%27%238aa19d%27%3EPre-op%3C%2Ftext%3E%3C%2Fsvg%3E",    label: "Pre-op — قبل الشغل" },
        { file: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27600%27%20height%3D%27450%27%3E%3Crect%20width%3D%27600%27%20height%3D%27450%27%20fill%3D%27%23eaf1ef%27%2F%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27186%27%20r%3D%2742%27%20fill%3D%27none%27%20stroke%3D%27%23a9c0bb%27%20stroke-width%3D%273%27%2F%3E%3Cpath%20d%3D%27M300%20164v34M300%20212h.1%27%20stroke%3D%27%23a9c0bb%27%20stroke-width%3D%275%27%20stroke-linecap%3D%27round%27%2F%3E%3Ctext%20x%3D%27300%27%20y%3D%27276%27%20text-anchor%3D%27middle%27%20font-family%3D%27Tahoma%27%20font-size%3D%2726%27%20fill%3D%27%235c7672%27%3E%D8%B5%D9%88%D8%B1%D8%A9%20%D8%AA%D8%AC%D8%B1%D9%8A%D8%A8%D9%8A%D8%A9%3C%2Ftext%3E%3Ctext%20x%3D%27300%27%20y%3D%27312%27%20text-anchor%3D%27middle%27%20font-family%3D%27Tahoma%27%20font-size%3D%2718%27%20fill%3D%27%238aa19d%27%3E%D8%A8%D8%B9%D8%AF%20%D8%A5%D8%B2%D8%A7%D9%84%D8%A9%20%D8%A7%D9%84%D8%AA%D8%B3%D9%88%D8%B3%3C%2Ftext%3E%3C%2Fsvg%3E",   label: "بعد إزالة التسوس" },
        { file: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27600%27%20height%3D%27450%27%3E%3Crect%20width%3D%27600%27%20height%3D%27450%27%20fill%3D%27%23eaf1ef%27%2F%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27186%27%20r%3D%2742%27%20fill%3D%27none%27%20stroke%3D%27%23a9c0bb%27%20stroke-width%3D%273%27%2F%3E%3Cpath%20d%3D%27M300%20164v34M300%20212h.1%27%20stroke%3D%27%23a9c0bb%27%20stroke-width%3D%275%27%20stroke-linecap%3D%27round%27%2F%3E%3Ctext%20x%3D%27300%27%20y%3D%27276%27%20text-anchor%3D%27middle%27%20font-family%3D%27Tahoma%27%20font-size%3D%2726%27%20fill%3D%27%235c7672%27%3E%D8%B5%D9%88%D8%B1%D8%A9%20%D8%AA%D8%AC%D8%B1%D9%8A%D8%A8%D9%8A%D8%A9%3C%2Ftext%3E%3Ctext%20x%3D%27300%27%20y%3D%27312%27%20text-anchor%3D%27middle%27%20font-family%3D%27Tahoma%27%20font-size%3D%2718%27%20fill%3D%27%238aa19d%27%3EAcid%20etch%3C%2Ftext%3E%3C%2Fsvg%3E",     label: "Acid etch" },
        { file: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27600%27%20height%3D%27450%27%3E%3Crect%20width%3D%27600%27%20height%3D%27450%27%20fill%3D%27%23eaf1ef%27%2F%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27186%27%20r%3D%2742%27%20fill%3D%27none%27%20stroke%3D%27%23a9c0bb%27%20stroke-width%3D%273%27%2F%3E%3Cpath%20d%3D%27M300%20164v34M300%20212h.1%27%20stroke%3D%27%23a9c0bb%27%20stroke-width%3D%275%27%20stroke-linecap%3D%27round%27%2F%3E%3Ctext%20x%3D%27300%27%20y%3D%27276%27%20text-anchor%3D%27middle%27%20font-family%3D%27Tahoma%27%20font-size%3D%2726%27%20fill%3D%27%235c7672%27%3E%D8%B5%D9%88%D8%B1%D8%A9%20%D8%AA%D8%AC%D8%B1%D9%8A%D8%A8%D9%8A%D8%A9%3C%2Ftext%3E%3Ctext%20x%3D%27300%27%20y%3D%27312%27%20text-anchor%3D%27middle%27%20font-family%3D%27Tahoma%27%20font-size%3D%2718%27%20fill%3D%27%238aa19d%27%3EBonding%3C%2Ftext%3E%3C%2Fsvg%3E",  label: "Bonding والطبقات" },
        { file: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27600%27%20height%3D%27450%27%3E%3Crect%20width%3D%27600%27%20height%3D%27450%27%20fill%3D%27%23eaf1ef%27%2F%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27186%27%20r%3D%2742%27%20fill%3D%27none%27%20stroke%3D%27%23a9c0bb%27%20stroke-width%3D%273%27%2F%3E%3Cpath%20d%3D%27M300%20164v34M300%20212h.1%27%20stroke%3D%27%23a9c0bb%27%20stroke-width%3D%275%27%20stroke-linecap%3D%27round%27%2F%3E%3Ctext%20x%3D%27300%27%20y%3D%27276%27%20text-anchor%3D%27middle%27%20font-family%3D%27Tahoma%27%20font-size%3D%2726%27%20fill%3D%27%235c7672%27%3E%D8%B5%D9%88%D8%B1%D8%A9%20%D8%AA%D8%AC%D8%B1%D9%8A%D8%A8%D9%8A%D8%A9%3C%2Ftext%3E%3Ctext%20x%3D%27300%27%20y%3D%27312%27%20text-anchor%3D%27middle%27%20font-family%3D%27Tahoma%27%20font-size%3D%2718%27%20fill%3D%27%238aa19d%27%3E%D8%AA%D8%B4%D8%B7%D9%8A%D8%A8%3C%2Ftext%3E%3C%2Fsvg%3E",label: "تشطيب قبل التلميع" },
        { file: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27600%27%20height%3D%27450%27%3E%3Crect%20width%3D%27600%27%20height%3D%27450%27%20fill%3D%27%23eaf1ef%27%2F%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27186%27%20r%3D%2742%27%20fill%3D%27none%27%20stroke%3D%27%23a9c0bb%27%20stroke-width%3D%273%27%2F%3E%3Cpath%20d%3D%27M300%20164v34M300%20212h.1%27%20stroke%3D%27%23a9c0bb%27%20stroke-width%3D%275%27%20stroke-linecap%3D%27round%27%2F%3E%3Ctext%20x%3D%27300%27%20y%3D%27276%27%20text-anchor%3D%27middle%27%20font-family%3D%27Tahoma%27%20font-size%3D%2726%27%20fill%3D%27%235c7672%27%3E%D8%B5%D9%88%D8%B1%D8%A9%20%D8%AA%D8%AC%D8%B1%D9%8A%D8%A8%D9%8A%D8%A9%3C%2Ftext%3E%3Ctext%20x%3D%27300%27%20y%3D%27312%27%20text-anchor%3D%27middle%27%20font-family%3D%27Tahoma%27%20font-size%3D%2718%27%20fill%3D%27%238aa19d%27%3E%D8%A7%D9%84%D9%86%D8%AA%D9%8A%D8%AC%D8%A9%20%D8%A7%D9%84%D9%86%D9%87%D8%A7%D8%A6%D9%8A%D8%A9%3C%2Ftext%3E%3C%2Fsvg%3E",    label: "النتيجة النهائية" }
      ]
    },

    {
      id: "case-02",
      section: "fixed",
      code: "حالة تجريبية 02",
      age: 41,
      sex: "ذكر",
      date: "نوفمبر 2026",
      complaint: "ضرس مكسور من غير ألم، بيحبس أكل.",
      history: "ضغط مرتفع متحكم فيه بالعلاج، مفيش حساسية معروفة.",
      diagnosis: "كسر في الحافة الحرة للضرس 46 مع تسوس ثانوي تحت حشو قديم.",
      treatment: [
        "إزالة الحشو القديم والتسوس.",
        "بناء الأساس (core build-up).",
        "تحضير الكراون وأخذ الطبعة.",
        "تجربة الكراون ثم التثبيت بالأسمنت."
      ],
      notes: "تم ضبط الإطباق بعد التثبيت، والمريض مبسوط بالشكل.",
      photos: [
        { file: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27600%27%20height%3D%27450%27%3E%3Crect%20width%3D%27600%27%20height%3D%27450%27%20fill%3D%27%23eaf1ef%27%2F%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27186%27%20r%3D%2742%27%20fill%3D%27none%27%20stroke%3D%27%23a9c0bb%27%20stroke-width%3D%273%27%2F%3E%3Cpath%20d%3D%27M300%20164v34M300%20212h.1%27%20stroke%3D%27%23a9c0bb%27%20stroke-width%3D%275%27%20stroke-linecap%3D%27round%27%2F%3E%3Ctext%20x%3D%27300%27%20y%3D%27276%27%20text-anchor%3D%27middle%27%20font-family%3D%27Tahoma%27%20font-size%3D%2726%27%20fill%3D%27%235c7672%27%3E%D8%B5%D9%88%D8%B1%D8%A9%20%D8%AA%D8%AC%D8%B1%D9%8A%D8%A8%D9%8A%D8%A9%3C%2Ftext%3E%3Ctext%20x%3D%27300%27%20y%3D%27312%27%20text-anchor%3D%27middle%27%20font-family%3D%27Tahoma%27%20font-size%3D%2718%27%20fill%3D%27%238aa19d%27%3EPre-op%3C%2Ftext%3E%3C%2Fsvg%3E", label: "Pre-op — قبل" },
        { file: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27600%27%20height%3D%27450%27%3E%3Crect%20width%3D%27600%27%20height%3D%27450%27%20fill%3D%27%23eaf1ef%27%2F%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27186%27%20r%3D%2742%27%20fill%3D%27none%27%20stroke%3D%27%23a9c0bb%27%20stroke-width%3D%273%27%2F%3E%3Cpath%20d%3D%27M300%20164v34M300%20212h.1%27%20stroke%3D%27%23a9c0bb%27%20stroke-width%3D%275%27%20stroke-linecap%3D%27round%27%2F%3E%3Ctext%20x%3D%27300%27%20y%3D%27276%27%20text-anchor%3D%27middle%27%20font-family%3D%27Tahoma%27%20font-size%3D%2726%27%20fill%3D%27%235c7672%27%3E%D8%B5%D9%88%D8%B1%D8%A9%20%D8%AA%D8%AC%D8%B1%D9%8A%D8%A8%D9%8A%D8%A9%3C%2Ftext%3E%3Ctext%20x%3D%27300%27%20y%3D%27312%27%20text-anchor%3D%27middle%27%20font-family%3D%27Tahoma%27%20font-size%3D%2718%27%20fill%3D%27%238aa19d%27%3E%D8%A8%D8%B9%D8%AF%20%D8%A7%D9%84%D8%AA%D8%AD%D8%B6%D9%8A%D8%B1%3C%2Ftext%3E%3C%2Fsvg%3E",  label: "بعد التحضير" },
        { file: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27600%27%20height%3D%27450%27%3E%3Crect%20width%3D%27600%27%20height%3D%27450%27%20fill%3D%27%23eaf1ef%27%2F%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27186%27%20r%3D%2742%27%20fill%3D%27none%27%20stroke%3D%27%23a9c0bb%27%20stroke-width%3D%273%27%2F%3E%3Cpath%20d%3D%27M300%20164v34M300%20212h.1%27%20stroke%3D%27%23a9c0bb%27%20stroke-width%3D%275%27%20stroke-linecap%3D%27round%27%2F%3E%3Ctext%20x%3D%27300%27%20y%3D%27276%27%20text-anchor%3D%27middle%27%20font-family%3D%27Tahoma%27%20font-size%3D%2726%27%20fill%3D%27%235c7672%27%3E%D8%B5%D9%88%D8%B1%D8%A9%20%D8%AA%D8%AC%D8%B1%D9%8A%D8%A8%D9%8A%D8%A9%3C%2Ftext%3E%3Ctext%20x%3D%27300%27%20y%3D%27312%27%20text-anchor%3D%27middle%27%20font-family%3D%27Tahoma%27%20font-size%3D%2718%27%20fill%3D%27%238aa19d%27%3E%D8%AA%D8%AC%D8%B1%D8%A8%D8%A9%20%D8%A7%D9%84%D9%83%D8%B1%D8%A7%D9%88%D9%86%3C%2Ftext%3E%3C%2Fsvg%3E", label: "تجربة الكراون" },
        { file: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27600%27%20height%3D%27450%27%3E%3Crect%20width%3D%27600%27%20height%3D%27450%27%20fill%3D%27%23eaf1ef%27%2F%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27186%27%20r%3D%2742%27%20fill%3D%27none%27%20stroke%3D%27%23a9c0bb%27%20stroke-width%3D%273%27%2F%3E%3Cpath%20d%3D%27M300%20164v34M300%20212h.1%27%20stroke%3D%27%23a9c0bb%27%20stroke-width%3D%275%27%20stroke-linecap%3D%27round%27%2F%3E%3Ctext%20x%3D%27300%27%20y%3D%27276%27%20text-anchor%3D%27middle%27%20font-family%3D%27Tahoma%27%20font-size%3D%2726%27%20fill%3D%27%235c7672%27%3E%D8%B5%D9%88%D8%B1%D8%A9%20%D8%AA%D8%AC%D8%B1%D9%8A%D8%A8%D9%8A%D8%A9%3C%2Ftext%3E%3Ctext%20x%3D%27300%27%20y%3D%27312%27%20text-anchor%3D%27middle%27%20font-family%3D%27Tahoma%27%20font-size%3D%2718%27%20fill%3D%27%238aa19d%27%3E%D8%A8%D8%B9%D8%AF%20%D8%A7%D9%84%D8%AA%D8%AB%D8%A8%D9%8A%D8%AA%3C%2Ftext%3E%3C%2Fsvg%3E", label: "بعد التثبيت" }
      ]
    }

    /* ================== قالب لحالة جديدة — انسخه وعدّله ==================
    ,{
      id: "case-03",
      section: "operative",
      code: "حالة 03",
      age: 22,
      sex: "ذكر",
      date: "ديسمبر 2026",
      complaint: "اكتب شكوى المريض بكلامك",
      history: "أمراض مزمنة؟ حساسية؟ أدوية؟",
      diagnosis: "التشخيص",
      treatment: ["خطوة 1", "خطوة 2", "خطوة 3"],
      notes: "أي ملاحظة أو نتيجة المتابعة",
      photos: [
        { file: "case-03-01-preop.jpg", label: "Pre-op" },
        { file: "case-03-02-final.jpg", label: "النتيجة النهائية" }
      ]
    }
    ==================================================================== */

  ]
};
