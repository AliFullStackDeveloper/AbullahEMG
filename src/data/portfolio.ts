import type { Locale } from "@/lib/i18n";

export const profile = {
  email: "iabdullah.des@gmail.com",
  phone: "+966 54 911 9746",
  phoneHref: "+966549119746",
  resume: "/documents/abdullah-alwesabi-cv.pdf",
};

export type Category = "all" | "ui" | "brand" | "visual";
export type Project = {
  id: string;
  title: string;
  category: Exclude<Category, "all">;
  discipline: string;
  date: string;
  image: string;
  description: string;
  details: string[];
};
export type Experience = {
  company: string;
  role: string;
  period: string;
  points: string[];
};
export type Dictionary = {
  name: string;
  shortName: string;
  country: string;
  nav: { home: string; about: string; portfolio: string; services: string; experience: string; contact: string };
  ui: { download: string; menu: string; close: string; switchLanguage: string; viewProject: string; projectDetails: string; previewNote: string; previewLabel: string; backTop: string; skip: string; rights: string; tools: string; location: string; email: string; phone: string; date: string; discipline: string };
  hero: { hello: string; firstName: string; lastName: string; prefix: string; role: string; based: string; description: string; cta: string; scroll: string; availability: string };
  features: { title: string; description: string }[];
  about: { eyebrow: string; title: string; summary: string; cta: string; brands: string; projects: string; caption: string };
  work: { eyebrow: string; title: string; description: string; categories: Record<Category, string> };
  projects: Project[];
  expertise: { eyebrow: string; title: string; description: string; core: string; coreItems: string[]; languageTitle: string; languages: string[]; toolsCaption: string };
  services: { eyebrow: string; title: string; description: string; items: { title: string; subtitle: string; description: string }[] };
  experience: { eyebrow: string; title: string; description: string; present: string; items: Experience[] };
  education: { eyebrow: string; title: string; university: string; degree: string; country: string; period: string; description: string };
  banner: { eyebrow: string; title: string; description: string; cta: string };
  contact: { eyebrow: string; title: string; description: string; formTitle: string; name: string; email: string; phone: string; subject: string; message: string; send: string; note: string; prepared: string; emailAction: string; required: string };
};

