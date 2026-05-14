import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";

const projects = {
  graduation: {
    titleAr: "مشروع التخرج",
    titleEn: "Graduation Project",

    heroTitleAr: "مشروع التخرج المعد لنيل درجة البكالوريوس بالهندسة المعمارية",
    heroTitleEn:
      "Graduation Project Prepared for the Bachelor’s Degree in Architectural Engineering",

    gradeAr: "حاز على علامة B+",
    gradeEn: "Awarded Grade B+",

    pdf: "/files/graduation-thesis.pdf",
    pdfLabelAr: "تحميل مذكرة التخرج PDF",
    pdfLabelEn: "Download Thesis PDF",

    categoryAr: "عمارة / إظهار ثلاثي الأبعاد",
    categoryEn: "Architecture / 3D Visualization",

    year: "2025",

    headingAr: "مركز تنمية وتوعية للشباب - باسيليا سيتي - دمشق",
    headingEn: "Youth Development and Awareness Center - Basilia City - Damascus",

    descriptionAr:
      "مشروع معماري مستوحى من الهوية الإسلامية المعاصرة، يركز على التكوينات الهندسية، الضوء الطبيعي، والتجربة البصرية الهادئة ضمن لغة تصميم حديثة وفاخرة مع ربط العناصر الدمشقية بالحداثة والانسجام مع المحيط.",

    descriptionEn:
      "An architectural project inspired by contemporary Islamic identity, focusing on geometric compositions, natural light, and a calm visual experience within a modern and refined design language, while connecting Damascene elements with modernity and harmony with the surrounding context.",

    software: ["Revit", "Lumion", "Photoshop"],

    cover: "/projects/graduation/cover.jpg",

    gallery: [
      "/projects/graduation/1.jpg",
      "/projects/graduation/2.jpg",
      "/projects/graduation/3.jpg",
      "/projects/graduation/4.jpg",
    ],
  },

  factory: {
    titleAr: "معمل الحافظ",
    titleEn: "Al-Hafez Factory",

    categoryAr: "إعادة تأهيل وتجميل الواجهة الرئيسية",
    categoryEn: "Main Facade Rehabilitation & Beautification",

    year: "2026",

    headingAr: "دراسة لواجهة المبنى الرئيسية",
    headingEn: "Design Study for the Main Building Facade",

    descriptionAr:
      "مشروع إعادة تطوير بصري ومعماري لواجهة معمل الحافظ و تحسين الهوية البصرية، وإضافة لمسات حديثة للمشهد العمراني بإشراف الاستاذ يحيى الدنان بمكتب Nordic pmc.",

    descriptionEn:
      "A visual and architectural redevelopment project for the main facade of Al-Hafez Factory, focusing on improving the visual identity and adding modern touches to the urban scene, under the supervision of Mr. Yahya Al-Danan at Nordic PMC office.",

    pdf: "/files/al-hafez-factory.pdf",
    pdfLabelAr: "تحميل ملف معمل الحافظ PDF",
    pdfLabelEn: "Download Al-Hafez Factory PDF",

    software: ["AutoCAD", "Lumion", "Revit"],

    cover: "/projects/factory/cover.jpg",

    gallery: [
      "/projects/factory/1.jpg",
      "/projects/factory/2.jpg",
      "/projects/factory/3.jpg",
    ],
  },

  duplex: {
    titleAr: "شقة دوبليكس في مخيم اليرموك",
    titleEn: "Duplex Apartment in Yarmouk Camp",

    categoryAr: "تصميم سكني",
    categoryEn: "Residential Interior Design",

    year: "2026",

    headingAr:
      "تصميم داخلي لشقة دوبليكس سكنية لزوجين مع طفلهما ضمن منطقة مخيم اليرموك في دمشق، مع إعادة معالجة المساحات الداخلية وتطوير التقسيمات القديمة بما يتناسب مع متطلبات العميل.",

    headingEn:
      "Interior design proposal for a duplex apartment designed for a couple and their child in Yarmouk Camp, Damascus, featuring redesigned spatial planning and upgraded interior divisions tailored to the client’s lifestyle and functional needs.",

    pdf: "/files/duplex-apartments.pdf",
    pdfLabelAr: "تحميل ملف مشروع الدوبليكس PDF",
    pdfLabelEn: "Download Duplex Project PDF",

    software: ["AutoCAD"],

    cover: "/projects/duplex/cover.jpg",

    gallery: [
      "/projects/duplex/1.jpg",
      "/projects/duplex/2.jpg",
      "/projects/duplex/3.jpg",
      "/projects/duplex/4.jpg",
    ],
  },

  prayer: {
    titleAr: "غرفة الصلاة المدرسية",
    titleEn: "School Prayer Room",

    categoryAr: "تصميم داخلي",
    categoryEn: "Interior Design",

    year: "2026",

    headingAr: "فراغ داخلي هادئ بروح معاصرة",
    headingEn: "A Calm Interior Space with a Contemporary Spiritual Mood",

    descriptionAr:
      "تصميم نموذج ثابت لمصلى في مدرسة من خلال تحويل صف مدرسي إلى مصلى بمعاير ثابتة مع مقاسات مرنة ويمكن تطبيقها في عدة مدارس والنموذج تم تطبيقاه في مدرسة سامي دروبي ومدرسة الثقفي",

    descriptionEn:
      "An interior design project for a school prayer room with a calm atmosphere and modern Islamic touches, focusing on lighting, simple materials, and visual comfort.",

    software: [ "Lumion", "Revit"],

    cover: "/projects/prayer/cover.jpg",

    gallery: [
      "/projects/prayer/1.jpg",
      "/projects/prayer/2.jpg",
      "/projects/prayer/3.jpg",
      "/projects/prayer/4.jpg",
      "/projects/prayer/5.jpg",
      "/projects/prayer/6.jpg",
    ],

    pdf: "/files/prayer.pdf",
    pdfLabelAr: "تحميل ملف مشروع غرفة الصلاة PDF",
    pdfLabelEn: "Download prayer room Project PDF",
  },
};

