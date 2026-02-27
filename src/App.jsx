import React, { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { ReactLenis } from 'lenis/react'; // ADD THIS

import { projects } from './data/projects';
import PortfolioSphere from './components/PortfolioSphere';
import ProjectPopup from './components/ProjectPopup';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Achievements from './components/Achievements';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [activeProject, setActiveProject] = useState(null);
  
  const [cameraZ, setCameraZ] = useState(10);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      setCameraZ(mobile ? 14 : 10); 
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    // 👇 2. Wrap everything with ReactLenis
    // 'root' prop zaroori hai taaki ye poore HTML/Body ko control kare
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothTouch: true }}>
      
      <div className={`transition-colors duration-500 ${darkMode ? 'bg-black' : 'bg-white'}`}>
        
        {/* Navbar */}
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

        {/* Hero Section */}
        <Hero darkMode={darkMode} />

        {/* About / Experience Section */}
        <Experience darkMode={darkMode} />

        {/* Skills Section */}
        <Skills darkMode={darkMode} />

        {/* Projects Section (3D Sphere) */}
        <section id="projects" className=" cursor-pointer relative h-[600px] md:h-screen w-full overflow-hidden">
          
          <div className="absolute top-6 left-6 md:top-10 pb-8 md:pb-0 md:left-20 z-10 pointer-events-none">
            <h2 className={`text-2xl md:text-3xl font-bold flex items-center gap-2 pt-14 md:pt-0 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              <span className="text-[#E40B53]">04.</span> Interactive Projects
            </h2>
            <p className={`text-xs md:text-sm mt-2 max-w-[200px] md:max-w-none ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {isMobile ? 'Swipe horizontally to rotate sphere' : 'Drag the sphere to explore my work'}
            </p>
          </div>

          <div className={`h-full w-full transition-all mt-10 md:mt-0 duration-500 ${activeProject ? 'blur-lg scale-95 opacity-40 pointer-events-none' : ''}`}>
            
            <Canvas 
              camera={{ position: [0, 0, cameraZ], fov: isMobile ? 50 : 60 }}
              style={{ touchAction: 'pan-y' }} 
              dpr={[1, 2]} 
            >
              <color attach="background" args={[darkMode ? '#050505' : '#f0f0f0']} />
              
              {darkMode && <Stars radius={100} depth={50} count={isMobile ? 2000 : 5000} factor={4} saturation={0} fade speed={1} />}
              
              <ambientLight intensity={darkMode ? 0.5 : 0.8} />
              
              <PortfolioSphere 
                projects={projects} 
                onSelect={setActiveProject} 
                darkMode={darkMode} 
              />
              
              <OrbitControls 
                enableZoom={false} 
                enablePan={false} 
                autoRotate 
                autoRotateSpeed={0.5}
                rotateSpeed={isMobile ? 0.5 : 1}
              />
            </Canvas>
          </div>

          {activeProject && (
            <ProjectPopup project={activeProject} onClose={() => setActiveProject(null)} darkMode={darkMode} />
          )}
        </section>

        <Achievements darkMode={darkMode} />

        {/* Contact Section */}
        <Contact darkMode={darkMode} />
      </div>
    </ReactLenis>
  );
}

export default App;