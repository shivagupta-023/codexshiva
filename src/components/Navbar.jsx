import React, { useState, useEffect } from "react";
import ThemeToggle from "./ThemeToggle";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { FaCode } from "react-icons/fa";

const Navbar = ({ darkMode, setDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  // Scroll progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Achievements", href: "#achievements" },
    { name: "Contact", href: "#contact" }
  ];

  // Active section detection
  useEffect(() => {
    const handleScroll = () => {
      let currentSection = "hero";
      
      navLinks.forEach((link) => {
        const id = link.href.substring(1);
        const section = document.getElementById(id);

        if (section) {
          const rect = section.getBoundingClientRect();
          const viewportCenter = window.innerHeight / 2;
          
          // Agar section viewport ke center (50%) se upar hai aur uske andar hai
          if (rect.top <= viewportCenter && rect.bottom >= viewportCenter) {
            currentSection = id;
          }
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuVariants = {
    hidden: { opacity: 0, y: -20 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        staggerChildren: 0.08,
        delayChildren: 0.1
      } 
    },
    exit: { opacity: 0, y: -20 }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 300, damping: 30 } }
  };

  return (
    <>
      {/* FIXED, STABLE NAVBAR */}
      <nav
        className={`
          fixed top-0 left-0 w-full z-[999] backdrop-blur-lg 
          transition-all duration-300
          ${darkMode ? "bg-black/70 text-white" : "bg-white/70 text-gray-900"}
          shadow-[0_1px_0_rgba(255,255,255,0.08)]
        `}
        style={{
          height: "72px",
          WebkitTransform: "translateZ(0)", 
          willChange: "transform",
        }}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between h-full">
          
          {/* LOGO - ALWAYS FULL NAME */}
          <a
            href="#"
            className="flex items-center gap-1 sm:gap-2 font-bold text-lg sm:text-xl md:text-2xl tracking-tighter group flex-shrink-0 whitespace-nowrap"
          >
            <FaCode className="text-[#E40B53] group-hover:rotate-12 transition-transform duration-300 text-base sm:text-lg" />
            <span>
              CODEX<span className="text-[#E40B53]">SHIVA</span>
            </span>
          </a>

          {/* DESKTOP MENU */}
          <div className="hidden lg:flex gap-4 xl:gap-6 text-xs xl:text-sm font-medium font-mono items-center flex-1 justify-center">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setActiveSection(link.href.substring(1))}
                  className={`relative transition-colors duration-300 whitespace-nowrap ${
                    isActive ? "text-[#E40B53]" : "hover:text-[#E40B53]"
                  }`}
                >
                  {link.name}

                  {isActive && (
                    <motion.span
                      layoutId="activeDot"
                      className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#E40B53] rounded-full"
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* THEME + MOBILE BUTTON */}
          <div className="flex items-center gap-2 sm:gap-3 ml-auto">
            <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />

            <button
              className="lg:hidden text-xl sm:text-2xl focus:outline-none p-2 rounded-lg hover:bg-[#E40B53]/10 transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* SCROLL PROGRESS BAR */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#E40B53] origin-left pointer-events-none"
          style={{ scaleX }}
        />
      </nav>

      {/* MOBILE MENU - MODERN DESIGN */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* BACKDROP */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 lg:hidden top-[72px] z-[997] bg-black/20 backdrop-blur-sm"
            />

            {/* MENU CARD */}
            <motion.div
              variants={menuVariants}
              initial="hidden"
              animate="show"
              exit="exit"
              className={`
                fixed lg:hidden top-[72px] left-0 right-0 mx-3 mt-2 z-[998] rounded-2xl border shadow-2xl backdrop-blur-md
                ${darkMode 
                  ? "bg-black/40 border-white/10" 
                  : "bg-white/40 border-gray-200/50"
                }
              `}
            >
              <div className="flex flex-col p-4 gap-2 font-mono">
                {navLinks.map((link, idx) => {
                  const isActive = activeSection === link.href.substring(1);

                  return (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      variants={itemVariants}
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveSection(link.href.substring(1));
                        setIsOpen(false);

                        setTimeout(() => {
                          const section = document.getElementById(link.href.substring(1));
                          section?.scrollIntoView({ behavior: "smooth" });
                        }, 100);
                      }}
                      className={`
                        relative px-4 py-3 rounded-lg text-sm sm:text-base font-medium transition-all duration-200
                        ${
                          isActive 
                            ? "bg-[#E40B53] text-white" 
                            : `${darkMode ? "text-gray-300 hover:bg-white/40" : "text-gray-700 grouph-hover:bg-gray-700"} hover:text-[#6e0b2c]`
                        }
                      `}
                    >
                      <span className="flex items-center justify-between">
                        <span>{link.name}</span>
                        {isActive && (
                          <motion.span 
                            layoutId="mobileActiveDot"
                            className="w-2 h-2 rounded-full bg-white"
                          />
                        )}
                      </span>
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
