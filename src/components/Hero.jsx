import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#efe6d3] flex items-center justify-center">

      {/* ISLAMIC BACKGROUND */}

      <div className="absolute inset-0 opacity-[0.12]">
        <div className="absolute inset-0 islamic-pattern" />
      </div>

      {/* GREEN GLOW */}

      <div className="absolute top-[-150px] left-[-150px] w-[500px] h-[500px] bg-[#1f4d3a]/20 rounded-full blur-[120px]" />

      <div className="absolute bottom-[-150px] right-[-150px] w-[500px] h-[500px] bg-[#c6a972]/30 rounded-full blur-[120px]" />

      {/* ARCH */}

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] border-[18px] border-[#1f4d3a]/10 rounded-b-[350px]" />

      {/* CONTENT */}

      <div className="relative z-10 text-center px-6 max-w-6xl">

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="uppercase tracking-[0.5em] text-[#1f4d3a] text-sm mb-8 font-semibold"
        >
          Architectural & Visual Studio
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-6xl md:text-[9rem] leading-none font-light text-[#1f4d3a]"
        >
          Mohammed
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 90 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4 }}
          className="text-5xl md:text-[7rem] text-[#b08b57] font-light mb-10"
        >
          Al Hajjar
        </motion.h2>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 180 }}
          transition={{ duration: 1.5 }}
          className="h-[2px] bg-[#b08b57] mx-auto mb-10"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-xl md:text-2xl text-[#355d4d] leading-loose max-w-4xl mx-auto mb-16"
        >
          مهندس معماري ومصمم بصري متخصص في العمارة الإسلامية المعاصرة
          والتصورات ثلاثية الأبعاد والتجارب البصرية السينمائية
        </motion.p>

        {/* BUTTONS */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex flex-wrap justify-center gap-6"
        >
          <button className="bg-[#1f4d3a] text-white px-10 py-5 rounded-full uppercase tracking-[0.2em] hover:scale-105 duration-500 shadow-2xl">
            Explore Projects
          </button>

          <button className="border-2 border-[#1f4d3a] text-[#1f4d3a] px-10 py-5 rounded-full uppercase tracking-[0.2em] hover:bg-[#1f4d3a] hover:text-white duration-500">
            Contact Studio
          </button>
        </motion.div>

        {/* ISLAMIC DECOR */}

        <div className="mt-24 flex justify-center">
          <div className="w-40 h-40 rounded-full border border-[#b08b57]/40 flex items-center justify-center">
            <div className="w-24 h-24 rotate-45 border border-[#1f4d3a]/40" />
          </div>
        </div>

      </div>

      {/* BOTTOM FADE */}

      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-[#e6dcc8] to-transparent" />
    </section>
  );
}