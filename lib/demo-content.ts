type Copy = { ar: string; en: string };

export const demoNews: Record<string, { tag: Copy; date: Copy; title: Copy; body: Copy }> = {
  n1: {
    tag: { ar: "الحياة الطلابية", en: "Student life" },
    date: { ar: "19 تشرين الثاني 2026", en: "19 November 2026" },
    title: { ar: "من أول محاضرة: لقاء تعارف لطلبة السنة الأولى", en: "From the first lecture: a welcome for first-year students" },
    body: {
      ar: "في هذا العدد التجريبي، تفتح لجنة الأنشطة مساحة لأسئلة أول أسبوع: وين المختبر؟ وكيف بنرتّب يومنا بين المحاضرات؟ يشارك طلبة من سنوات أعلى نصائحهم، واللقاء بينتهي بجولة قصيرة بالحرم.",
      en: "In this sample issue, the Activities Committee makes room for first-week questions: Where’s the lab, and how do we fit everything between lectures? Students from later years share their tips before a short campus walk.",
    },
  },
  n2: {
    tag: { ar: "التعليم المستمر", en: "Continuing education" },
    date: { ar: "12 تشرين الثاني 2026", en: "12 November 2026" },
    title: { ar: "من المحاضرة للمختبر: ورشة قراءة الملصق", en: "From lecture to lab: a label-reading workshop" },
    body: {
      ar: "تشتغل المجموعات على عبوات افتراضية: وين بنلاقي المكوّنات، وكيف بنميّز تعليمات التخزين عن تاريخ الانتهاء؟ وفي آخر الورشة، كل مجموعة بتكتب سؤالًا تساعد فيه زملاءها يراجعوا الفكرة.",
      en: "Teams work with made-up packaging: Where are the ingredients listed, and how do storage instructions differ from the expiry date? At the end, each team writes one review question for the group.",
    },
  },
  n3: {
    tag: { ar: "التبادل الطلابي", en: "Student exchange" },
    date: { ar: "5 تشرين الثاني 2026", en: "5 November 2026" },
    title: { ar: "اسأل قبل ما تقدّم: جلسة عن التبادل الطلابي", en: "Ask before you apply: a student exchange Q&A" },
    body: {
      ar: "مثال لجلسة بتحكي عن اللغة والفترة المناسبة وجمع الأوراق قبل طلب التبادل. الجلسة جزء من المعاينة، وما في دعوة مفتوحة أو مقاعد معلنة.",
      en: "This sample session covers language, timing, and getting your paperwork together before applying for exchange. It’s part of the preview; there’s no open call or advertised placement.",
    },
  },
};

export const demoForms: Record<string, { title: Copy; detail: Copy }> = {
  "activities-form-0": {
    title: { ar: "اقتراح نشاط طلابي", en: "Suggest a student activity" },
    detail: {
      ar: "مثال: اكتب فكرة النشاط، لمين موجّهة، والموعد الأنسب بين المحاضرات.",
      en: "Example: Describe the activity, who it’s for, and when it could fit between lectures.",
    },
  },
  "activities-form-1": {
    title: { ar: "اهتمام بحضور لقاء التعارف", en: "Express interest in the welcome meetup" },
    detail: {
      ar: "مثال: اختر سنتك الدراسية والفترة اللي بتناسبك. ما في حجز مقاعد من هون.",
      en: "Example: Pick your year of study and a time that works for you. This doesn’t reserve a seat.",
    },
  },
  "exchange-form-0": {
    title: { ar: "إبداء اهتمام بالتبادل الطلابي", en: "Express interest in student exchange" },
    detail: {
      ar: "مثال: حدّد سنتك الدراسية، اللغة اللي بترتاح فيها، والفترة اللي ما بتتعارض مع امتحاناتك.",
      en: "Example: Note your year of study, the language you’re comfortable using, and a period that doesn’t clash with exams.",
    },
  },
  "media-form-0": {
    title: { ar: "طلب تغطية نشاط طلابي", en: "Request coverage for a student activity" },
    detail: {
      ar: "مثال: اذكر اسم النشاط ومكانه، واللحظات اللي بتحبّوا نوثّقها بالموافقة.",
      en: "Example: Give the activity name and venue, and say which moments you’d like documented with consent.",
    },
  },
  "development-form-0": {
    title: { ar: "اقتراح مورد للطلبة", en: "Suggest a student resource" },
    detail: {
      ar: "مثال: اقترح مورد دراسة أو مساحة عمل جماعي، واحكِ كيف ممكن تفيد الطلبة.",
      en: "Example: Suggest a study resource or group workspace and say how it could help students.",
    },
  },
  "health-form-0": {
    title: { ar: "اهتمام بالمشاركة في ركن توعوي", en: "Express interest in an awareness stand" },
    detail: {
      ar: "مثال: اختر بين تجهيز المواد، ترتيب الركن، أو استقبال الزوّار.",
      en: "Example: Choose between preparing materials, setting up the stand, or welcoming visitors.",
    },
  },
  "education-form-0": {
    title: { ar: "اهتمام بورشة قراءة الملصق", en: "Express interest in the label-reading workshop" },
    detail: {
      ar: "مثال: اختر الموعد الأقرب لجدولك، واكتب سؤالًا بتحبّ تناقشه بالورشة.",
      en: "Example: Pick a slot that fits your timetable and suggest a question for the workshop.",
    },
  },
  "humanitarian-form-0": {
    title: { ar: "اهتمام بمبادرة كراسات بين الطلبة", en: "Express interest in the student notebook swap" },
    detail: {
      ar: "مثال: اختَر إذا بتفضّل تفرز الكراسات أو تساعد بترتيب طاولة التبادل.",
      en: "Example: Choose whether to sort notebooks or help set up the swap table.",
    },
  },
};

