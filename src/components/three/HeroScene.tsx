'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial, Environment, Sparkles } from '@react-three/drei';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

function FloatingShape({ position, rotation, scale, shape, color }: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  shape: 'icosahedron' | 'octahedron' | 'torus' | 'dodecahedron';
  color: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.002;
      meshRef.current.rotation.y += 0.003;
    }
  });

  const geometry = useMemo(() => {
    switch (shape) {
      case 'icosahedron':
        return new THREE.IcosahedronGeometry(1, 0);
      case 'octahedron':
        return new THREE.OctahedronGeometry(1, 0);
      case 'torus':
        return new THREE.TorusGeometry(0.6, 0.2, 16, 32);
      case 'dodecahedron':
        return new THREE.DodecahedronGeometry(1, 0);
      default:
        return new THREE.IcosahedronGeometry(1, 0);
    }
  }, [shape]);

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={position} rotation={rotation} scale={scale} geometry={geometry}>
        <MeshTransmissionMaterial
          backside
          samples={4}
          thickness={0.5}
          chromaticAberration={0.2}
          anisotropy={0.3}
          distortion={0.2}
          distortionScale={0.2}
          temporalDistortion={0.1}
          iridescence={1}
          iridescenceIOR={1}
          iridescenceThicknessRange={[0, 1400]}
          color={color}
          transmission={0.95}
          roughness={0.1}
        />
      </mesh>
    </Float>
  );
}

function NeonTorus({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x += 0.01;
      ref.current.rotation.y += 0.015;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <mesh ref={ref} position={position}>
        <torusGeometry args={[0.8, 0.15, 16, 64]} />
        <meshStandardMaterial
          color='#00f0ff'
          emissive='#00f0ff'
          emissiveIntensity={2}
          toneMapped={false}
        />
      </mesh>
    </Float>
  );
}

function Scene() {
  const { viewport } = useThree();

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color='#00f0ff' />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color='#a855f7' />
      <spotLight position={[0, 10, 0]} intensity={0.5} color='#ff00aa' />

      <FloatingShape
        position={[-2, 1, -3]}
        rotation={[0.5, 0.5, 0]}
        scale={0.8}
        shape='icosahedron'
        color='#00f0ff'
      />
      <FloatingShape
        position={[2.5, -1, -4]}
        rotation={[0.3, 0.7, 0.2]}
        scale={0.6}
        shape='octahedron'
        color='#a855f7'
      />
      <FloatingShape
        position={[0, 2, -5]}
        rotation={[0.2, 0.4, 0.6]}
        scale={0.5}
        shape='dodecahedron'
        color='#ff00aa'
      />

      <NeonTorus position={[-1.5, -1.5, -2]} />
      <NeonTorus position={[2, 1.5, -3]} />

      <Sparkles
        count={100}
        scale={10}
        size={2}
        speed={0.3}
        color='#00f0ff'
        opacity={0.5}
      />

      <Environment preset='night' />
    </>
  );
}

export function HeroScene() {
  return (
    <div className='fixed inset-0 z-0'>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
