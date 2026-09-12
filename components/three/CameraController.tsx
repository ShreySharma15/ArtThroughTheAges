"use client";

import { useRef } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface CameraControllerProps {
  targetPosition: [number, number, number] | null;
  targetLookAt: [number, number, number] | null;
}

export default function CameraController({ targetPosition, targetLookAt }: CameraControllerProps) {
  const { camera, size } = useThree();
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0));

  // Dynamically calculate camera framing distance based on viewport width and aspect ratio
  const isPortraitOrNarrow = size.width < 640 || size.width < size.height;
  const responsiveDistance = size.width < 380 ? 6.4 : isPortraitOrNarrow ? 5.8 : 4.8;

  const defaultPosition = new THREE.Vector3(0, 0, responsiveDistance);
  const defaultLookAt = new THREE.Vector3(0, 0, 0);

  const desiredPosition = targetPosition
    ? new THREE.Vector3(
        targetPosition[0],
        targetPosition[1],
        isPortraitOrNarrow ? targetPosition[2] * 1.25 : targetPosition[2]
      )
    : defaultPosition;

  const desiredLookAt = targetLookAt
    ? new THREE.Vector3(...targetLookAt)
    : defaultLookAt;

  useFrame((_, delta) => {
    // Smooth camera position interpolation
    camera.position.lerp(desiredPosition, delta * 3.0);

    // Smooth camera lookAt interpolation
    currentLookAt.current.lerp(desiredLookAt, delta * 3.0);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}
