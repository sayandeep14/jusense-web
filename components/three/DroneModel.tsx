"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Propeller({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 18;
  });
  return (
    <group ref={ref} position={position}>
      <mesh rotation={[0, 0, 0]}>
        <boxGeometry args={[0.4, 0.01, 0.08]} />
        <meshStandardMaterial color="#06b6d4" transparent opacity={0.65} emissive="#06b6d4" emissiveIntensity={0.5} />
      </mesh>
      <mesh rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[0.4, 0.01, 0.08]} />
        <meshStandardMaterial color="#06b6d4" transparent opacity={0.65} emissive="#06b6d4" emissiveIntensity={0.5} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.04, 0.04, 0.06, 8]} />
        <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  );
}

function Arm({ angle }: { angle: number }) {
  const length = 0.55;
  const propPos: [number, number, number] = [
    Math.cos(angle) * length,
    0.06,
    Math.sin(angle) * length,
  ];
  return (
    <group>
      {/* Arm strut */}
      <mesh
        position={[Math.cos(angle) * (length / 2), 0, Math.sin(angle) * (length / 2)]}
        rotation={[0, -angle, Math.PI / 2]}
      >
        <cylinderGeometry args={[0.022, 0.015, length, 6]} />
        <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Motor housing */}
      <mesh position={propPos}>
        <cylinderGeometry args={[0.06, 0.05, 0.08, 8]} />
        <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.1} emissive="#2563eb" emissiveIntensity={0.3} />
      </mesh>
      <Propeller position={[propPos[0], propPos[1] + 0.04, propPos[2]]} />
      <pointLight position={propPos} color="#06b6d4" intensity={0.8} distance={0.8} />
    </group>
  );
}

export default function DroneModel({ scrollProgress = 0 }: { scrollProgress?: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const time = useRef(0);

  const armAngles = [Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4];

  useFrame((_, delta) => {
    time.current += delta;
    if (!groupRef.current) return;

    groupRef.current.position.y = Math.sin(time.current * 1.2) * 0.08 + scrollProgress * 2;
    groupRef.current.rotation.y = time.current * 0.25;
    groupRef.current.rotation.x = Math.sin(time.current * 0.8) * 0.04 - scrollProgress * 0.5;
    groupRef.current.rotation.z = Math.cos(time.current * 0.9) * 0.03;
  });

  return (
    <group ref={groupRef}>
      {/* Central body */}
      <mesh>
        <cylinderGeometry args={[0.22, 0.18, 0.1, 6]} />
        <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.15} emissive="#1e293b" emissiveIntensity={0.5} />
      </mesh>

      {/* Top glass dome */}
      <mesh position={[0, 0.06, 0]}>
        <sphereGeometry args={[0.16, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshPhysicalMaterial
          color="#06b6d4"
          transparent
          opacity={0.25}
          roughness={0}
          metalness={0}
          transmission={0.7}
        />
      </mesh>

      {/* Belly camera pod */}
      <mesh position={[0, -0.08, 0]}>
        <sphereGeometry args={[0.07, 12, 8]} />
        <meshStandardMaterial color="#080c14" metalness={1} roughness={0.05} />
      </mesh>

      {/* Camera lens glow */}
      <mesh position={[0, -0.13, 0]}>
        <cylinderGeometry args={[0.022, 0.022, 0.04, 12]} />
        <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={2} />
      </mesh>

      {/* LED ring on body equator */}
      <mesh>
        <torusGeometry args={[0.205, 0.007, 8, 48]} />
        <meshStandardMaterial color="#2563eb" emissive="#2563eb" emissiveIntensity={3} transparent opacity={0.9} />
      </mesh>

      {/* Four arms */}
      {armAngles.map((angle, i) => (
        <Arm key={i} angle={angle} />
      ))}

      {/* Landing skids */}
      {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, i) => (
        <mesh
          key={i}
          position={[Math.cos(angle) * 0.15, -0.13, Math.sin(angle) * 0.15]}
          rotation={[0, angle, 0.3]}
        >
          <cylinderGeometry args={[0.009, 0.009, 0.1, 4]} />
          <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}

      {/* Underside downwash glow */}
      <pointLight position={[0, -0.4, 0]} color="#2563eb" intensity={2} distance={1.8} />
    </group>
  );
}
