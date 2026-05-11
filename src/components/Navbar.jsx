import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1 }}
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <div>
          <h1 className="text-2xl tracking-[0.3em] font-light">
            AL HAJJAR
          </h1>
        </div>

        <nav className="hidden md:flex items-center gap-10 uppercase tracking-[0.2em] text-sm">
          <a href="#" className="hover:text-[#c6a972] duration-300">
            Home
          </a>

          <a href="#" className="hover:text-[#c6a972] duration-300">
            About
          </a>

          <a href="#" className="hover:text-[#c6a972] duration-300">
            Projects
          </a>

          <a href="#" className="hover:text-[#c6a972] duration-300">
            Contact
          </a>
        </nav>

        <button className="border border-[#c6a972] px-5 py-2 rounded-full hover:bg-[#c6a972] hover:text-black duration-300">
          AR | EN
        </button>
      </div>
    </motion.header>
  );
}