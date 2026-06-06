"use client";

import { Suspense, useRef, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars, Float, Environment } from "@react-three/drei";
import { EffectComposer, Bloom, ChromaticAberration } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";
import DroneModel from "./DroneModel";

function ParticleField() {
  const ref = useRef<THREE.Points>(null);
  const count = 280;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 16;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;

    const t = Math.random();
    // Mix between blue and cyan
    colors[i * 3] = 0.1 + t * 0.1;
    colors[i * 3 + 1] = 0.3 + t * 0.4;
    colors[i * 3 + 2] = 0.85 + t * 0.15;
  }

  useFrame((_, delta) => {
    if (ref.current) {
      // Very slow rotation — barely noticeable
      ref.current.rotation.y += delta * 0.008;
      ref.current.rotation.x += delta * 0.002;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.022} vertexColors transparent opacity={0.65} sizeAttenuation />
    </points>
  );
}

function GridPlane() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
      <planeGeometry args={[30, 30, 40, 40]} />
      <meshBasicMaterial color="#2563eb" wireframe transparent opacity={0.04} />
    </mesh>
  );
}

function CameraRig({ mouseX, mouseY }: { mouseX: number; mouseY: number }) {
  const { camera } = useThree();
  useFrame(() => {
    // Very subtle mouse parallax — small range, slow lerp
    camera.position.x += (mouseX * 0.12 - camera.position.x) * 0.015;
    camera.position.y += (mouseY * 0.07 + 0.4 - camera.position.y) * 0.015;
    camera.lookAt(0.8, 0, 0);
  });
  return null;
}

export default function HeroScene({ scrollProgress = 0 }: { scrollProgress?: number }) {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: -(e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0.4, 4.5], fov: 52 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.15} />
      <directionalLight position={[5, 5, 5]} intensity={0.4} color="#ffffff" />
      <pointLight position={[-4, 3, 2]} color="#2563eb" intensity={2.5} />
      <pointLight position={[4, -1, 3]} color="#06b6d4" intensity={1.5} />

      <Suspense fallback={null}>
        {/* Drone pushed to the right side of the canvas */}
        <group position={[1.6, 0, 0]}>
          <Float speed={1.5} rotationIntensity={0.08} floatIntensity={0.3}>
            <DroneModel scrollProgress={scrollProgress} />
          </Float>
        </group>

        <Stars radius={100} depth={50} count={2500} factor={3} fade speed={0.3} />
        <ParticleField />
        <GridPlane />
        <Environment preset="night" />
      </Suspense>

      <CameraRig mouseX={mouse.x} mouseY={mouse.y} />

      <EffectComposer>
        <Bloom
          intensity={1.4}
          luminanceThreshold={0.08}
          luminanceSmoothing={0.85}
          blendFunction={BlendFunction.ADD}
        />
        <ChromaticAberration
          blendFunction={BlendFunction.NORMAL}
          offset={new THREE.Vector2(0.0004, 0.0004)}
        />
      </EffectComposer>
    </Canvas>
  );
}