const en: Dictionary = {
  name: "Abdullah Adnan Alwesabi",
  shortName: "Abdullah",
  country: "Saudi Arabia",
  nav: { home: "Home", about: "About", portfolio: "Portfolio", services: "Services", experience: "Experience", contact: "Contact" },
  ui: { download: "Download CV", menu: "Open menu", close: "Close", switchLanguage: "العربية", viewProject: "Explore project", projectDetails: "Project overview", previewNote: "This artwork is an illustrative preview. The project information is based on my CV; original project assets will be added here.", previewLabel: "Illustrative preview", backTop: "Back to top", skip: "Skip to content", rights: "All rights reserved.", tools: "Creative toolkit", location: "Location", email: "Email", phone: "Phone", date: "Period", discipline: "Discipline" },
  hero: { hello: "Hello, I’m", firstName: "Abdullah", lastName: "Alwesabi", prefix: "A", role: "Visual Designer", based: "based in", description: "I turn ideas into clear, meaningful visual experiences. From brand identities to digital interfaces, I bring creativity and purpose to every detail.", cta: "About Me", scroll: "Scroll to explore", availability: "Let’s create something meaningful" },
  features: [
    { title: "Purposeful Design", description: "Clear, effective visual solutions that support your project goals and make every detail count." },
    { title: "Consistent Identity", description: "Thoughtful brand systems that connect your identity across digital experiences and physical touchpoints." },
    { title: "Creative Energy", description: "Bringing ideas to life through graphic design, photography, video editing, and motion graphics." },
  ],
  about: { eyebrow: "I’m a Visual Communication Designer", title: "Good design makes a meaningful connection.", summary: "Creative Visual Communication Designer with experience in graphic design, video design, and UI design. Proficient in Illustrator, Photoshop, After Effects, Premiere Pro, and Figma, with a focus on creating clear and effective visual solutions that support project goals and enhance user experience.", cta: "Let’s Talk", brands: "Organizations\nworked with", projects: "UI/UX\nprojects", caption: "Creativity, with a clear purpose." },
  work: { eyebrow: "Portfolio", title: "A little of what I do", description: "A selection of UI/UX, brand identity, and visual design work. Each project begins with a purpose and comes to life through design.", categories: { all: "All Works", ui: "UI/UX Design", brand: "Brand Identity", visual: "Visual Design" } },
  projects: [
    { id: "thmanyah", title: "Thmanyah", category: "ui", discipline: "Mobile & TV Experience", date: "Early 2026", image: "/images/projects/thmanyah.svg", description: "An experience designed to move naturally between mobile and TV screens.", details: ["Participated in a trial for designing UX for mobile and TV screen experiences, optimizing layouts for different platforms."] },
    { id: "mandoura", title: "Dr. Hammam Mandoura", category: "ui", discipline: "Responsive Website Design", date: "Early 2026", image: "/images/projects/mandoura.svg", description: "A clear, approachable digital presence for a medical professional.", details: ["Designed an informational website for mobile and desktop, focusing on clarity and usability."] },
    { id: "basfar", title: "Basfar Auto Spare Parts", category: "brand", discipline: "Brand Identity Design", date: "2024 – 2025", image: "/images/projects/basfar.svg", description: "A consistent identity across the details that make a brand recognizable.", details: ["Developed brand identity assets to ensure visual consistency across store materials.", "Designed core brand elements including logo usage, invoices, and uniforms aligned with brand guidelines."] },
    { id: "mawzona", title: "Mawzona", category: "brand", discipline: "Brand Identity & UI/UX", date: "2024 – 2025", image: "/images/projects/mawzona.svg", description: "Visual identity and digital design for metal body analysis.", details: ["Designed the company logo, packaging, and medical files.", "Created social media designs and contributed to the UI/UX design of the digital interface."] },
    { id: "alwesabi", title: "Alwesabi Plastic", category: "visual", discipline: "Product & Visual Design", date: "2024", image: "/images/projects/alwesabi.svg", description: "A coherent visual system for product presentation and packaging.", details: ["Created product visuals for packaging items while maintaining a consistent presentation system.", "Built reusable templates to standardize product communication materials."] },
    { id: "abu-sarhad", title: "Abu Sarhad", category: "visual", discipline: "Editorial & Campaign Design", date: "2023 – 2024", image: "/images/projects/abu-sarhad.svg", description: "Brand communication that travels from a printed page to the road.", details: ["Designed the company profile and key promotional materials to support brand communication.", "Developed brochure layouts and truck advertising designs to enhance distribution visibility."] },
  ],
  expertise: { eyebrow: "Design is a continuous journey", title: "The right tools. A curious mind. Better design.", description: "From the first wireframe to the final frame, I combine visual thinking with the tools that bring ideas to life.", core: "What I bring", coreItems: ["UI/UX Design", "Brand Identity", "Motion Graphics"], languageTitle: "Languages", languages: ["Arabic · Native", "English"], toolsCaption: "Tools I work with" },
  services: { eyebrow: "Services", title: "How I bring ideas to life", description: "Thoughtful design across brands, screens, and moving images. Always with your audience and project goals in mind.", items: [
    { title: "UI/UX Design", subtitle: "Intuitive digital experiences", description: "Clear, usable interfaces for websites, mobile, and TV, with layouts tailored to the way people interact." },
    { title: "Brand Identity", subtitle: "A visual language of your own", description: "Logos, brand elements, packaging, and consistent identity systems across print and digital materials." },
    { title: "Graphic Design", subtitle: "Ideas, made visible", description: "Company profiles, brochures, social media assets, and campaign materials that communicate with clarity." },
    { title: "Motion & Video", subtitle: "Stories that move", description: "Motion graphics, photography, video design, and editing for engaging, consistent marketing content." },
  ] },
  experience: { eyebrow: "My Journey", title: "Experience that shapes my work", description: "Working across healthcare, retail, manufacturing, and food brands in Saudi Arabia.", present: "Current role", items: [
    { company: "Expert Care Medical Group", role: "Graphic Designer / Photographer / Video Editor", period: "2025 – Present", points: ["Deliver end-to-end visual content for marketing channels, including design, photography, and video editing.", "Ensure consistent brand execution across digital assets and campaign materials."] },
    { company: "Basfar Auto Spare Parts", role: "Brand Identity Designer", period: "2024 – 2025", points: ["Developed brand identity assets to ensure visual consistency across store materials.", "Designed core brand elements including logo usage, invoices, and uniforms aligned with brand guidelines."] },
    { company: "Mawzona for Metal Body Analysis", role: "UI / Visual Designer", period: "2024 – 2025", points: ["Designed the company logo, packaging, and medical files.", "Created social media designs and contributed to the UI/UX design of the digital interface."] },
    { company: "Alwesabi Plastic", role: "Product & Visual Designer", period: "2024", points: ["Created product visuals for packaging items while maintaining a consistent presentation system.", "Built reusable templates to standardize product communication materials."] },
    { company: "Abu Sarhad for Food Products Industry", role: "Graphic Designer", period: "2023 – 2024", points: ["Designed the company profile and key promotional materials to support brand communication.", "Developed brochure layouts and truck advertising designs to enhance distribution visibility."] },
  ] },
  education: { eyebrow: "Education", title: "A foundation in visual storytelling", university: "Bahcesehir University", degree: "Bachelor of Visual Communication Design", country: "Turkey", period: "2021 – 2025", description: "A creative education that connects communication, design, and the way people experience the world." },
  banner: { eyebrow: "Have a project in mind?", title: "Let’s make something great.", description: "A brand, an interface, a story. I’d love to hear your idea.", cta: "Get in Touch" },
  contact: { eyebrow: "Contact Me", title: "I want to hear from you", description: "Have an idea, a project, or an opportunity? Let’s start a conversation and bring your vision to life.", formTitle: "Tell me about your project", name: "Your name", email: "Your email", phone: "Your phone (optional)", subject: "Subject", message: "Tell me about your idea…", send: "Prepare Email", note: "Your message opens in your email app, ready for you to send.", prepared: "Your email draft is ready. Open it in your email app to send your message.", emailAction: "Open Email Draft", required: "Required" },
};

