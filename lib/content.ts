import type { Locale } from "@/lib/i18n";

export type ProjectTone = "bronze" | "ink" | "violet" | "sage";

export type SiteCopy = {
  dir: "ltr" | "rtl";
  meta: {
    aboutTitle: string;
    aboutDescription: string;
    portfolioTitle: string;
    portfolioDescription: string;
  };
  nav: { about: string; work: string; contact: string; switch: string; menu: string; close: string };
  hero: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    titleEnd: string;
    body: string;
    primary: string;
    secondary: string;
    scroll: string;
  };
  belief: { index: string; title: string; body: string; side: string };
  services: {
    index: string;
    eyebrow: string;
    title: string;
    intro: string;
    items: readonly { number: string; title: string; text: string; tag: string }[];
  };
  method: {
    index: string;
    eyebrow: string;
    title: string;
    steps: readonly { number: string; title: string; text: string }[];
  };
  proof: {
    index: string;
    eyebrow: string;
    title: string;
    stats: readonly { value: string; label: string }[];
    note: string;
  };
  portfolio: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    intro: string;
    placeholder: string;
    explore: string;
    projects: readonly {
      number: string;
      key: string;
      name: string;
      type: string;
      year: string;
      tone: ProjectTone;
      statement: string;
      link: string;
    }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    body: string;
    whatsapp: string;
    phone: string;
    email: string;
    instagram: string;
    location: string;
    placeholder: string;
  };
  footer: { line: string; rights: string };
};

