import { useState } from "react";
import { motion } from "framer-motion";
import { Routes, Route, Link } from "react-router-dom";
import ProjectPage from "./pages/ProjectPage";

const content = {
  en: {
    nav: ["About", "Projects", "Skills", "Experience", "Contact"],
    heroTag: "Architecture  ",
    firstName: "Mohammed",
    lastName: "Al Hajjar",
    heroText:
      "Architectural Engineer and Graphic Designer creating modern spaces, visual identities, 3D visualizations, branding and refined design experiences.",
    explore: "Explore Projects",
    contactStudio: "Contact",
    aboutTag: "About",
    aboutTitle: "Designing spaces with identity, depth and soul.",
    aboutText:
      "Creative and detail-oriented Architectural Engineer and Graphic Designer passionate about visual design, 3D modeling, architectural visualization, branding, social media content, realistic renders and innovative concepts.",
    projectsTag: "Selected Works",
    projectsTitle: "Architectural Portfolio",
    skillsTag: "Expertise",
    skillsTitle: "Skills & Tools",
    expTag: "Career Path",
    expTitle: "Experience",
    contactTag: "Contact",
    contactTitle: "Let’s build something timeless.",
    contactText:
      "Available for architectural visualization, branding, social media design, 2D/3D projects and refined visual concepts.",
    stats: ["Graduation", "Projects", "Visualizer"],
    whatsapp: "WhatsApp",
    instagram: "Instagram",
  },

  ar: {
    nav: ["نبذة", "المشاريع", "المهارات", "الخبرات", "تواصل"],
    heroTag: "مهندس معماري",
    firstName: "محمد",
    lastName: "الحجّار",
    heroText:
      "مهندس معماري ومصمم غرافيك يعمل على تصميم المساحات الحديثة، الإظهار ثلاثي الأبعاد، البراندينغ، التجارب البصرية الراقية والهويات البصرية.",
    explore: "استعرض المشاريع",
    contactStudio: "تواصل  ",
    aboutTag: "نبذة",
    aboutTitle: "تصميم مساحات تحمل هوية وعمقاً وروحاً.",
    aboutText:
      "مهندس معماري ومصمم غرافيك شغوف بالتصميم البصري، النمذجة ثلاثية الأبعاد، الإظهار المعماري، الهويات البصرية، محتوى السوشال ميديا، الإظهار الواقعي، والمفاهيم الإبداعية.",
    projectsTag: "أعمال مختارة",
    projectsTitle: "معرض الأعمال المعمارية",
    skillsTag: "الخبرات",
    skillsTitle: "المهارات والبرامج",
    expTag: "المسار المهني",
    expTitle: "الخبرات العملية",
    contactTag: "تواصل",
    contactTitle: "لنصنع شيئاً مميزاً.",
    contactText:
      "متاح للعمل على الإظهار المعماري، الهوية البصرية، تصميم السوشال ميديا، مشاريع 2D/3D، والمفاهيم البصرية الراقية.",
    stats: ["سنة التخرج", "مشاريع", "إظهار"],
    whatsapp: "واتساب",
    instagram: "إنستغرام",
  },
};

const projects = [
  {
    slug: "graduation",
    titleEn: "Graduation Project",
    titleAr: "مشروع التخرج",
    typeEn: "Architecture / 3D Visualization",
    typeAr: "عمارة / إظهار ثلاثي الأبعاد",
    image: "/projects/graduation.jpg",
  },
  {
    slug: "factory",
    titleEn: "Al-Hafez Factory",
    titleAr: "معمل الحافظ",
    typeEn: "Rehabilitation & Beautification",
    typeAr: "إعادة تأهيل وتجميل",
    image: "/projects/factory.jpg",
  },
  {
    slug: "duplex",
    titleEn: "Duplex Apartments",
    titleAr: " تصميم شقق دوبلكس في مخيم اليروموك",
    typeEn: "Residential Planning / Yarmouk",
    typeAr: "تصميم سكني / اليرموك",
    image: "/projects/duplex.jpg",
  },
  {
    slug: "prayer",
    titleEn: "School Prayer Room",
    titleAr: "مصلى في المدرسية",
    typeEn: "Interior Design",
    typeAr: "تصميم داخلي",
    image: "/projects/prayer.jpg",
  },
];