const ar: Dictionary = {
  name: "عبدالله عدنان الوصابي",
  shortName: "عبدالله",
  country: "المملكة العربية السعودية",
  nav: { home: "الرئيسية", about: "عني", portfolio: "أعمالي", services: "خدماتي", experience: "خبراتي", contact: "تواصل معي" },
  ui: { download: "تحميل السيرة الذاتية", menu: "فتح القائمة", close: "إغلاق", switchLanguage: "English", viewProject: "استكشف المشروع", projectDetails: "نبذة عن المشروع", previewNote: "هذا العمل الفني معاينة توضيحية. معلومات المشروع مستمدة من سيرتي الذاتية، وستُضاف ملفات المشروع الأصلية هنا لاحقاً.", previewLabel: "معاينة توضيحية", backTop: "العودة للأعلى", skip: "انتقل إلى المحتوى", rights: "جميع الحقوق محفوظة.", tools: "أدواتي الإبداعية", location: "الموقع", email: "البريد الإلكتروني", phone: "الهاتف", date: "الفترة", discipline: "التخصص" },
  hero: { hello: "مرحباً، أنا", firstName: "عبدالله", lastName: "الوصابي", prefix: "", role: "مصمم تواصل بصري", based: "مقيم في", description: "أحوّل الأفكار إلى تجارب بصرية واضحة وذات معنى. من الهوية البصرية إلى الواجهات الرقمية، أضيف الإبداع والهدف إلى كل تفصيل.", cta: "تعرّف عليّ", scroll: "مرّر لاستكشاف المزيد", availability: "لنصنع شيئاً له معنى" },
  features: [
    { title: "تصميم هادف", description: "حلول بصرية واضحة وفعّالة تدعم أهداف مشروعك وتمنح كل تفصيل قيمته." },
    { title: "هوية متسقة", description: "أنظمة بصرية مدروسة توحّد حضور علامتك عبر التجارب الرقمية والمطبوعات." },
    { title: "طاقة إبداعية", description: "أُحيي الأفكار من خلال التصميم الجرافيكي والتصوير وتحرير الفيديو والموشن جرافيك." },
  ],
  about: { eyebrow: "أنا مصمم تواصل بصري", title: "التصميم الجيد يصنع تواصلاً ذا معنى.", summary: "مصمم تواصل بصري إبداعي بخبرة في التصميم الجرافيكي وتصميم الفيديو وواجهات المستخدم. أُجيد استخدام إليستريتور وفوتوشوب وأفتر إفكتس وبريمير برو وفيجما، مع التركيز على ابتكار حلول بصرية واضحة وفعّالة تدعم أهداف المشاريع وتعزّز تجربة المستخدم.", cta: "لنتحدث", brands: "جهات\nعملت معها", projects: "مشروعان في\nتجربة المستخدم", caption: "إبداع ينطلق من هدف واضح." },
  work: { eyebrow: "معرض الأعمال", title: "لمحة عمّا أصمّم", description: "مجموعة مختارة من أعمال تجربة المستخدم والهوية البصرية والتصميم. يبدأ كل مشروع بهدف، ويكتسب الحياة من خلال التصميم.", categories: { all: "جميع الأعمال", ui: "تجربة المستخدم", brand: "الهوية البصرية", visual: "التصميم البصري" } },
  projects: [
    { id: "thmanyah", title: "ثمانية", category: "ui", discipline: "تجربة الهاتف والتلفاز", date: "بداية ٢٠٢٦", image: "/images/projects/thmanyah.svg", description: "تجربة تنتقل بسلاسة بين شاشات الهاتف والتلفاز.", details: ["شاركت في تجربة لتصميم تجربة المستخدم لشاشات الهاتف والتلفاز، مع تحسين التخطيطات لتناسب المنصات المختلفة."] },
    { id: "mandoura", title: "د. همام مندورة", category: "ui", discipline: "تصميم موقع متجاوب", date: "بداية ٢٠٢٦", image: "/images/projects/mandoura.svg", description: "حضور رقمي واضح وسهل الاستخدام لطبيب متخصص.", details: ["صمّمت موقعاً تعريفياً للهاتف والحاسوب، مع التركيز على الوضوح وسهولة الاستخدام."] },
    { id: "basfar", title: "باصفر لقطع غيار السيارات", category: "brand", discipline: "تصميم الهوية البصرية", date: "٢٠٢٤ – ٢٠٢٥", image: "/images/projects/basfar.svg", description: "هوية متناسقة في التفاصيل التي تميّز العلامة التجارية.", details: ["طوّرت عناصر الهوية البصرية لضمان التناسق عبر مواد المتجر.", "صمّمت عناصر العلامة الأساسية، بما فيها استخدامات الشعار والفواتير والزيّ الموحد، بما يتوافق مع إرشادات الهوية."] },
    { id: "mawzona", title: "موزونة", category: "brand", discipline: "الهوية البصرية وتجربة المستخدم", date: "٢٠٢٤ – ٢٠٢٥", image: "/images/projects/mawzona.svg", description: "هوية بصرية وتصميم رقمي لشركة موزونة لتحليل تكوين الجسم.", details: ["صمّمت شعار الشركة والتغليف والملفات الطبية.", "أنشأت تصاميم منصات التواصل الاجتماعي وساهمت في تصميم واجهة وتجربة المستخدم للواجهة الرقمية."] },
    { id: "alwesabi", title: "الوصابي للبلاستيك", category: "visual", discipline: "تصميم المنتجات والتصميم البصري", date: "٢٠٢٤", image: "/images/projects/alwesabi.svg", description: "نظام بصري متكامل لعرض المنتجات ومواد التغليف.", details: ["أنشأت تصاميم بصرية لمنتجات التغليف مع الحفاظ على نظام عرض متسق.", "بنيت قوالب قابلة لإعادة الاستخدام لتوحيد مواد التواصل الخاصة بالمنتجات."] },
    { id: "abu-sarhad", title: "أبو سرهد", category: "visual", discipline: "تصميم المطبوعات والحملات", date: "٢٠٢٣ – ٢٠٢٤", image: "/images/projects/abu-sarhad.svg", description: "تواصل بصري ينتقل من صفحات المطبوعات إلى الطريق.", details: ["صمّمت الملف التعريفي للشركة والمواد الترويجية الأساسية لدعم التواصل البصري للعلامة.", "طوّرت تخطيطات الكتيبات وتصاميم إعلانات الشاحنات لتعزيز حضور العلامة أثناء التوزيع."] },
  ],
  expertise: { eyebrow: "التصميم رحلة تعلّم مستمرة", title: "أدوات مناسبة. عقل فضولي. تصميم أفضل.", description: "من المخطط الأولي إلى الإطار الأخير، أجمع بين التفكير البصري والأدوات التي تمنح الأفكار حياتها.", core: "مهاراتي الأساسية", coreItems: ["تصميم واجهة وتجربة المستخدم", "الهوية البصرية", "الموشن جرافيك"], languageTitle: "اللغات", languages: ["العربية · اللغة الأم", "الإنجليزية"], toolsCaption: "الأدوات التي أعمل بها" },
  services: { eyebrow: "خدماتي", title: "كيف أمنح الأفكار حياتها", description: "تصميم مدروس للعلامات التجارية والشاشات والصور المتحركة، مع الاهتمام دائماً بجمهورك وأهداف مشروعك.", items: [
    { title: "واجهة وتجربة المستخدم", subtitle: "تجارب رقمية سهلة وواضحة", description: "واجهات واضحة وسهلة الاستخدام للمواقع والهواتف والتلفاز، بتخطيطات تناسب طريقة تفاعل المستخدمين." },
    { title: "الهوية البصرية", subtitle: "لغة بصرية تميّز علامتك", description: "شعارات وعناصر هوية وتغليف وأنظمة بصرية متناسقة عبر المطبوعات والمواد الرقمية." },
    { title: "التصميم الجرافيكي", subtitle: "أفكار تتحول إلى صورة", description: "ملفات تعريفية وكتيبات وتصاميم للتواصل الاجتماعي ومواد إعلانية تعبّر عن رسالتك بوضوح." },
    { title: "الموشن والفيديو", subtitle: "قصص تنبض بالحركة", description: "موشن جرافيك وتصوير وتصميم فيديو ومونتاج لإنتاج محتوى تسويقي جذاب ومتسق." },
  ] },
  experience: { eyebrow: "رحلتي المهنية", title: "خبرات تصقل عملي", description: "تجارب مع جهات في قطاعات الرعاية الصحية والتجزئة والتصنيع والأغذية في المملكة العربية السعودية.", present: "عملي الحالي", items: [
    { company: "مجموعة إكسبرت كير الطبية", role: "مصمم جرافيك / مصور / محرر فيديو", period: "٢٠٢٥ – حتى الآن", points: ["أقدّم محتوى بصرياً متكاملاً للقنوات التسويقية، يشمل التصميم والتصوير وتحرير الفيديو.", "أضمن اتساق تطبيق الهوية البصرية عبر الأصول الرقمية ومواد الحملات."] },
    { company: "باصفر لقطع غيار السيارات", role: "مصمم هوية بصرية", period: "٢٠٢٤ – ٢٠٢٥", points: ["طوّرت عناصر الهوية البصرية لضمان التناسق عبر مواد المتجر.", "صمّمت عناصر العلامة الأساسية، بما فيها استخدامات الشعار والفواتير والزيّ الموحد، بما يتوافق مع إرشادات الهوية."] },
    { company: "موزونة لتحليل تكوين الجسم", role: "مصمم واجهات وتصميم بصري", period: "٢٠٢٤ – ٢٠٢٥", points: ["صمّمت شعار الشركة والتغليف والملفات الطبية.", "أنشأت تصاميم منصات التواصل الاجتماعي وساهمت في تصميم واجهة وتجربة المستخدم للواجهة الرقمية."] },
    { company: "الوصابي للبلاستيك", role: "مصمم منتجات وتصميم بصري", period: "٢٠٢٤", points: ["أنشأت تصاميم بصرية لمنتجات التغليف مع الحفاظ على نظام عرض متسق.", "بنيت قوالب قابلة لإعادة الاستخدام لتوحيد مواد التواصل الخاصة بالمنتجات."] },
    { company: "أبو سرهد لصناعة المنتجات الغذائية", role: "مصمم جرافيك", period: "٢٠٢٣ – ٢٠٢٤", points: ["صمّمت الملف التعريفي للشركة والمواد الترويجية الأساسية لدعم التواصل البصري للعلامة.", "طوّرت تخطيطات الكتيبات وتصاميم إعلانات الشاحنات لتعزيز حضور العلامة أثناء التوزيع."] },
  ] },
  education: { eyebrow: "التعليم", title: "أساس في فن التواصل البصري", university: "جامعة بهتشه شهير", degree: "بكالوريوس تصميم التواصل البصري", country: "تركيا", period: "٢٠٢١ – ٢٠٢٥", description: "دراسة إبداعية تجمع بين التواصل والتصميم والطريقة التي يتفاعل بها الناس مع العالم." },
  banner: { eyebrow: "لديك مشروع في ذهنك؟", title: "لنصنع شيئاً مميزاً معاً.", description: "علامة تجارية، واجهة، أو قصة. يسعدني سماع فكرتك.", cta: "تواصل معي" },
  contact: { eyebrow: "تواصل معي", title: "يسعدني أن أسمع منك", description: "لديك فكرة أو مشروع أو فرصة تعاون؟ لنبدأ حواراً ونحوّل رؤيتك إلى واقع.", formTitle: "أخبرني عن مشروعك", name: "اسمك", email: "بريدك الإلكتروني", phone: "هاتفك (اختياري)", subject: "الموضوع", message: "أخبرني عن فكرتك…", send: "إعداد الرسالة", note: "ستُفتح الرسالة في تطبيق بريدك الإلكتروني لتراجعها وترسلها.", prepared: "مسودة رسالتك جاهزة. افتحها في تطبيق البريد الإلكتروني لإرسالها.", emailAction: "فتح مسودة البريد", required: "مطلوب" },
};

export const dictionaries: Record<Locale, Dictionary> = { en, ar };
export const toolkit = [
  { name: "Figma", short: "Fi", color: "figma" },
  { name: "Illustrator", short: "Ai", color: "illustrator" },
  { name: "Photoshop", short: "Ps", color: "photoshop" },
  { name: "After Effects", short: "Ae", color: "aftereffects" },
  { name: "Premiere Pro", short: "Pr", color: "premiere" },
];
