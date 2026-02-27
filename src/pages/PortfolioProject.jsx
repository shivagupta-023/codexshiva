import React, { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
// Aapke baki imports (PortfolioSphere, ProjectPopup etc.) yahan honge...

const ProjectsSection = ({ projects, activeProject, setActiveProject, darkMode }) => {
  const [isMobile, setIsMobile] = useState(false);

  // 1. Mobile Detection Logic
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize(); // Initial check
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 2. Camera Distance Logic (Mobile pe door, Desktop pe paas)
  // Agar sphere mobile pe bohot chota lag raha hai, toh '14' ko kam karke '10' ya '12' try karna.
  const cameraZ = isMobile ? 14 : 10; 

  return (
    <section 
      id="projects" 
      // FIX: Height 'h-screen' hata kar mobile pe 'h-[600px]' aur desktop pe 'md:h-screen' kiya
      className="relative h-[600px] md:h-screen w-full overflow-hidden"
    >
        
        {/* Title Overlay */}
        <div className="absolute top-6 left-6 md:top-10 md:left-20 z-10 pointer-events-none">
          <h2 className={`text-2xl md:text-3xl font-bold flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            <span className="text-[#E40B53]">01.</span> Interactive Projects
          </h2>
          <p className={`text-xs md:text-sm mt-2 max-w-[200px] md:max-w-none ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
             {isMobile ? 'Swipe horizontally to rotate' : 'Drag the sphere to explore my work'}
          </p>
        </div>

        <div className={`h-full w-full transition-all duration-500 ${activeProject ? 'blur-lg scale-95 opacity-40 pointer-events-none' : ''}`}>
          
          <Canvas 
            // FIX: Dynamic Camera Position based on Screen Size
            camera={{ position: [0, 0, cameraZ], fov: isMobile ? 50 : 60 }}
            // FIX: 'touch-action: pan-y' se mobile scroll enable ho jayega
            style={{ touchAction: 'pan-y' }}
            // Glitch fix ke liye pixel ratio optimize kiya
            dpr={[1, 2]} 
          >
            <color attach="background" args={[darkMode ? '#050505' : '#f0f0f0']} />
            
            {darkMode && <Stars radius={100} depth={50} count={isMobile ? 2000 : 5000} factor={4} saturation={0} fade speed={1} />}
            
            <ambientLight intensity={darkMode ? 0.5 : 0.8} />
            
            {/* Sphere Component */}
            <PortfolioSphere projects={projects} onSelect={setActiveProject} darkMode={darkMode} />
            
            {/* Orbit Controls */}
            <OrbitControls 
               enableZoom={false} 
               enablePan={false} 
               autoRotate 
               autoRotateSpeed={0.5}
               // Mobile pe rotate thoda smooth aur controlled rakho
               rotateSpeed={isMobile ? 0.5 : 1}
            />
          </Canvas>
        </div>

        {activeProject && (
          <ProjectPopup project={activeProject} onClose={() => setActiveProject(null)} darkMode={darkMode} />
        )}
      </section>
  );
};

export default ProjectsSection;