const skills = {
  en: [
    "Architectural Design",
    "3D Visualization",
    "Graphic Design",
    "Brand Identity",
    "Social Media Design",
    "AutoCAD",
    "Revit",
    "Lumion",
    "V-Ray",
    "3ds Max",
    "Photoshop",
    "Illustrator",
    "Remote Collaboration",
  ],
  ar: [
    "التصميم المعماري",
    "الإظهار ثلاثي الأبعاد",
    "التصميم الغرافيكي",
    "الهويات البصرية",
    "تصميم السوشال ميديا",
    "AutoCAD",
    "Revit",
    "Lumion",
    "V-Ray",
    "3ds Max",
    "Photoshop",
    "Illustrator",
    "العمل عن بُعد",
  ],
};

const experiences = [
  {
    year: "2024 — Present",
    titleEn: "Graphic Designer & 2D/3D Visualizer",
    titleAr: "مصمم غرافيك ومظهر 2D/3D",
    placeEn: "Khibrat Real Estate — Remote",
    placeAr: "خبرات العقارية — عن بُعد",
  },
  {
    year: "2020 — Present",
    titleEn: "Freelance Graphic Designer",
    titleAr: "مصمم غرافيك حر",
    placeEn: "Logos, social media, 3D visualization",
    placeAr: "شعارات، سوشال ميديا، وإظهار ثلاثي الأبعاد",
  },
  {
    year: "2023",
    titleEn: "Graphic Designer & 3D Artist",
    titleAr: "مصمم غرافيك وفنان ثلاثي الأبعاد",
    placeEn: "Green Mawared Company",
    placeAr: "شركة Green Mawared",
  },
  {
    year: "2021",
    titleEn: "Volunteer Tutor",
    titleAr: "مدرّس متطوع",
    placeEn: "Badr Al-Din Al-Hasani Religious School",
    placeAr: "مدرسة بدر الدين الحسني الشرعية",
  },
];

