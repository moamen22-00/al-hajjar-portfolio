import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";

const projects = {
  graduation: {
    titleAr: "مشروع التخرج",
    titleEn: "Graduation Project",

    categoryAr: "عمارة / إظهار ثلاثي الأبعاد",
    categoryEn: "Architecture / 3D Visualization",

    year: "2025",

    headingAr: "تصميم معماري يجمع بين الهوية والفخامة",
    headingEn: "Architectural design blending identity and luxury",

    descriptionAr:
      "مشروع معماري مستوحى من الهوية الإسلامية المعاصرة، يركز على التكوينات الهندسية، الضوء الطبيعي، والتجربة البصرية الهادئة ضمن لغة تصميم حديثة وفاخرة.",

    descriptionEn:
      "An architectural project inspired by contemporary Islamic identity, focusing on geometric compositions, natural light, and a calm visual experience within a modern and refined design language.",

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
    titleAr: "مصنع الحافظ",
    titleEn: "Al-Hafez Factory",

    categoryAr: "إعادة تأهيل وتجميل",
    categoryEn: "Rehabilitation & Beautification",

    year: "2024",

    headingAr: "تطوير بصري ومعماري للواجهة الصناعية",
    headingEn: "Visual and architectural upgrade for an industrial facade",

    descriptionAr:
      "مشروع إعادة تطوير بصري ومعماري لمعمل صناعي مع معالجة الواجهات، تحسين الهوية البصرية، وإضافة لمسات حديثة للمشهد العمراني.",

    descriptionEn:
      "A visual and architectural redevelopment project for an industrial facility, focusing on facade treatment, visual identity improvement, and modern additions to the urban scene.",

    software: ["AutoCAD", "Lumion", "Photoshop"],

    cover: "/projects/factory/cover.jpg",

    gallery: [
      "/projects/factory/1.jpg",
      "/projects/factory/2.jpg",
      "/projects/factory/3.jpg",
    ],
  },

  duplex: {
    titleAr: "شقق دوبلكس",
    titleEn: "Duplex Apartments",

    categoryAr: "تصميم سكني",
    categoryEn: "Residential Design",

    year: "2024",

    headingAr: "تصميم سكني حديث يجمع الراحة والأناقة",
    headingEn: "Modern residential design combining comfort and elegance",

    descriptionAr:
      "تصميم وحدات سكنية حديثة تجمع بين الراحة والفخامة مع معالجة المساحات الداخلية وتوزيع الوظائف بأسلوب عملي ومعاصر.",

    descriptionEn:
      "A modern residential design project combining comfort and elegance, with a focus on interior spatial treatment and functional planning in a practical contemporary style.",

    software: ["Revit", "AutoCAD", "Photoshop"],

    cover: "/projects/duplex/cover.jpg",

    gallery: [
      "/projects/duplex/cover.jpg",
    ],
  },

  prayer: {
    titleAr: "غرفة الصلاة المدرسية",
    titleEn: "School Prayer Room",

    categoryAr: "تصميم داخلي",
    categoryEn: "Interior Design",

    year: "2023",

    headingAr: "فراغ داخلي هادئ بروح روحانية معاصرة",
    headingEn: "A calm interior space with a contemporary spiritual mood",

    descriptionAr:
      "تصميم داخلي لغرفة صلاة مدرسية بروح هادئة ولمسات إسلامية حديثة، مع تركيز على الإضاءة والخامات البسيطة والراحة البصرية.",

    descriptionEn:
      "An interior design project for a school prayer room with a calm atmosphere and modern Islamic touches, focusing on lighting, simple materials, and visual comfort.",

    software: ["3ds Max", "Lumion", "Photoshop"],

    cover: "/projects/prayer/cover.jpg",

    gallery: [
      "/projects/prayer/1.jpg",
      "/projects/prayer/2.jpg",
      "/projects/prayer/3.jpg",
    ],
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

        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

        <div className="relative z-10 flex h-full items-center justify-center px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
          >
            <p className="mb-6 text-sm uppercase tracking-[0.35em] text-[#d7bb88]">
              {isAr ? project.categoryAr : project.categoryEn}
            </p>

            <h1 className="mb-8 text-6xl font-light text-white md:text-8xl">
              {isAr ? project.titleAr : project.titleEn}
            </h1>

            <div className="mx-auto h-[2px] w-40 bg-[#c9a56d]" />
          </motion.div>
        </div>
      </section>

      <section className="relative z-10 mx-auto grid max-w-7xl gap-16 px-6 py-28 md:grid-cols-2">
        <div>
          <p className="mb-5 text-sm uppercase tracking-[0.35em] text-[#9f7135]">
            {isAr ? "نبذة عن المشروع" : "About Project"}
          </p>

          <h2 className="mb-10 text-5xl leading-tight">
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
      </section>
    </main>
  );
}