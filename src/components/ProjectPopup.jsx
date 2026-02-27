import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const ProjectPopup = ({ project, onClose, darkMode }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center px-4">

        {/* 🌑 Background Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/70 backdrop-blur-sm cursor-pointer"
        />

        {/* 🌟 POPUP CARD */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 20 }}
          transition={{ type: "spring", stiffness: 120, damping: 12 }}
          className={`
            relative z-50 w-full max-w-lg p-8 rounded-2xl border shadow-2xl
            ${darkMode
              ? "bg-[#0f0f0f] border-[#E40B53]/40 text-white shadow-[0_0_40px_rgba(228,11,83,0.25)]"
              : "bg-white border-gray-200 text-gray-900 shadow-xl"}
          `}
        >

          {/* ❌ Close */}
          <button
            onClick={onClose}
            className={`absolute top-4 right-4 text-xl transition-transform
              hover:rotate-90 active:scale-90
              ${darkMode ? "text-gray-400 hover:text-white" : "text-gray-600 hover:text-black"}
            `}
          >
            ✕
          </button>

          {/* 🏷 Title */}
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            {project.name}
          </h2>

          {/* 🧩 Tech */}
          <span className="inline-block px-3 py-1 rounded-md text-sm font-mono mb-5 border border-[#E40B53] text-[#E40B53]">
            {project.tech}
          </span>

          {/* 📄 Description */}
          <p
            className={`mb-3 text-sm leading-snug ${
              darkMode ? "text-gray-300" : "text-gray-600"
            }`}
          >
            {project.desc}
            <span className="block mt-2">
              Clean and scalable architecture focused on performance,
              security, and smooth user experience.
            </span>
          </p>

          {/* 🔐 Demo Credentials */}
          {project.demo && (
            <div className="mt-3 mb-6 rounded-lg border border-dashed p-4 text-sm">
              <p className="font-semibold mb-1">Demo Login</p>
              <p>Email: {project.demo.email}</p>
              <p>Password: {project.demo.password}</p>
            </div>
          )}

          {/* 🔘 ACTION BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-4">

            {/* 🌐 Live Demo */}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="flex-1 text-center py-3 rounded-lg font-semibold transition-all
                  bg-gradient-to-r from-[#E40B53] to-[#c00946] text-white
                  hover:opacity-90 hover:-translate-y-1 shadow-lg"
              >
                Live Demo 🚀
              </a>
            )}

            {/* 🐙 GitHub */}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className={`flex-1 text-center py-3 rounded-lg font-semibold border transition-all
                  ${
                    darkMode
                      ? "border-white/20 text-white hover:bg-white/10"
                      : "border-gray-300 text-gray-800 hover:bg-gray-100"
                  }`}
              >
                GitHub Code
              </a>
            )}
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ProjectPopup;