export default function ProjectPage({ lang = "ar" }) {
  const { slug } = useParams();
  const project = projects[slug];
  const isAr = lang === "ar";

  if (!project) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f6efdf] text-[#12372a]">
        <div className="text-center">
          <h1 className="mb-6 text-5xl">
            {isAr ? "المشروع غير موجود" : "Project Not Found"}
          </h1>

          <Link
            to="/"
            className="rounded-full bg-[#12372a] px-8 py-4 text-white"
          >
            {isAr ? "العودة للرئيسية" : "Back Home"}
          </Link>
        </div>
      </main>
    );
  }

  const heroTitle = isAr
    ? project.heroTitleAr || project.titleAr
    : project.heroTitleEn || project.titleEn;

  const gradeText = isAr ? project.gradeAr : project.gradeEn;

  const pdfLabel = isAr
    ? project.pdfLabelAr || "تحميل الملف PDF"
    : project.pdfLabelEn || "Download PDF";

  return (
    <main
      dir={isAr ? "rtl" : "ltr"}
      className="min-h-screen overflow-hidden bg-[#f6efdf] text-[#12372a]"
    >
      <div className="fixed inset-0 bg-[#f6efdf]" />
      <div className="fixed -top-80 -left-80 h-[900px] w-[900px] rounded-full bg-[#12372a]/18 blur-[220px]" />
      <div className="fixed -bottom-80 -right-80 h-[900px] w-[900px] rounded-full bg-[#c9a56d]/25 blur-[220px]" />

      <Link
        to="/"
        className="fixed left-6 top-6 z-50 rounded-full border border-[#c9a56d]/40 bg-[#f6efdf]/80 px-6 py-3 text-sm uppercase tracking-[0.2em] backdrop-blur-xl duration-300 hover:bg-[#12372a] hover:text-white"
      >
        {isAr ? "العودة" : "Back"}
      </Link>

      <section className="relative h-screen overflow-hidden">
        <img
          src={project.cover}
          alt={isAr ? project.titleAr : project.titleEn}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        <div className="relative z-10 flex h-full items-center justify-center px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            className="max-w-6xl"
          >
            <p className="mb-6 text-sm uppercase tracking-[0.35em] text-[#d7bb88]">
              {isAr ? project.categoryAr : project.categoryEn}
            </p>

            <h1 className="mx-auto mb-7 max-w-5xl text-4xl font-light leading-tight text-white md:text-7xl">
              {heroTitle}
            </h1>

            {gradeText && (
              <div className="mb-8 flex justify-center">
                <span className="rounded-full border border-[#c9a56d]/50 bg-[#f6efdf]/15 px-6 py-3 text-sm tracking-[0.12em] text-[#f3dca4] backdrop-blur-xl md:text-base">
                  {gradeText}
                </span>
              </div>
            )}

            <div className="mx-auto h-[2px] w-40 bg-[#c9a56d]" />
          </motion.div>
        </div>
      </section>

      <section className="relative z-10 mx-auto grid max-w-7xl gap-16 px-6 py-28 md:grid-cols-2">
        <div>
          <p className="mb-5 text-sm uppercase tracking-[0.35em] text-[#9f7135]">
            {isAr ? "نبذة عن المشروع" : "About Project"}
          </p>

          <h2 className="mb-10 text-4xl leading-tight md:text-5xl">
            {isAr ? project.headingAr : project.headingEn}
          </h2>

          <p className="text-xl leading-loose text-[#355d4d]">
            {isAr ? project.descriptionAr : project.descriptionEn}
          </p>
        </div>

        <div className="rounded-[3rem] border border-[#c9a56d]/20 bg-white/40 p-10 shadow-2xl backdrop-blur-2xl">
          <div className="mb-10">
            <p className="mb-3 text-sm uppercase tracking-[0.35em] text-[#9f7135]">
              {isAr ? "السنة" : "Year"}
            </p>

            <h3 className="text-4xl">{project.year}</h3>
          </div>

          <div>
            <p className="mb-5 text-sm uppercase tracking-[0.35em] text-[#9f7135]">
              {isAr ? "البرامج المستخدمة" : "Software"}
            </p>

            <div className="flex flex-wrap gap-4">
              {project.software.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#c9a56d]/30 bg-[#f6efdf]/70 px-6 py-3 text-lg"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-32">
        <div className="mb-16 text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-[#9f7135]">
            {isAr ? "معرض الصور" : "Gallery"}
          </p>

          <h2 className="text-5xl md:text-7xl">
            {isAr ? "تفاصيل المشروع" : "Project Details"}
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {project.gallery.map((img, index) => (
            <motion.div
              key={img}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              viewport={{ once: true }}
              className="group overflow-hidden rounded-[2.5rem] border border-[#c9a56d]/20 bg-white/40 shadow-2xl"
            >
              <img
                src={img}
                alt=""
                className="h-[500px] w-full object-cover duration-700 group-hover:scale-105"
              />
            </motion.div>
          ))}
        </div>

        {project.pdf && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-20 flex justify-center"
          >
            <a
              href={project.pdf}
              download
              className="
                group relative overflow-hidden rounded-full
                border border-[#c9a56d]/40
                bg-[#12372a]
                px-10 py-5
                text-sm uppercase tracking-[0.22em]
                text-[#f6efdf]
                shadow-2xl
                duration-500
                hover:scale-105
              "
            >
              <span className="relative z-10">{pdfLabel}</span>

              <div
                className="
                  absolute inset-0
                  translate-y-full
                  bg-[#c9a56d]
                  duration-500
                  group-hover:translate-y-0
                "
              />

              <span
                className="
                  absolute inset-0 z-20
                  flex items-center justify-center
                  opacity-0 duration-500
                  group-hover:opacity-100
                  text-[#12372a]
                "
              >
                {pdfLabel}
              </span>
            </a>
          </motion.div>
        )}
      </section>
    </main>
  );
}