export const content: Record<Locale, SiteCopy> = {
  en: {
    dir: "ltr",
    meta: {
      aboutTitle: "Websites shaped with intent",
      aboutDescription: "ZS Digitals creates refined bilingual websites for ambitious Saudi businesses.",
      portfolioTitle: "Selected website work",
      portfolioDescription: "A growing portfolio of websites designed and developed by ZS Digitals.",
    },
    nav: { about: "Studio", work: "Work", contact: "Start a project", switch: "العربية", menu: "Menu", close: "Close" },
    hero: {
      eyebrow: "Web design and development · Saudi Arabia",
      titleLead: "We build",
      titleAccent: "digital worlds",
      titleEnd: "people remember.",
      body: "Distinctive websites with the clarity to earn trust and the craft to stay remembered.",
      primary: "View our portfolio",
      secondary: "Talk on WhatsApp",
      scroll: "Follow the thread",
    },
    belief: {
      index: "01 / Belief",
      title: "A website is not a page. It is the first proof of your ambition.",
      body: "We bring strategy, design, motion, and engineering into one considered system—built around the people you want to reach.",
      side: "Made in Saudi Arabia. Built for anywhere.",
    },
    services: {
      index: "02 / Practice",
      eyebrow: "A focused web studio",
      title: "Strategy, design, code, and motion—working as one.",
      intro: "One senior process from the first strategic question to the final responsive detail.",
      items: [
        { number: "01", title: "Digital direction", text: "Positioning, content structure, and a conversion path shaped around your customer.", tag: "Strategy · UX" },
        { number: "02", title: "Interface design", text: "A visual system that feels unmistakably yours across every screen and language.", tag: "Art direction · UI" },
        { number: "03", title: "Web development", text: "Fast, scalable Next.js development with SEO, accessibility, and maintainability built in.", tag: "Next.js · Engineering" },
        { number: "04", title: "Digital motion", text: "Purposeful interaction and scroll choreography that gives the brand presence without noise.", tag: "Motion · WebGL" },
      ],
    },
    method: {
      index: "03 / Method",
      eyebrow: "Four deliberate movements",
      title: "From an idea in the room to an experience in the world.",
      steps: [
        { number: "01", title: "Listen", text: "We define the audience, the commercial goal, and what the website must make clear." },
        { number: "02", title: "Shape", text: "We turn the brief into a story, a structure, and a distinct visual direction." },
        { number: "03", title: "Build", text: "We design and develop the system together so the final experience keeps its intent." },
        { number: "04", title: "Refine", text: "We test every viewport, interaction, language, and performance detail before launch." },
      ],
    },
    proof: {
      index: "04 / Standard",
      eyebrow: "Measured where it matters",
      title: "Beautiful is only useful when it performs.",
      stats: [
        { value: "90+", label: "Target performance score" },
        { value: "02", label: "Languages designed natively" },
        { value: "∞", label: "Room to scale" },
      ],
      note: "Placeholder indicators will be replaced by verified client outcomes.",
    },
    portfolio: {
      eyebrow: "Selected work · Portfolio preview",
      titleLead: "Digital work",
      titleAccent: "with gravity.",
      intro: "A selection of live websites we have designed and built—each one crafted around its brand, language, and audience.",
      placeholder: "Visit live site",
      explore: "Open project",
      projects: [
        { number: "01", key: "verdure", name: "Verdure Atelier", type: "Beauty atelier · Bilingual", year: "2026", tone: "sage", statement: "A WebGL beauty journey—one portrait explored in real 3D as you scroll, each feature revealing its ritual.", link: "https://verdure-beauty-atelier.netlify.app/" },
        { number: "02", key: "apex", name: "Apex Collective", type: "Automotive club · Bilingual", year: "2026", tone: "bronze", statement: "A cinematic 4K garage where every machine arrives, dwells and departs entirely on the scroll.", link: "https://apex-collective-garage.netlify.app/" },
        { number: "03", key: "cedarstone", name: "Cedar & Stone", type: "Bathhouse & spa · Bilingual", year: "2026", tone: "ink", statement: "A dark-cedar bathhouse rendered as a slow, sensory scroll—heat, stone and stillness in EN and AR.", link: "https://cedar-and-stone-bathhouse.netlify.app/" },
        { number: "04", key: "auren", name: "Auren Estates", type: "Bilingual luxury real estate", year: "2026", tone: "bronze", statement: "A refined, editorial home for curated architectural property—built bilingual, EN and AR.", link: "https://auren-estates.netlify.app/" },
        { number: "05", key: "nuraya", name: "Nuraya Longevity", type: "Wellness & longevity brand", year: "2026", tone: "ink", statement: "A calm, cinematic experience for a modern longevity and wellness brand.", link: "https://nuraya-longevity.netlify.app/" },
        { number: "06", key: "createculture", name: "Create & Culture", type: "Luxury finishes · KSA", year: "2026", tone: "violet", statement: "A bilingual showcase for a premium architectural finishes supplier in Saudi Arabia.", link: "https://create-culture-ksa.netlify.app/ar" },
        { number: "07", key: "haticenur", name: "Dr. Haticenur Şaş", type: "Dental clinic · Istanbul", year: "2026", tone: "sage", statement: "A trustworthy, professional website for a full-service dental clinic in Istanbul.", link: "https://dr-haticenur-sas.vercel.app/" },
        { number: "08", key: "galata", name: "Galata Hair Clinic", type: "Medical aesthetics clinic", year: "2026", tone: "bronze", statement: "A clean clinical presence for a hair restoration and aesthetics clinic.", link: "https://lucent-rugelach-f40d55.netlify.app/" },
        { number: "09", key: "christiansfaith", name: "Christians Faith Cleaning", type: "Cleaning services · Brisbane", year: "2026", tone: "ink", statement: "A warm, trust-first website for a residential cleaning company in Brisbane.", link: "https://silly-dieffenbachia-3a73be.netlify.app/" },
      ],
    },
    contact: {
      eyebrow: "Your next website starts here",
      title: "Let’s create something worth arriving at.",
      body: "Tell us where the business is going. We will shape the digital experience that helps it get there.",
      whatsapp: "Start on WhatsApp",
      phone: "+966 54 411 5077",
      email: "hello@zsdigitals.com",
      instagram: "@zsdigitals",
      location: "Saudi Arabia",
      placeholder: "Placeholder · update before launch",
    },
    footer: { line: "ZS Digitals · Websites shaped with intent", rights: "© 2026" },
  },
  ar: {
    dir: "rtl",
    meta: {
      aboutTitle: "مواقع تُصنع بقصد",
      aboutDescription: "ZS Digitals تصمم وتطوّر مواقع ثنائية اللغة للأعمال السعودية الطموحة.",
      portfolioTitle: "مختارات من أعمالنا",
      portfolioDescription: "مجموعة متجددة من المواقع التي صممتها وطورتها ZS Digitals.",
    },
    nav: { about: "الاستوديو", work: "أعمالنا", contact: "ابدأ مشروعك", switch: "English", menu: "القائمة", close: "إغلاق" },
    hero: {
      eyebrow: "تصميم وتطوير المواقع · المملكة العربية السعودية",
      titleLead: "نبني",
      titleAccent: "عوالم رقمية",
      titleEnd: "تبقى في الذاكرة.",
      body: "مواقع مختلفة في حضورها، واضحة في رسالتها، ومصممة عشان تبني الثقة وتبقى في الذاكرة.",
      primary: "شاهد أعمالنا",
      secondary: "تواصل عبر واتساب",
      scroll: "اتبع الخيط",
    },
    belief: {
      index: "٠١ / رؤيتنا",
      title: "موقعك مو مجرد صفحة. هو أول دليل على طموحك.",
      body: "نجمع الاستراتيجية والتصميم والحركة والتطوير في نظام واحد مدروس—مبني حول الناس اللي تبغى توصل لهم.",
      side: "صُنع في السعودية. جاهز للعالم.",
    },
    services: {
      index: "٠٢ / خبرتنا",
      eyebrow: "استوديو متخصص في المواقع",
      title: "استراتيجية وتصميم وتطوير وحركة—كلها تعمل كفكرة واحدة.",
      intro: "مسار واحد بخبرة عالية، من أول سؤال استراتيجي إلى آخر تفصيلة على الجوال.",
      items: [
        { number: "٠١", title: "التوجه الرقمي", text: "نحدد موقعك في السوق، ونرتب المحتوى، ونبني رحلة تقود عميلك للقرار.", tag: "استراتيجية · تجربة مستخدم" },
        { number: "٠٢", title: "تصميم الواجهات", text: "نظام بصري يشبهك أنت، ويحافظ على قوته في كل شاشة وكل لغة.", tag: "توجه فني · واجهات" },
        { number: "٠٣", title: "تطوير المواقع", text: "تطوير Next.js سريع وقابل للتوسع، مع أساس قوي للبحث وسهولة الاستخدام.", tag: "Next.js · هندسة" },
        { number: "٠٤", title: "الحركة الرقمية", text: "تفاعل وحركة تمرير تعطي العلامة حضورها، بدون ضجيج أو تعطيل للمستخدم.", tag: "حركة · WebGL" },
      ],
    },
    method: {
      index: "٠٣ / طريقتنا",
      eyebrow: "أربع خطوات محسوبة",
      title: "من فكرة في الاجتماع إلى تجربة تعيش في العالم.",
      steps: [
        { number: "٠١", title: "نسمع", text: "نفهم الجمهور والهدف التجاري والرسالة اللي لازم الموقع يوضحها." },
        { number: "٠٢", title: "نشكّل", text: "نحوّل المتطلبات إلى قصة وهيكل وتوجه بصري له شخصية واضحة." },
        { number: "٠٣", title: "نبني", text: "نصمم ونطوّر كنظام واحد عشان تحافظ التجربة النهائية على فكرتها." },
        { number: "٠٤", title: "نصقل", text: "نختبر كل شاشة وتفاعل ولغة وتفصيلة أداء قبل الإطلاق." },
      ],
    },
    proof: {
      index: "٠٤ / المعيار",
      eyebrow: "نقيس اللي يصنع الفرق",
      title: "الجمال يصير أقوى لما يحقق نتيجة.",
      stats: [
        { value: "+٩٠", label: "هدف أداء الموقع" },
        { value: "٠٢", label: "لغتان مصممتان من الأساس" },
        { value: "∞", label: "مساحة للنمو" },
      ],
      note: "مؤشرات مؤقتة سيتم استبدالها بنتائج موثقة من مشاريع العملاء.",
    },
    portfolio: {
      eyebrow: "مختارات من أعمالنا · عرض تجريبي",
      titleLead: "أعمال رقمية",
      titleAccent: "لها حضور.",
      intro: "مجموعة من المواقع الحية التي صممناها وطوّرناها—كل موقع مبني حول علامته ولغته وجمهوره.",
      placeholder: "زيارة الموقع",
      explore: "افتح المشروع",
      projects: [
        { number: "٠١", key: "verdure", name: "Verdure Atelier", type: "أتيلييه جمال · ثنائي اللغة", year: "٢٠٢٦", tone: "sage", statement: "رحلة جمال بتقنية WebGL—وجه واحد يُستكشف بأبعاد ثلاثية حقيقية مع التمرير، وكل ملمح يكشف طقسه.", link: "https://verdure-beauty-atelier.netlify.app/" },
        { number: "٠٢", key: "apex", name: "Apex Collective", type: "نادي سيارات · ثنائي اللغة", year: "٢٠٢٦", tone: "bronze", statement: "مرآب سينمائي بدقة 4K حيث تصل كل سيارة وتستقر وتغادر بالكامل مع التمرير.", link: "https://apex-collective-garage.netlify.app/" },
        { number: "٠٣", key: "cedarstone", name: "Cedar & Stone", type: "حمّام وسبا · ثنائي اللغة", year: "٢٠٢٦", tone: "ink", statement: "حمّام بخشب الأرز الداكن بتمرير بطيء وحسّي—حرارة وحجر وسكون بالعربية والإنجليزية.", link: "https://cedar-and-stone-bathhouse.netlify.app/" },
        { number: "٠٤", key: "auren", name: "Auren Estates", type: "عقارات فاخرة ثنائية اللغة", year: "٢٠٢٦", tone: "bronze", statement: "بيت رقمي أنيق لعقارات معمارية مختارة—مبني بالعربية والإنجليزية.", link: "https://auren-estates.netlify.app/ar" },
        { number: "٠٥", key: "nuraya", name: "Nuraya Longevity", type: "علامة صحة وطول عمر", year: "٢٠٢٦", tone: "ink", statement: "تجربة هادئة وسينمائية لعلامة حديثة في مجال الصحة وطول العمر.", link: "https://nuraya-longevity.netlify.app/" },
        { number: "٠٦", key: "createculture", name: "Create & Culture", type: "تشطيبات فاخرة · السعودية", year: "٢٠٢٦", tone: "violet", statement: "عرض ثنائي اللغة لمورّد تشطيبات معمارية فاخرة في السعودية.", link: "https://create-culture-ksa.netlify.app/ar" },
        { number: "٠٧", key: "haticenur", name: "Dr. Haticenur Şaş", type: "عيادة أسنان · إسطنبول", year: "٢٠٢٦", tone: "sage", statement: "موقع احترافي وموثوق لعيادة أسنان متكاملة في إسطنبول.", link: "https://dr-haticenur-sas.vercel.app/" },
        { number: "٠٨", key: "galata", name: "Galata Hair Clinic", type: "عيادة تجميل طبي", year: "٢٠٢٦", tone: "bronze", statement: "حضور طبي نظيف لعيادة زراعة شعر وتجميل.", link: "https://lucent-rugelach-f40d55.netlify.app/" },
        { number: "٠٩", key: "christiansfaith", name: "Christians Faith Cleaning", type: "خدمات تنظيف · بريزبن", year: "٢٠٢٦", tone: "ink", statement: "موقع دافئ يقوم على الثقة لشركة تنظيف منازل في بريزبن.", link: "https://silly-dieffenbachia-3a73be.netlify.app/" },
      ],
    },
    contact: {
      eyebrow: "موقعك الجاي يبدأ هنا",
      title: "خلّنا نصنع وجهة تستحق الوصول.",
      body: "قل لنا وين رايح مشروعك، ونبني لك التجربة الرقمية اللي تساعده يوصل.",
      whatsapp: "ابدأ عبر واتساب",
      phone: "+966 54 411 5077",
      email: "hello@zsdigitals.com",
      instagram: "@zsdigitals",
      location: "المملكة العربية السعودية",
      placeholder: "بيانات مؤقتة · تُحدّث قبل الإطلاق",
    },
    footer: { line: "ZS Digitals · مواقع تُصنع بقصد", rights: "© ٢٠٢٦" },
  },
};

export function getCopy(locale: Locale) {
  return content[locale];
}
