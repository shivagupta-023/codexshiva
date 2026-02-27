import React, { useMemo, useRef, useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Html, Line, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// =============================
// 1. Dynamic Sphere Positioning
// =============================
const getSpherePositions = (count, radius) => {
  const points = [];
  const phi = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = phi * i;

    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;

    points.push(new THREE.Vector3(x * radius, y * radius, z * radius));
  }

  return points;
};

// =============================
// 2. Core Ball
// =============================
const Core = ({ darkMode, isMobile }) => {
  return (
    <mesh>
      <sphereGeometry args={[isMobile ? 0.9 : 1.4, 32, 32]} />
      <meshBasicMaterial
        color={darkMode ? "#E40B53" : "#4F46E5"}
        wireframe
        transparent
        opacity={0.18}
      />
    </mesh>
  );
};

// =============================
// 3. Responsive Project Cards
// =============================
const ProjectCard = ({ position, project, onClick, darkMode, setHovered, isMobile }) => {
  return (
    <group position={position}>
      <Html
        center
        distanceFactor={isMobile ? 10 : 13}   // Mobile → card closer
        zIndexRange={[10, 0]}
        style={{ pointerEvents: "none" }}
      >
        <div
          style={{ pointerEvents: "auto" }}
          onClick={(e) => {
            e.stopPropagation();
            onClick(project);
          }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <div
            className={`
              rounded-xl text-center border backdrop-blur-xl transition-all duration-500
              ${isMobile ? "p-2 w-24" : "p-4 w-40"}
              ${darkMode
                ? "bg-black/60 border-white/10"
                : "bg-white/70 border-gray-200"}
              hover:scale-110 hover:-translate-y-1
            `}
          >
            {/* Light Ping Dot */}
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute h-full w-full rounded-full bg-[#E40B53] opacity-70"></span>
              <span className="relative rounded-full h-3 w-3 bg-[#E40B53]"></span>
            </span>

            <h3
              className={`font-bold mb-1 truncate ${isMobile ? "text-[10px]" : "text-sm"} ${
                darkMode ? "text-white" : "text-gray-900"
              }`}
            >
              {project.name}
            </h3>

            <div
              className={`
                font-mono px-2 py-1 rounded-full truncate
                ${isMobile ? "text-[8px]" : "text-xs"}
                ${darkMode ? "bg-white/10" : "bg-black/5"}
              `}
            >
              <p
              className={`truncate ${
                darkMode ? "text-white" : "text-gray-900"
              }`}
            >
              {project.tech}
            </p>
              
            </div>
          </div>
        </div>
      </Html>
    </group>
  );
};

// =============================
// 4. Auto-connection Lines
// =============================
const Connections = ({ positions, darkMode, isMobile }) => {
  const lines = useMemo(() => {
    const elements = [];

    positions.forEach((a, i) => {
      positions.forEach((b, j) => {
        const limit = isMobile ? 3 : 4.2; // Mobile = fewer lines

        if (i !== j && a.distanceTo(b) < limit) {
          elements.push(
            <Line
              key={`line-${i}-${j}`}
              points={[a, b]}
              color={darkMode ? "#E40B53" : "#6366f1"}
              transparent
              opacity={darkMode ? 0.12 : 0.18}
              lineWidth={1}
            />
          );
        }
      });
    });

    return elements;
  }, [positions, darkMode, isMobile]);

  return <group>{lines}</group>;
};

// =============================
// MAIN SPHERE COMPONENT
// =============================
const PortfolioSphere = ({ projects, onSelect, darkMode }) => {
  const groupRef = useRef();
  const { camera } = useThree();

  const [hovered, setHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect screen size
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Auto Camera Zoom (Super Important)
  useEffect(() => {
    camera.position.set(0, 0, isMobile ? 10 : 13);
  }, [isMobile, camera]);

  // Sphere size
  const radius = isMobile ? 2.4 : 5.2;

  // Generate positions
  const positions = useMemo(
    () => getSpherePositions(projects.length, radius),
    [projects, radius]
  );

  // Animation loop
  useFrame((state, delta) => {
    if (groupRef.current) {
      const speed = hovered ? 0 : 0.12; // Hover → stop rotation
      groupRef.current.rotation.y += delta * speed;

      // Gentle breathing
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.08;
    }
  });

  return (
    <group>
      {/* Sparkles */}
      <Sparkles
        count={isMobile ? 40 : 80}
        scale={isMobile ? 8 : 13}
        size={isMobile ? 2 : 4}
        speed={0.4}
        opacity={0.4}
        color={darkMode ? "#E40B53" : "#6366f1"}
      />

      <group ref={groupRef}>
        <Core darkMode={darkMode} isMobile={isMobile} />

        <Connections
          positions={positions}
          darkMode={darkMode}
          isMobile={isMobile}
        />

        {projects.map((project, i) => (
          <ProjectCard
            key={i}
            position={positions[i]}
            project={project}
            onClick={onSelect}
            darkMode={darkMode}
            setHovered={setHovered}
            isMobile={isMobile}
          />
        ))}
      </group>
    </group>
  );
};

export default PortfolioSphere;