export const demoBoard: Record<string, Copy> = {
  "الرئيس": { ar: "ليان نوفل", en: "Layan Nofal" },
  "نائب الرئيس": { ar: "يزن عبيد", en: "Yazan Obeid" },
  "الأمين العام": { ar: "سما دار يوسف", en: "Sama Dar Yousef" },
  "أمين الصندوق": { ar: "نور أبو هلال", en: "Nour Abu Hilal" },
  "مسؤول الإعلام": { ar: "تالا سليم", en: "Tala Salim" },
};

export const demoCommitteeHeads: Record<string, Copy> = {
  activities: { ar: "جود عابد", en: "Joud Abed" },
  exchange: { ar: "رُبى نصّار", en: "Ruba Nassar" },
  media: demoBoard["مسؤول الإعلام"],
  development: { ar: "كريم شرف", en: "Karim Sharaf" },
  health: { ar: "ريم طه", en: "Reem Taha" },
  education: { ar: "سلمى مراد", en: "Salma Murad" },
  humanitarian: { ar: "عمر خلف", en: "Omar Khalaf" },
};

export const demoStores = [
  {
    id: "paper",
    name: { ar: "ورقة ودفتر", en: "Page & Notebook" },
    category: { ar: "قرطاسية وطباعة", en: "Stationery and printing" },
    detail: {
      ar: "مثال لمحل قريب من الحرم يطبع ملخّصات المراجعة ويجلّد دفاتر المختبر.",
      en: "An example of a shop near campus that prints revision notes and binds lab notebooks.",
    },
    offer: { ar: "خصم 15٪ على الطباعة والتجليد", en: "15% off printing and binding" },
    terms: { ar: "مثال على الشروط: لا يشمل الأدوات المكتبية.", en: "Example terms: stationery is excluded." },
  },
  {
    id: "break",
    name: { ar: "فسحة بين محاضرتين", en: "Between Lectures" },
    category: { ar: "وجبات خفيفة", en: "Light bites" },
    detail: {
      ar: "مثال لركن طلابي للوجبات السريعة والقهوة بين المختبر والمحاضرة.",
      en: "An example of a student spot for a quick bite and coffee between lab and lecture.",
    },
    offer: { ar: "خصم 10٪ على وجبة الفسحة", en: "10% off a break-time meal" },
    terms: { ar: "مثال على الشروط: على وجبة محدّدة، بدون التوصيل.", en: "Example terms: one set meal, excluding delivery." },
  },
  {
    id: "study",
    name: { ar: "زاوية المراجعة", en: "The Revision Corner" },
    category: { ar: "مساحة دراسة", en: "Study space" },
    detail: {
      ar: "مثال لمساحة هادئة للمراجعة الفردية وطاولات للمجموعات الصغيرة.",
      en: "An example of a quiet space for solo revision, with tables for small groups.",
    },
    offer: { ar: "خصم 20٪ على أول ساعتين", en: "20% off the first two hours" },
    terms: { ar: "مثال على الشروط: جلسة فردية قبل الظهر.", en: "Example terms: an individual session before noon." },
  },
] satisfies { id: string; name: Copy; category: Copy; detail: Copy; offer: Copy; terms: Copy }[];

export const demoAbout = [
  {
    title: { ar: "مساحة إلنا بالكلية", en: "A space for us at the faculty" },
    body: {
      ar: "بوابة لطلبة الصيدلة والتجميل في جامعة النجاح الوطنية بنابلس؛ فيها بنلاقي أخبار اللجان ونماذجها، من أول يوم بالجامعة لآخر فصل.",
      en: "A hub for pharmacy and cosmetology students at An-Najah National University in Nablus, with committee news and forms from the first day to the final semester.",
    },
  },
  {
    title: { ar: "نتعلّم من بعض", en: "We learn from one another" },
    body: {
      ar: "من ورشة قراءة الملصق إلى لقاء تعارف لطلبة السنة الأولى، الفكرة واحدة: اللي تعلّمناه بالمحاضرة أو من زملائنا بنشاركه مع غيرنا.",
      en: "From a label-reading workshop to a first-year welcome, the idea is simple: we pass on what we learn in lectures and from each other.",
    },
  },
  {
    title: { ar: "كل لجنة إلها دور", en: "Every committee has a role" },
    body: {
      ar: "بدّك تقترح نشاط، تساعد في ركن توعوي، أو تعرف من وين تبدأ بالتبادل؟ صفحة الهيكل بتدلّك على اللجنة، وصفحة النماذج بتفرجيك شو ممكن تحتاج.",
      en: "Want to suggest an activity, help at an awareness stand, or see where to start with exchange? The structure page points you to the right committee, and the forms page shows what you might need.",
    },
  },
];