function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0, pointerEvents: "none" }}
      transition={{ duration: 1, delay: 2.4 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#12372a]"
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative text-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-20 rounded-full border border-[#c9a56d]/30"
        />

        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-12 rounded-full border border-[#f6efdf]/20"
        />

        <motion.h1
          initial={{ letterSpacing: "0.1em", opacity: 0 }}
          animate={{ letterSpacing: "0.35em", opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="text-4xl font-light tracking-[0.35em] text-[#f6efdf] md:text-6xl"
        >
          AL HAJJAR
        </motion.h1>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 220 }}
          transition={{ duration: 1.4, delay: 0.5 }}
          className="mx-auto mt-8 h-[1px] bg-[#c9a56d]"
        />

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-8 text-xs uppercase tracking-[0.45em] text-[#c9a56d]"
        >
          Architecture • Design • Visualization
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  const [lang, setLang] = useState("ar");
  const t = content[lang];
  const isAr = lang === "ar";

  return (
    <Routes>
      <Route
        path="/"
        element={
          <main
            dir={isAr ? "rtl" : "ltr"}
            className="relative min-h-screen overflow-hidden bg-[#f6efdf] text-[#12372a]"
          >
            <LoadingScreen />
            <Background />
            <Navbar lang={lang} setLang={setLang} t={t} />
            <Hero t={t} />
            <About t={t} />
            <Projects lang={lang} t={t} />
            <Skills lang={lang} t={t} />
            <Experience lang={lang} t={t} />
            <Contact t={t} />
          </main>
        }
      />

      <Route path="/project/:slug" element={<ProjectPage lang={lang} />} />
    </Routes>
  );
}

function Background() {
  return (
    <>
      <div className="fixed inset-0 bg-[#f6efdf]" />

      <div
        className="
          fixed inset-0 opacity-[0.55]
          [background-image:
          radial-gradient(circle_at_18%_18%,rgba(201,165,109,0.24)_0,transparent_24%),
          radial-gradient(circle_at_82%_12%,rgba(18,55,42,0.18)_0,transparent_22%),
          radial-gradient(circle_at_50%_90%,rgba(201,165,109,0.22)_0,transparent_28%),
          linear-gradient(120deg,rgba(255,255,255,0.35),transparent_45%,rgba(18,55,42,0.08))]
        "
      />

      <div className="fixed left-1/2 top-[52%] h-[980px] w-[760px] -translate-x-1/2 -translate-y-1/2 opacity-[0.16]">
        <svg viewBox="0 0 760 980" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M380 28C560 160 660 310 660 515V940H100V515C100 310 200 160 380 28Z" stroke="#12372a" strokeWidth="3" />
          <path d="M380 88C520 210 590 340 590 525V870H170V525C170 340 240 210 380 88Z" stroke="#c9a56d" strokeWidth="2.2" />
          <path d="M380 155C485 255 530 370 530 535V795H230V535C230 370 275 255 380 155Z" stroke="#12372a" strokeWidth="1.4" />
          <circle cx="380" cy="515" r="205" stroke="#c9a56d" strokeWidth="1.3" />
          <circle cx="380" cy="515" r="145" stroke="#12372a" strokeWidth="1" />
          <circle cx="380" cy="515" r="78" stroke="#c9a56d" strokeWidth="0.9" />
          <path d="M380 300C440 365 480 435 480 515C480 595 440 665 380 730C320 665 280 595 280 515C280 435 320 365 380 300Z" stroke="#c9a56d" strokeWidth="1.3" />
        </svg>
      </div>

      <motion.div
        animate={{ y: [0, -25, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="fixed left-0 top-1/2 h-[620px] w-[240px] -translate-y-1/2 opacity-[0.18]"
      >
        <svg viewBox="0 0 240 620" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 20C150 95 215 200 215 310C215 420 150 525 20 600" stroke="#c9a56d" strokeWidth="2" />
          <path d="M55 85C145 145 185 225 185 310C185 395 145 475 55 535" stroke="#12372a" strokeWidth="1.2" />
          <path d="M88 155C138 195 160 250 160 310C160 370 138 425 88 465" stroke="#c9a56d" strokeWidth="1" />
          <circle cx="115" cy="310" r="58" stroke="#12372a" strokeWidth="0.8" />
          <circle cx="115" cy="310" r="26" stroke="#c9a56d" strokeWidth="0.8" />
        </svg>
      </motion.div>

      <motion.div
        animate={{ y: [0, 25, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="fixed right-0 top-1/2 h-[620px] w-[240px] -translate-y-1/2 rotate-180 opacity-[0.18]"
      >
        <svg viewBox="0 0 240 620" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 20C150 95 215 200 215 310C215 420 150 525 20 600" stroke="#c9a56d" strokeWidth="2" />
          <path d="M55 85C145 145 185 225 185 310C185 395 145 475 55 535" stroke="#12372a" strokeWidth="1.2" />
          <path d="M88 155C138 195 160 250 160 310C160 370 138 425 88 465" stroke="#c9a56d" strokeWidth="1" />
          <circle cx="115" cy="310" r="58" stroke="#12372a" strokeWidth="0.8" />
          <circle cx="115" cy="310" r="26" stroke="#c9a56d" strokeWidth="0.8" />
        </svg>
      </motion.div>

      <div className="fixed -top-80 -left-80 h-[900px] w-[900px] rounded-full bg-[#12372a]/18 blur-[220px]" />
      <div className="fixed -bottom-80 -right-80 h-[900px] w-[900px] rounded-full bg-[#c9a56d]/25 blur-[220px]" />

      <div
        className="
          fixed inset-0 opacity-[0.035]
          [background-size:110px_110px]
          [background-image:
          linear-gradient(45deg,transparent_46%,#12372a_47%,#12372a_48%,transparent_49%),
          linear-gradient(-45deg,transparent_46%,#c9a56d_47%,#c9a56d_48%,transparent_49%),
          radial-gradient(circle,#c9a56d_1px,transparent_1.5px)]
        "
      />

      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,transparent_45%,rgba(18,55,42,0.10)_100%)]" />
      <div className="fixed inset-0 bg-gradient-to-b from-white/10 via-transparent to-[#12372a]/12" />
    </>
  );
}

function Navbar({ lang, setLang, t }) {
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1 }}
      className="fixed left-0 top-0 z-50 w-full border-b border-[#12372a]/10 bg-[#f6efdf]/75 backdrop-blur-2xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link to="/" className="text-2xl font-light tracking-[0.35em]">
          AL HAJJAR
        </Link>

        <nav className="hidden items-center gap-8 text-xs uppercase tracking-[0.22em] md:flex">
          <a href="#about" className="duration-300 hover:text-[#b88946]">{t.nav[0]}</a>
          <a href="#projects" className="duration-300 hover:text-[#b88946]">{t.nav[1]}</a>
          <a href="#skills" className="duration-300 hover:text-[#b88946]">{t.nav[2]}</a>
          <a href="#experience" className="duration-300 hover:text-[#b88946]">{t.nav[3]}</a>
          <a href="#contact" className="duration-300 hover:text-[#b88946]">{t.nav[4]}</a>
        </nav>

        <button
          onClick={() => setLang(lang === "ar" ? "en" : "ar")}
          className="rounded-full border border-[#c9a56d] px-5 py-2 text-sm uppercase tracking-[0.2em] duration-300 hover:bg-[#12372a] hover:text-white"
        >
          {lang === "ar" ? "EN" : "AR"}
        </button>
      </div>
    </motion.header>
  );
}

function Hero({ t }) {
  return (
    <section id="home" className="relative z-10 flex min-h-screen items-center justify-center px-6 pt-32">
      <motion.div
        animate={{ y: [0, -18, 0], scale: [1, 1.03, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-28 h-[650px] w-[650px] max-w-[90vw] rounded-t-full border-[10px] border-[#12372a]/10"
      />

      <motion.div
        animate={{ y: [0, 14, 0], opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-40 h-[520px] w-[520px] max-w-[78vw] rounded-t-full border border-[#c9a56d]/25"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 text-center lg:grid-cols-[1.05fr_0.95fr] lg:text-start">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mb-8 text-xs uppercase tracking-[0.28em] text-[#9f7135] md:text-sm md:tracking-[0.45em]"
          >
            {t.heroTag}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 70, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.2 }}
            className="text-[4.2rem] font-light leading-[0.9] md:text-[8.5rem]"
          >
            {t.firstName}
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 90, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.35 }}
            className="gold-text text-[3.5rem] font-light leading-none md:text-[6.8rem]"
          >
            {t.lastName}
          </motion.h2>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 240 }}
            transition={{ duration: 1.6 }}
            className="mx-auto my-10 h-[2px] bg-[#c9a56d] lg:mx-0"
          />

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 1 }}
            className="mx-auto mb-14 max-w-3xl text-xl leading-loose text-[#355d4d] md:text-2xl lg:mx-0"
          >
            {t.heroText}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-wrap justify-center gap-5 lg:justify-start"
          >
            <a
              href="#projects"
              className="rounded-full bg-[#12372a] px-10 py-5 text-sm uppercase tracking-[0.22em] text-white shadow-2xl duration-500 hover:scale-105"
            >
              {t.explore}
            </a>

            <a
              href="#contact"
              className="rounded-full border border-[#12372a] px-10 py-5 text-sm uppercase tracking-[0.22em] duration-500 hover:bg-[#12372a] hover:text-white"
            >
              {t.contactStudio}
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 60 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.35 }}
          className="relative mx-auto w-full max-w-[430px]"
        >
          <motion.div
            animate={{ scale: [1, 1.08, 1], opacity: [0.22, 0.35, 0.22] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -inset-8 rounded-t-full bg-[#c9a56d]/25 blur-[80px]"
          />

          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <div className="absolute -inset-5 rounded-t-full border border-[#c9a56d]/40" />
            <div className="absolute inset-4 rounded-t-full border border-[#12372a]/25" />

            <div className="relative overflow-hidden rounded-t-full rounded-b-[2.5rem] border border-[#c9a56d]/50 bg-[#12372a]/10 p-3 shadow-2xl">
              <div className="overflow-hidden rounded-t-full rounded-b-[2rem] bg-[#eadfca]">
                <img
                  src="/engineer.jpg"
                  alt="Mohammed Al Hajjar"
                  className="h-[560px] w-full object-cover object-center duration-700 hover:scale-105"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function About({ t }) {
  return (
    <section id="about" className="relative z-10 mx-auto max-w-7xl px-6 py-32">
      <div className="grid items-center gap-12 md:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <p className="mb-4 text-sm uppercase tracking-[0.4em] text-[#9f7135]">
            {t.aboutTag}
          </p>

          <h2 className="text-5xl leading-tight md:text-7xl">
            {t.aboutTitle}
          </h2>

          <div className="mt-10 h-[2px] w-40 bg-[#c9a56d]" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1 }}
          className="glass relative overflow-hidden rounded-[3rem] p-8 shadow-2xl md:p-12"
        >
          <motion.div
            animate={{ x: ["-20%", "20%", "-20%"] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 opacity-[0.1]"
          >
            <svg width="120%" height="100%" viewBox="0 0 900 500" fill="none">
              <path d="M40 430H860" stroke="#12372a" strokeWidth="1" />
              <path d="M90 390H810" stroke="#c9a56d" strokeWidth="1" />
              <path d="M170 430V170C170 95 230 40 300 40C370 40 430 95 430 170V430" stroke="#12372a" strokeWidth="1.2" />
              <path d="M470 430V170C470 95 530 40 600 40C670 40 730 95 730 170V430" stroke="#c9a56d" strokeWidth="1.2" />
              <circle cx="300" cy="250" r="95" stroke="#c9a56d" strokeWidth="1" />
              <circle cx="600" cy="250" r="95" stroke="#12372a" strokeWidth="1" />
            </svg>
          </motion.div>

          <div className="relative">
            <p className="mx-auto max-w-3xl text-center text-xl leading-loose text-[#355d4d] md:text-2xl">
              {t.aboutText}
            </p>

            <div className="my-10 h-[1px] w-full bg-gradient-to-r from-transparent via-[#c9a56d]/40 to-transparent" />

            <div className="grid gap-5 sm:grid-cols-2">
              <Stat number="2025" label={t.stats[0]} />
              <Stat number="7+" label={t.stats[1]} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ number, label }) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.35 }}
      className="rounded-[2rem] border border-[#c9a56d]/25 bg-[#f6efdf]/65 p-8 text-center shadow-lg backdrop-blur-xl"
    >
      <h3 className="text-5xl font-light text-[#12372a]">{number}</h3>

      <p className="mt-4 text-sm tracking-[0.2em] text-[#9f7135]">
        {label}
      </p>
    </motion.div>
  );
}

function Projects({ lang, t }) {
  return (
    <section id="projects" className="relative z-10 px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <p className="mb-4 text-center text-sm uppercase tracking-[0.4em] text-[#9f7135]">
          {t.projectsTag}
        </p>

        <h2 className="mb-16 text-center text-5xl md:text-7xl">
          {t.projectsTitle}
        </h2>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <Link
              key={project.slug}
              to={`/project/${project.slug}`}
              state={{ lang }}
            >
              <motion.article
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group overflow-hidden rounded-[3rem] border border-[#c9a56d]/40 bg-[#12372a] shadow-2xl"
              >
                <div className="h-[420px] overflow-hidden bg-[#e7dcc8]">
                  <img
                    src={project.image}
                    alt={lang === "ar" ? project.titleAr : project.titleEn}
                    className="h-full w-full object-cover opacity-90 duration-700 group-hover:scale-110 group-hover:opacity-100"
                  />
                </div>

                <div className="p-8 text-white">
                  <p className="mb-3 text-sm uppercase tracking-[0.22em] text-[#c9a56d]">
                    {lang === "ar" ? project.typeAr : project.typeEn}
                  </p>

                  <h3 className="text-4xl">
                    {lang === "ar" ? project.titleAr : project.titleEn}
                  </h3>
                </div>
              </motion.article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills({ lang, t }) {
  return (
    <section id="skills" className="relative z-10 mx-auto max-w-7xl px-6 py-28">
      <p className="mb-4 text-center text-sm uppercase tracking-[0.4em] text-[#9f7135]">
        {t.skillsTag}
      </p>

      <h2 className="mb-14 text-center text-5xl md:text-7xl">
        {t.skillsTitle}
      </h2>

      <div className="flex flex-wrap justify-center gap-4">
        {skills[lang].map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-[#12372a]/20 bg-white/30 px-6 py-4 text-lg text-[#12372a] shadow-lg backdrop-blur-xl"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

function Experience({ lang, t }) {
  return (
    <section id="experience" className="relative z-10 mx-auto max-w-5xl px-6 py-28">
      <p className="mb-4 text-center text-sm uppercase tracking-[0.4em] text-[#9f7135]">
        {t.expTag}
      </p>

      <h2 className="mb-16 text-center text-5xl md:text-7xl">{t.expTitle}</h2>

      <div className="space-y-6">
        {experiences.map((item) => (
          <div key={item.titleEn} className="glass rounded-[2rem] p-8 shadow-xl">
            <p className="mb-2 text-sm uppercase tracking-[0.3em] text-[#9f7135]">
              {item.year}
            </p>

            <h3 className="text-3xl">
              {lang === "ar" ? item.titleAr : item.titleEn}
            </h3>

            <p className="mt-3 text-lg text-[#355d4d]">
              {lang === "ar" ? item.placeAr : item.placeEn}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact({ t }) {
  return (
    <section id="contact" className="relative z-10 px-6 py-32">
      <div className="mx-auto max-w-6xl rounded-[4rem] bg-[#12372a] p-10 text-center text-white shadow-2xl md:p-20">
        <p className="mb-4 text-sm uppercase tracking-[0.4em] text-[#c9a56d]">
          {t.contactTag}
        </p>

        <h2 className="mb-8 text-5xl md:text-7xl">{t.contactTitle}</h2>

        <p className="mx-auto mb-12 max-w-3xl text-xl leading-loose text-white/75">
          {t.contactText}
        </p>

        <div className="flex flex-wrap justify-center gap-5">
          <a
            href="https://wa.me/963938669400"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-[#c9a56d] px-8 py-4 text-sm uppercase tracking-[0.22em] text-[#12372a]"
          >
            {t.whatsapp}
          </a>

          <a
            href="https://instagram.com/mohammedalhajjar7"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[#c9a56d] px-8 py-4 text-sm uppercase tracking-[0.22em] text-[#c9a56d]"
          >
            {t.instagram}
          </a>
        </div>
      </div>
    </section>
  );
}