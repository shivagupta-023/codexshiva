import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaGraduationCap, FaCode, FaGamepad, FaLaptopCode, FaGithub, FaDownload } from 'react-icons/fa';

const experienceData = [
  {
    id: 1,
    role: "Web Developer Intern",
    company: "Webkik Services",
    duration: "Oct 2025 - Present",
    desc: "Optimized website performance by 20% and developed responsive UI components using React.js and Tailwind CSS.",
    icon: <FaBriefcase />,
  },
  {
    id: 2,
    role: "Freelance Full Stack Developer",
    company: "Self Employed",
    duration: "2024 - Present",
    desc: "Built custom MERN stack applications for diverse clients, managing end-to-end development and deployment.",
    icon: <FaCode />,
  },
  {
    id: 3,
    role: "BCA Student",
    company: "IGNOU (Indira Gandhi National Open University)",
    duration: "2023 - 2026",
    desc: "Pursuing Bachelor of Computer Applications with a strong focus on full-stack development, databases, and modern web technologies.",
    icon: <FaGraduationCap />,
  }
];

const hobbies = [
  { name: "Gaming (Valorant)", icon: <FaGamepad /> },
  { name: "Tech Blogging", icon: <FaLaptopCode /> },
  { name: "Open Source", icon: <FaGithub /> }
];

const stats = [
  { label: "Years Exp", value: "01+" },
  { label: "Projects", value: "08+" },
  { label: "Happy Clients", value: "05+" }
];

const About = ({ darkMode }) => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [activeIndex, setActiveIndex] = useState(-1);

  // MOBILE SCROLL ACTIVE HIGHLIGHT
  useEffect(() => {
    const handleScroll = () => {
      if (window.innerWidth > 768) return;

      const steps = document.querySelectorAll(".exp-step");
      let closest = 0;
      let minDist = Infinity;

      steps.forEach((step, index) => {
        const rect = step.getBoundingClientRect();
        const dist = Math.abs(rect.top - window.innerHeight * 0.4);
        if (dist < minDist) {
          minDist = dist;
          closest = index;
        }
      });

      setActiveIndex(closest);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseMove = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;

    const rotateX = (y - box.height / 2) / 10;
    const rotateY = (box.width / 2 - x) / 10;

    setRotation({ x: rotateX, y: rotateY });
  };

  return (
    <section id="about" className={`py-20 px-6 ${darkMode ? "bg-black text-gray-300" : "bg-[#f7f7f8] text-gray-800"}`}>
      <div className="max-w-6xl mx-auto space-y-24">

        {/* =================== ABOUT SECTION =================== */}
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT TEXT */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3">
              <span className="text-[#E40B53] font-mono font-bold text-xl">01.</span>
              <h2 className={`text-4xl md:text-5xl font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>
                About Me
              </h2>
            </div>

            <div className="space-y-4 text-lg leading-relaxed">
              <p>
                Hello! I'm <span className="text-[#E40B53] font-semibold">Shiva</span>, a full-stack developer with a passion
                for building modern, intuitive and high-performance web applications. I started coding in 2023
                and quickly fell in love with creating things that people use every day.
              </p>

              <p>
                Today, I work as a Web Developer at <span className="text-[#E40B53]">Webkik Services</span>, while taking on
                <span className="text-[#E40B53]"> freelance full-stack projects</span> that challenge me both creatively and technically.
                I enjoy learning new tools, improving my craft, and{" "}
                <span className={darkMode ? "text-white" : "text-gray-800"}>
                  building meaningful experiences on the web.
                </span>
              </p>
            </div>

            {/* STATS */}
            <div className={`grid grid-cols-3 gap-4 p-4 rounded-xl border ${darkMode ? "bg-white/5 border-white/10" : "bg-white border-gray-300 shadow-md"}`}>
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <h4 className="text-2xl font-bold text-[#E40B53]">{stat.value}</h4>
                  <p className="text-xs font-mono uppercase tracking-wide opacity-70">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* BUTTON + HOBBIES (UPDATED: Resume Coming Soon) */}
            <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center pt-2">
              <div className="relative group">
                <button 
                  disabled
                  className={`flex items-center gap-2 px-8 py-3 rounded font-medium opacity-70 cursor-not-allowed transition-all duration-300 
                    ${darkMode ? "bg-gray-800 text-gray-400 border border-gray-700" : "bg-gray-200 text-gray-500 border border-gray-300"}`}
                >
                  <FaDownload /> Resume (Soon)
                </button>
                <div className="absolute -top-10 left-0 bg-[#E40B53] text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                  Updating my resume!
                </div>
              </div>

              <div className="flex gap-3">
                {hobbies.map((hobby, index) => (
                  <div key={index} className={`p-2 rounded-full border ${darkMode ? "bg-[#111] border-gray-800" : "bg-white border-gray-300"}`} title={hobby.name}>
                    {hobby.icon}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center md:justify-end">
            <div
              className="relative w-72 h-80 sm:w-80 sm:h-96 group"
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setRotation({ x: 0, y: 0 })}
            >
              <motion.div
                className="w-full h-full relative rounded-lg shadow-2xl"
                style={{
                  transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
                  transformStyle: "preserve-3d",
                }}
              >
                <div className="absolute inset-0 border-2 border-[#E40B53] rounded-lg translate-x-4 translate-y-4 -z-10" />

                <div className="absolute inset-0 overflow-hidden rounded-lg bg-gray-800 border border-gray-700/50">
                  <img src="shiva.jpg" className="w-full h-full object-cover" alt="Profile" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* =================== EXPERIENCE SECTION =================== */}
        <div className="max-w-4xl mx-auto">
          <h3 className={`text-2xl font-bold mb-10 text-center ${darkMode ? "text-white" : "text-gray-900"}`}>
            <span className="text-[#E40B53]">02.</span> Where I've Worked
          </h3>

          <div className="relative">
            {/* Vertical Line */}
            <div className={`absolute left-[19px] top-4 bottom-0 w-[2px] ${darkMode ? "bg-gray-800" : "bg-gray-400"}`} />

            <div className="space-y-12">
              {experienceData.map((item, index) => {
                const active = index === activeIndex;

                return (
                  <motion.div
                    key={item.id}
                    className="relative pl-16 exp-step group"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  >
                    {/* Dot */}
                    <div
                      className={`absolute left-0 top-1 w-10 h-10 rounded-full flex items-center justify-center border-4 transition-all duration-200 transform z-10
                        ${darkMode ? "bg-[#111]" : "bg-white shadow-sm"}
                        ${active ? "border-[#E40B53] scale-110" : darkMode ? "border-gray-900" : "border-gray-300"}
                        group-hover:border-[#E40B53] group-hover:scale-110
                      `}
                    >
                      <div className="text-[#E40B53] text-sm">{item.icon}</div>
                    </div>

                    {/* Card */}
                    <div
                      className={`p-6 rounded-xl border transition-all duration-300 
                        ${active ? "border-[#E40B53]/60 shadow-xl" : darkMode ? "bg-[#111]/50 border-gray-800" : "bg-white border-gray-300 shadow-sm"}
                      `}
                    >
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2">
                        <h3 className={`text-xl font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>
                          {item.role}
                        </h3>
                        <span className="text-sm font-mono text-[#E40B53]">{item.duration}</span>
                      </div>

                      <h4 className={`text-md font-medium mb-4 ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                        {item.company}
                      </h4>

                      <p className={`text-sm leading-relaxed ${darkMode ? "text-gray-400" : "text-gray-700"}`}>
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;