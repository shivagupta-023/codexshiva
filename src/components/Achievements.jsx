import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight, FaRobot, FaCertificate, FaAward } from 'react-icons/fa';

// --- DATA: Achievements ---
const achievements = [
  {
    id: 1,
    title: "AI for Business Professionals",
    org: "HP LIFE Foundation",
    date: "2025",
    desc: "Completed HP LIFE’s AI course covering AI in business, prompt crafting, integrated tools, and ethical AI.",
    icon: <FaRobot />,
  },
  {
    id: 2,
    title: "Diploma in Computer Application & Programming",
    org: "IICS",
    date: "2023 - 2024",
    desc: "Completed 1.5-year diploma focused on programming fundamentals & IT skills with a 'Very Good' grade.",
    icon: <FaCertificate />,
  },
  {
    id: 3,
    title: "Best Intern Award",
    org: "Webkik Services",
    date: "2025",
    desc: "Recognized for improving website speed and performance, delivering high-impact solutions.",
    icon: <FaAward />,
  }
];

// TESTIMONIAL DATA
const testimonials = [
  {
    id: 1,
    name: "Shubham khurana",
    role: "Founder @ Webkik Services",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "Shiva delivered our MVP early. His React architecture understanding is top-tier.",
  },
  {
    id: 2,
    name: "Ajay Paal",
    role: "@ CMS IT Solutions",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    text: "Shiva doesn’t just code — he solves problems. Highly recommended.",
  },
  {
    id: 3,
    name: "Sujal Marcus",
    role: "Designer @ UI/UX Master",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
    text: "UI animations were exactly what our product needed. Great attention to detail.",
  }
];

const Achievements = ({ darkMode }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!isPaused) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isPaused]);

  return (
    <section
      id="achievements"
      className={`py-20 md:py-24 transition-colors duration-500 ${
        darkMode ? "bg-black text-gray-300" : "bg-gray-50 text-gray-700"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 md:mb-16 text-center"
        >
          <div className="flex items-center justify-center gap-2 md:gap-3 mb-3">
            <span className="text-[#E40B53] font-mono font-bold text-lg md:text-xl">05.</span>
            <h2 className={`text-2xl md:text-4xl font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>
              Achievements
            </h2>
          </div>
          <p className="max-w-lg mx-auto opacity-70 text-sm md:text-base">
            Recognitions and milestones from my journey in tech.
          </p>
        </motion.div>

        {/* ACHIEVEMENT CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 mb-20">
          {achievements.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`
                p-6 md:p-8 rounded-2xl border group transition-all duration-300
                hover:-translate-y-2
                ${
                  darkMode
                    ? "bg-[#111] border-gray-800 hover:border-[#E40B53]/50 hover:shadow-[0_0_25px_-5px_rgba(228,11,83,0.3)]"
                    : "bg-white border-gray-300 hover:border-[#E40B53]/50 hover:shadow-lg"
                }
              `}
            >
              {/* ICON */}
              <div
                className={`
                  w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-xl text-xl md:text-2xl mb-4 transition-all
                  ${
                    darkMode
                      ? "bg-gray-900 text-white group-hover:bg-[#E40B53]"
                      : "bg-gray-100 text-gray-700 group-hover:bg-[#E40B53] group-hover:text-white"
                  }
                `}
              >
                {item.icon}
              </div>

              <h3 className={`text-lg md:text-xl font-bold mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}>
                {item.title}
              </h3>

              <p className="text-xs md:text-sm font-mono text-[#E40B53] mb-3 flex items-center gap-1">
                {item.org} <span className="opacity-50">•</span> {item.date}
              </p>

              <p className="text-sm leading-relaxed opacity-80">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* TESTIMONIAL SECTION */}
        <div
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <h3
            className={`text-lg md:text-xl font-bold mb-8 flex items-center justify-center gap-2 ${
              darkMode ? "text-white" : "text-gray-900"
            }`}
          >
            <FaStar className="text-yellow-400" /> What People Say
          </h3>

          <div className="relative min-h-[240px] md:min-h-[260px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="h-full"
              >
                <div
                  className={`
                    flex flex-col md:flex-row items-center gap-6 md:gap-8 p-6 md:p-10 rounded-2xl border shadow-lg relative
                    ${
                      darkMode
                        ? "bg-[#111] border-gray-800"
                        : "bg-white border-gray-200"
                    }
                  `}
                >
                  <FaQuoteLeft
                    className={`absolute top-4 left-4 text-5xl md:text-6xl opacity-10 ${
                      darkMode ? "text-white" : "text-black"
                    }`}
                  />

                  {/* IMAGE */}
                  <img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-[#E40B53] object-cover"
                  />

                  {/* TEXT */}
                  <div className="text-center md:text-left">
                    <p
                      className={`italic text-base md:text-lg mb-4 leading-relaxed ${
                        darkMode ? "text-gray-300" : "text-gray-600"
                      }`}
                    >
                      "{testimonials[currentIndex].text}"
                    </p>

                    <h4 className={`font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>
                      {testimonials[currentIndex].name}
                    </h4>

                    <p className="text-sm font-mono text-[#E40B53]">
                      {testimonials[currentIndex].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* CONTROLS */}
          <div className="flex items-center justify-center gap-6 mt-6">
            <button
              onClick={() =>
                setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))
              }
              className={`p-2 md:p-3 rounded-full transition-all ${
                darkMode
                  ? "bg-gray-800 text-white hover:bg-[#E40B53]"
                  : "bg-gray-200 text-gray-800 hover:bg-[#E40B53] hover:text-white"
              }`}
            >
              <FaChevronLeft />
            </button>

            {/* DOTS */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`
                    transition-all h-2 rounded-full 
                    ${i === currentIndex ? "bg-[#E40B53] w-6" : "bg-gray-400 w-2"}
                  `}
                />
              ))}
            </div>

            <button
              onClick={() => setCurrentIndex((prev) => (prev + 1) % testimonials.length)}
              className={`p-2 md:p-3 rounded-full transition-all ${
                darkMode
                  ? "bg-gray-800 text-white hover:bg-[#E40B53]"
                  : "bg-gray-200 text-gray-800 hover:bg-[#E40B53] hover:text-white"
              }`}
            >
              <FaChevronRight />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Achievements;
