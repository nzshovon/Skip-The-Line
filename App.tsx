
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Environment } from './components/World/Environment';
import { Player } from './components/World/Player';
import { LevelManager } from './components/World/LevelManager';
import { Effects } from './components/World/Effects';
import { HUD } from './components/UI/HUD';
import { useStore } from './store';
import { LANE_WIDTH } from './types';

// Dynamic Camera Controller responsive to Aspect Ratio
const CameraController = () => {
  const { camera, size } = useThree();
  const { laneCount } = useStore();
  
  useFrame((state, delta) => {
    // 1. Calculate Field of View details
    const vFOV = (camera as THREE.PerspectiveCamera).fov * (Math.PI / 180);
    const aspect = size.width / size.height;
    
    // 2. Determine required track width visibility
    // Lane Width is 2.2. We add padding so the outer lanes aren't hugging the screen edge.
    // 3 lanes (6.6) -> requires ~9 width visible
    const totalTrackWidth = (laneCount * LANE_WIDTH) + 2.5;

    // 3. Calculate distance needed to fit this width horizontally
    // formula: dist = (width / 2) / (aspect * tan(vFOV / 2))
    // We use aspect * tan(vFOV/2) to approximate horizontal FOV factor
    const distForHorizontalFit = (totalTrackWidth / 2) / (aspect * Math.tan(vFOV / 2));

    // 4. Determine Target Z
    // Base distance for aesthetic reasons (don't want to be too close in landscape)
    const baseZ = 8.0; 
    const targetZ = Math.max(baseZ, distForHorizontalFit);

    // 5. Determine Target Y (Height)
    // As we move back, move up slightly to maintain a good "runner" angle
    const targetY = 5.5 + (targetZ - 8.0) * 0.5;

    const targetPos = new THREE.Vector3(0, targetY, targetZ);
    
    // Smooth interpolation
    camera.position.lerp(targetPos, delta * 3.0);
    
    // Look ahead on the track
    camera.lookAt(0, 0, -25); 
  });
  
  return null;
};

function Scene() {
  return (
    <>
        <Environment />
        <group>
            {/* Attach a userData to identify player group for LevelManager collision logic */}
            <group userData={{ isPlayer: true }} name="PlayerGroup">
                 <Player />
            </group>
            <LevelManager />
        </group>
        <Effects />
    </>
  );
}

function App() {
  return (
    <div className="relative w-full h-screen bg-black overflow-hidden select-none">
      <HUD />
      <Canvas
        shadows
        dpr={[1, 1.5]} 
        gl={{ antialias: false, stencil: false, depth: true, powerPreference: "high-performance" }}
        // Initial camera
        camera={{ position: [0, 5.5, 8], fov: 60 }}
      >
        <CameraController />
        <Suspense fallback={null}>
            <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default App;
