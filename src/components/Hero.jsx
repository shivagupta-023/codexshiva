import React from 'react';
import { motion } from 'framer-motion';

const Hero = ({ darkMode }) => {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 90 } },
  };

  return (
    <section
      id="hero"
      className={`relative min-h-screen flex items-center px-4 sm:px-6 pt-24 pb-16 overflow-hidden 
      ${darkMode ? "text-white" : "text-gray-900"}`}
    >
      {/* Pink-Glow */}
      <div className="absolute top-0 right-0 w-[200px] md:w-[500px] h-[200px] md:h-[500px] bg-[#E40B53] rounded-full blur-[80px] md:blur-[120px] opacity-10 animate-pulse"></div>
      {/* Blue Glow */}
      <div className="absolute bottom-0 left-0 w-[200px] md:w-[400px] h-[200px] md:h-[400px] bg-blue-600 rounded-full blur-[80px] md:blur-[120px] opacity-10"></div>

      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-10 md:gap-16 items-center relative z-10">

        {/* TEXT LEFT SIDE */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center md:text-left"
        >
          <motion.p
            variants={itemVariants}
            className="text-[#E40B53] font-mono mb-3 text-sm sm:text-base tracking-wide"
          >
            Hi, my name is
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="font-heading text-4xl sm:text-5xl md:text-7xl font-extrabold leading-tight mb-4"
          >
            Shiva. <br />
            <span
              className={`text-transparent bg-clip-text bg-gradient-to-r 
                ${darkMode ? "from-gray-100 to-gray-400" : "from-gray-900 to-gray-600"}`}
            >
              I build things for the web.
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className={`text-base sm:text-lg md:text-xl max-w-lg mx-auto md:mx-0 mb-8 leading-relaxed 
            ${darkMode ? "text-gray-400" : "text-gray-600"}`}
          >
            I am a <span className="text-[#E40B53] font-semibold">Full Stack Engineer</span> who
            enjoys transforming ideas into fast, intuitive, and beautifully crafted
            digital experiences.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
          >
            <a
              href="#projects"
              className="w-full sm:w-auto px-8 py-4 bg-[#E40B53] text-white rounded-lg font-bold text-center 
              shadow-[0_0_14px_rgba(228,11,83,0.28)] hover:shadow-[0_0_20px_rgba(228,11,83,0.4)] 
              transition-all hover:-translate-y-1"
            >
              View Projects
            </a>
          </motion.div>
        </motion.div>

        {/* CODE BOX RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative w-full max-w-xs sm:max-w-sm md:max-w-none mx-auto md:mx-0 mt-8 md:mt-0"
        >
          <div
            className={`relative p-5 sm:p-6 rounded-2xl border backdrop-blur-xl rotate-2 hover:rotate-0 
            transition-all duration-500 
            ${darkMode ? "bg-black/40 border-white/10 shadow-xl" : "bg-black border-white/50 shadow-xl"}`}
          >
            {/* Traffic Lights */}
            <div className="flex gap-2 mb-4">
              <div className="w-3 h-3 bg-red-500 rounded-full" />
              <div className="w-3 h-3 bg-yellow-500 rounded-full" />
              <div className="w-3 h-3 bg-green-500 rounded-full" />
            </div>

            {/* Code Snippet */}
            <div className="font-mono text-sm sm:text-base leading-relaxed whitespace-nowrap">
              <span className="text-pink-500">const</span>{" "}
              <span className={`${darkMode ? "text-yellow-300" : "text-yellow-600"}`}>
                developer
              </span>{" "}
              = {"{"}
              <br />
              <span className="pl-4 text-blue-400">name:</span>{" "}
              <span className="text-green-400">'Shiva'</span>,
              <br />
              <span className="pl-4 text-blue-400">skills:</span>{" "}
              <span className="text-gray-400">[</span>
              <span className="text-green-400">'MERN'</span>,{" "}
              <span className="text-green-400">'Next.js'</span>
              <span className="text-gray-400">]</span>,
              <br />
              <span className="pl-4 text-blue-400">hardWorker:</span>{" "}
              <span className="text-pink-500">true</span>
              <br />
              {"}"}
            </div>

            {/* Floating CTA Badge */}
            <a
              href="#contact"
              className="absolute -bottom-6 -left-6 bg-[#E40B53] text-white px-4 py-2 rounded-lg 
              text-xs sm:text-sm font-semibold shadow-lg hover:bg-[#c00845] transition-colors"
            >
              Let's Collaborate 🚀
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, delay: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
      >
        <a
          href="#about"
          className={`text-sm font-mono opacity-60 hover:opacity-100 transition-opacity 
          ${darkMode ? "text-white" : "text-gray-900"}`}
        >
          Scroll Down
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
