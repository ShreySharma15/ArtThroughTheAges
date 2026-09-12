"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface NatarajaModelProps {
  onHotspotClick?: (id: string) => void;
  activeHotspotId?: string | null;
}

export default function NatarajaModel({ activeHotspotId }: NatarajaModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  // Subtle natural bronze idle rotation when no hotspot is being inspected
  useFrame((_, delta) => {
    if (groupRef.current && !activeHotspotId) {
      groupRef.current.rotation.y += delta * 0.05;
    }
  });

  // Authentic Panchaloha Bronze PBR Material
  const bronzeMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#c99738"),
    roughness: 0.35,
    metalness: 0.85,
  });

  const darkBronzeMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#734f19"),
    roughness: 0.45,
    metalness: 0.75,
  });

  const flameMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#ff9e00"),
    emissive: new THREE.Color("#ff5400"),
    emissiveIntensity: 0.8,
    roughness: 0.2,
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]} scale={[1.2, 1.2, 1.2]}>
      {/* Padmapitha (Double Lotus Bronze Base) */}
      <mesh position={[0, -1.8, 0]} material={darkBronzeMaterial}>
        <cylinderGeometry args={[1.3, 1.5, 0.25, 32]} />
      </mesh>
      <mesh position={[0, -1.6, 0]} material={bronzeMaterial}>
        <cylinderGeometry args={[1.1, 1.3, 0.2, 32]} />
      </mesh>

      {/* Apasmara Purusha (Dwarf of Ignorance under right foot) */}
      <group position={[0, -1.4, 0]}>
        {/* Dwarf Body */}
        <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={darkBronzeMaterial}>
          <capsuleGeometry args={[0.18, 0.6, 8, 16]} />
        </mesh>
        {/* Dwarf Head */}
        <mesh position={[0.4, 0.05, 0]} material={bronzeMaterial}>
          <sphereGeometry args={[0.16, 16, 16]} />
        </mesh>
      </group>

      {/* Prabhamandala (Outer Circular Aureole / Ring of Fire) */}
      <mesh ref={ringRef} position={[0, 0.1, 0]} material={bronzeMaterial}>
        <torusGeometry args={[2.0, 0.07, 16, 64]} />
      </mesh>

      {/* 32 Flames along the Prabhamandala Ring */}
      {Array.from({ length: 32 }).map((_, i) => {
        const angle = (i / 32) * Math.PI * 2;
        const x = Math.cos(angle) * 2.0;
        const y = Math.sin(angle) * 2.0 + 0.1;
        return (
          <mesh
            key={i}
            position={[x, y, 0]}
            rotation={[0, 0, angle + Math.PI / 2]}
            material={flameMaterial}
          >
            <coneGeometry args={[0.07, 0.22, 6]} />
          </mesh>
        );
      })}

      {/* Shiva Dancing Form (Ananda Tandava) */}
      {/* 1. Planted Right Leg (Crushing Apasmara) */}
      <mesh position={[0.08, -0.75, 0]} rotation={[0, 0, -0.05]} material={bronzeMaterial}>
        <cylinderGeometry args={[0.12, 0.1, 1.2, 16]} />
      </mesh>

      {/* 2. Lifted Left Leg (Kunjita Pada - Crossed Gracefully in Air) */}
      <group position={[-0.1, -0.2, 0]}>
        <mesh position={[-0.4, -0.25, 0.3]} rotation={[0.4, 0.3, 1.1]} material={bronzeMaterial}>
          <cylinderGeometry args={[0.12, 0.09, 1.1, 16]} />
        </mesh>
        {/* Raised Left Foot (Liberation / Moksha) */}
        <mesh position={[-0.85, -0.4, 0.45]} rotation={[0.3, 0.5, 0]} material={bronzeMaterial}>
          <boxGeometry args={[0.12, 0.08, 0.25]} />
        </mesh>
      </group>

      {/* 3. Slender Torso & Waist (Curving with Kinetic Energy) */}
      <mesh position={[0, 0.1, 0]} material={bronzeMaterial}>
        <cylinderGeometry args={[0.26, 0.18, 0.85, 16]} />
      </mesh>

      {/* Shoulders & Chest */}
      <mesh position={[0, 0.55, 0]} material={bronzeMaterial}>
        <cylinderGeometry args={[0.42, 0.26, 0.45, 16]} />
      </mesh>

      {/* Serene Head with Third Eye & Jata-Makuta Crown */}
      <group position={[0, 0.95, 0]}>
        {/* Head */}
        <mesh material={bronzeMaterial}>
          <sphereGeometry args={[0.22, 24, 24]} />
        </mesh>
        {/* Tall Crown (Jata-Makuta) */}
        <mesh position={[0, 0.35, 0]} material={bronzeMaterial}>
          <cylinderGeometry args={[0.12, 0.2, 0.5, 16]} />
        </mesh>
        <mesh position={[0, 0.65, 0]} material={bronzeMaterial}>
          <coneGeometry args={[0.08, 0.2, 12]} />
        </mesh>

        {/* Flying Locks (Jatas radiating horizontally) */}
        <mesh position={[0.75, 0.1, 0]} rotation={[0, 0, -0.1]} material={bronzeMaterial}>
          <boxGeometry args={[1.1, 0.06, 0.04]} />
        </mesh>
        <mesh position={[-0.75, 0.1, 0]} rotation={[0, 0, 0.1]} material={bronzeMaterial}>
          <boxGeometry args={[1.1, 0.06, 0.04]} />
        </mesh>
      </group>

      {/* Four Arms of the Cosmic Deity */}
      {/* 1. Upper Right Arm (Holding Damaru / Hourglass Drum) */}
      <group position={[0.3, 0.6, 0]}>
        <mesh position={[0.45, 0.25, 0]} rotation={[0, 0, -0.7]} material={bronzeMaterial}>
          <cylinderGeometry args={[0.08, 0.07, 0.9, 12]} />
        </mesh>
        {/* Damaru (Drum) */}
        <group position={[0.85, 0.6, 0]} rotation={[0, 0, 0.3]}>
          <mesh material={bronzeMaterial}>
            <cylinderGeometry args={[0.12, 0.03, 0.2, 12]} />
          </mesh>
          <mesh position={[0, 0.18, 0]} material={bronzeMaterial}>
            <cylinderGeometry args={[0.03, 0.12, 0.2, 12]} />
          </mesh>
        </group>
      </group>

      {/* 2. Upper Left Arm (Holding Agni / Sacred Flame of Dissolution) */}
      <group position={[-0.3, 0.6, 0]}>
        <mesh position={[-0.45, 0.25, 0]} rotation={[0, 0, 0.7]} material={bronzeMaterial}>
          <cylinderGeometry args={[0.08, 0.07, 0.9, 12]} />
        </mesh>
        {/* Flame in Palm */}
        <mesh position={[-0.85, 0.65, 0]} material={flameMaterial}>
          <coneGeometry args={[0.12, 0.35, 12]} />
        </mesh>
      </group>

      {/* 3. Lower Right Arm (Abhaya Mudra - Protection) */}
      <group position={[0.28, 0.35, 0.1]}>
        <mesh position={[0.22, -0.15, 0.25]} rotation={[0.4, 0, -0.3]} material={bronzeMaterial}>
          <cylinderGeometry args={[0.08, 0.07, 0.6, 12]} />
        </mesh>
        {/* Upraised Abhaya Palm */}
        <mesh position={[0.35, -0.05, 0.4]} rotation={[0.2, 0, 0]} material={bronzeMaterial}>
          <boxGeometry args={[0.12, 0.2, 0.05]} />
        </mesh>
      </group>

      {/* 4. Lower Left Arm (Gajahasta Mudra - Elephant Trunk pointing to foot) */}
      <group position={[-0.2, 0.4, 0.15]}>
        <mesh position={[-0.3, -0.2, 0.3]} rotation={[-0.2, 0.4, 0.9]} material={bronzeMaterial}>
          <cylinderGeometry args={[0.08, 0.06, 0.95, 12]} />
        </mesh>
      </group>
    </group>
  );
}
