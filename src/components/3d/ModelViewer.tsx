import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei';
import { Mesh } from 'three';

function PlaceholderModel() {
  const meshRef = useRef<Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.3;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  return (
    <group>
      {/* Head */}
      <mesh ref={meshRef} position={[0, 1.5, 0]}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshStandardMaterial color="#6366f1" emissive="#3730a3" emissiveIntensity={0.2} />
      </mesh>
      
      {/* Body */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[0.8, 1.5, 0.4]} />
        <meshStandardMaterial color="#8b5cf6" emissive="#5b21b6" emissiveIntensity={0.1} />
      </mesh>
      
      {/* Arms */}
      <mesh position={[-0.6, 0.8, 0]}>
        <boxGeometry args={[0.3, 1.2, 0.3]} />
        <meshStandardMaterial color="#06d6a0" emissive="#047857" emissiveIntensity={0.2} />
      </mesh>
      <mesh position={[0.6, 0.8, 0]}>
        <boxGeometry args={[0.3, 1.2, 0.3]} />
        <meshStandardMaterial color="#06d6a0" emissive="#047857" emissiveIntensity={0.2} />
      </mesh>
      
      {/* Legs */}
      <mesh position={[-0.25, -0.8, 0]}>
        <boxGeometry args={[0.3, 1.2, 0.3]} />
        <meshStandardMaterial color="#f59e0b" emissive="#d97706" emissiveIntensity={0.1} />
      </mesh>
      <mesh position={[0.25, -0.8, 0]}>
        <boxGeometry args={[0.3, 1.2, 0.3]} />
        <meshStandardMaterial color="#f59e0b" emissive="#d97706" emissiveIntensity={0.1} />
      </mesh>
    </group>
  );
}

function ModelViewerContent() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[3, 2, 5]} />
      <OrbitControls 
        enableZoom={true}
        enablePan={true}
        enableRotate={true}
        maxDistance={10}
        minDistance={2}
      />
      
      <ambientLight intensity={0.3} />
      <directionalLight
        position={[5, 5, 5]}
        intensity={1}
        color="#6366f1"
        castShadow
      />
      <pointLight position={[-5, 5, 5]} intensity={0.5} color="#06d6a0" />
      
      <Environment preset="night" />
      
      <Suspense fallback={null}>
        <PlaceholderModel />
      </Suspense>
      
      <gridHelper args={[10, 10, "#6366f1", "#374151"]} position={[0, -2, 0]} />
    </>
  );
}

interface ModelViewerProps {
  className?: string;
  showSkeleton?: boolean;
}

export function ModelViewer({ className = "", showSkeleton = false }: ModelViewerProps) {
  return (
    <div className={`relative bg-gradient-dark rounded-xl border border-white/10 overflow-hidden ${className}`}>
      <div className="absolute top-4 left-4 z-10">
        <div className="glass-panel px-3 py-2 rounded-lg">
          <span className="text-xs font-orbitron text-primary">3D MODEL</span>
        </div>
      </div>
      
      <div className="absolute top-4 right-4 z-10 flex gap-2">
        {showSkeleton && (
          <div className="glass-panel px-3 py-2 rounded-lg">
            <span className="text-xs text-secondary">SKELETON ON</span>
          </div>
        )}
        <div className="glass-panel px-3 py-2 rounded-lg">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-secondary rounded-full animate-glow-pulse" />
            <span className="text-xs text-secondary">LIVE</span>
          </div>
        </div>
      </div>
      
      <Canvas className="w-full h-full">
        <ModelViewerContent />
      </Canvas>
    </div>
  );
}