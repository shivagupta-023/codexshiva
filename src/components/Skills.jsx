import React from "react";
import { motion } from "framer-motion";

// Icons
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaGitAlt,
  FaDatabase,
  FaLayerGroup,
  FaTools,
  FaCode,
  FaRobot,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiThreedotjs,
  SiJavascript,
  SiTypescript,
  // SiDocker,
  SiPostman,
  SiFigma,
} from "react-icons/si";

// Skill Categories Data
const skillCategories = [
  {
    title: "Frontend Development",
    desc: "Building responsive & interactive UIs",
    icon: <FaCode />,
    bgIcon: <FaReact />,
    skills: [
      { name: "React.js", icon: <FaReact /> },
      { name: "Next.js", icon: <SiNextdotjs /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      { name: "Three.js", icon: <SiThreedotjs /> },
      { name: "JavaScript", icon: <SiJavascript /> },
      { name: "TypeScript", icon: <SiTypescript /> },
    ],
  },

  {
    title: "Backend & Database",
    desc: "Server-side logic & scalable databases",
    icon: <FaDatabase />,
    bgIcon: <FaDatabase />,
    skills: [
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "Express.js", icon: <SiExpress /> },
      { name: "MongoDB", icon: <SiMongodb /> },
      
      { name: "Appwrite", icon: <FaLayerGroup /> },
    ],
  },

  {
    title: "Tools & DevOps",
    desc: "Version control, cloud & deployment",
    icon: <FaTools />,
    bgIcon: <FaGitAlt />,
    skills: [
      { name: "Git", icon: <FaGitAlt /> },
      // { name: "Docker", icon: <SiDocker /> },
      { name: "Postman", icon: <SiPostman /> },
      { name: "Figma", icon: <SiFigma /> },
      { name: "Python", icon: <FaPython /> },
      { name: "AI Tools", icon: <FaRobot /> },
    ],
  },
];

const Skills = ({ darkMode }) => {
  return (
    <section
      id="skills"
      className={`py-20 px-4 relative overflow-hidden ${
        darkMode ? "bg-black text-gray-300" : "bg-gray-50 text-gray-700"
      }`}
    >
      {/* Background Texture */}
      <div
        className={`absolute inset-0 opacity-[0.03] ${
          darkMode
            ? 'bg-[url("https://www.transparenttextures.com/patterns/cubes.png")]'
            : 'bg-[url("https://www.transparenttextures.com/patterns/cubes.png")] invert'
        }`}
      ></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center md:text-left"
        >
          <div className="flex items-center gap-3 justify-center md:justify-start">
            <span className="text-[#E40B53] font-mono font-bold text-xl">
              03.
            </span>
            <h2
              className={`text-3xl md:text-4xl font-bold ${
                darkMode ? "text-white" : "text-gray-900"
              }`}
            >
              Technical Skills
            </h2>
          </div>

          <p className="mt-3 max-w-2xl text-base md:text-lg opacity-80 mx-auto md:mx-0">
            The technologies and tools I use to build fast, clean and scalable applications.
          </p>
        </motion.div>

        {/* Skill Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`
                relative p-6 sm:p-8 rounded-2xl border group overflow-hidden transition-all duration-300
                hover:-translate-y-2
                ${
                  darkMode
                    ? "bg-[#111] border-gray-800 hover:border-[#E40B53]/50"
                    : "bg-white border-gray-300 shadow-sm hover:shadow-lg hover:border-[#E40B53]"
                }
              `}
            >
              {/* Faded Background Icon */}
              <div
                className={`absolute -right-4 -bottom-4 text-7xl sm:text-8xl opacity-[0.04] rotate-12 transition-transform duration-500 ${
                  darkMode ? "text-white" : "text-black"
                } group-hover:scale-110`}
              >
                {category.bgIcon}
              </div>

              {/* Category Header */}
              <div className="relative z-10 mb-6">
                <div
                  className={`
                    w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-xl mb-4 text-xl sm:text-2xl
                    ${
                      darkMode
                        ? "bg-gray-900 text-white group-hover:bg-[#E40B53]"
                        : "bg-gray-100 text-gray-700 group-hover:bg-[#E40B53] group-hover:text-white"
                    }
                  `}
                >
                  {category.icon}
                </div>

                <h3
                  className={`text-xl sm:text-2xl font-bold ${
                    darkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  {category.title}
                </h3>

                <p className="text-xs sm:text-sm opacity-60 mt-1 font-mono">
                  {category.desc}
                </p>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2 sm:gap-3 relative z-10">
                {category.skills.map((skill, idx) => (
                  <div
                    key={idx}
                    className={`
                      group/skill flex items-center gap-2 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg border text-xs sm:text-sm
                      transition-all duration-300 cursor-default
                      ${
                        darkMode
                          ? "bg-[#1a1a1a] border-gray-800 text-gray-400 hover:bg-[#E40B53]/20 hover:text-white"
                          : "bg-gray-100 border-gray-300 text-gray-700 hover:bg-[#E40B53] hover:text-white"
                      }
                    `}
                  >
                    <span className="text-base sm:text-lg">
                      {skill.icon}
                    </span>
                    {skill.name}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
