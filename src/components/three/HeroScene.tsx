// import { Canvas, useFrame } from "@react-three/fiber";
// import { Environment, Lightformer, RoundedBox, Float, ContactShadows } from "@react-three/drei";
// import { useRef } from "react";
// import * as THREE from "three";

// const NAVY = "#17365D", CREAM = "#F6F2EB", BEIGE = "#E6E0D4", CHAR = "#2A2F38", BLACK = "#14171D", RED = "#C8341A";

// function BrowserWindow() {
//   const bars = [0.5, 0.8, 0.65, 1.1, 1.4, 1.9];
  
//   return (
//     <group>
//       <RoundedBox args={[4.2, 2.9, 0.16]} radius={0.12} smoothness={4} castShadow>
//         <meshStandardMaterial color={CREAM} roughness={0.35} />
//       </RoundedBox>
//       <RoundedBox args={[4.2, 0.36, 0.18]} radius={0.1} position={[0, 1.27, 0.01]}>
//         <meshStandardMaterial color={NAVY} roughness={0.4} />
//       </RoundedBox>
//       {[RED, BEIGE, BEIGE].map((c, i) => (
//         <mesh key={i} position={[-1.85 + i * 0.2, 1.27, 0.11]}><circleGeometry args={[0.06, 24]} /><meshBasicMaterial color={c} /></mesh>
//       ))}
//       {bars.map((h, i) => (
//         <RoundedBox key={i} args={[0.36, h, 0.3]} radius={0.05} position={[-1.3 + i * 0.52, -1.1 + h / 2, 0.2]} castShadow>
//           <meshStandardMaterial color={i === bars.length - 1 ? RED : NAVY} roughness={0.25} metalness={0.1} />
//         </RoundedBox>
//       ))}
//       <mesh position={[0.9, 0.7, 0.1]}><planeGeometry args={[1.6, 0.14]} /><meshBasicMaterial color={CHAR} /></mesh>
//       <mesh position={[0.6, 0.45, 0.1]}><planeGeometry args={[1.0, 0.1]} /><meshBasicMaterial color={BEIGE} /></mesh>
//     </group>
//   );
// }

// function Phone() {
//   return (
//     <group>
//       <RoundedBox args={[1.15, 2.3, 0.14]} radius={0.14} smoothness={4} castShadow>
//         <meshStandardMaterial color={BLACK} roughness={0.15} metalness={0.6} />
//       </RoundedBox>
//       <RoundedBox args={[1.0, 2.1, 0.02]} radius={0.1} position={[0, 0, 0.075]}>
//         <meshStandardMaterial color={CREAM} roughness={0.5} />
//       </RoundedBox>
//       <mesh position={[0, 0.35, 0.09]}><planeGeometry args={[0.85, 0.85]} /><meshStandardMaterial color={NAVY} /></mesh>
//       <mesh position={[-0.28, -0.3, 0.09]}><circleGeometry args={[0.1, 24]} /><meshBasicMaterial color={RED} /></mesh>
//       <mesh position={[0.1, -0.3, 0.09]}><planeGeometry args={[0.5, 0.07]} /><meshBasicMaterial color={CHAR} /></mesh>
//       <mesh position={[0, -0.55, 0.09]}><planeGeometry args={[0.8, 0.06]} /><meshBasicMaterial color={BEIGE} /></mesh>
//     </group>
//   );
// }

// function Rig() {
//   const g = useRef<THREE.Group>(null);
//   useFrame((state, d) => {
//     if (!g.current) return;
//     const dt = Math.min(d, 0.05);
//     const p = Math.min(window.scrollY / window.innerHeight, 1.5);
//     const k = 1 - Math.exp(-4 * dt);
//     g.current.rotation.y += (state.pointer.x * 0.25 - 0.35 + p * 0.9 - g.current.rotation.y) * k;
//     g.current.rotation.x += (-state.pointer.y * 0.12 + p * 0.25 - g.current.rotation.x) * k;
//     g.current.position.y += (p * 1.6 - g.current.position.y) * k;
//     g.current.position.z += (-p * 3 - g.current.position.z) * k;
//   });
//   return (
//     <group ref={g}>
//       <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.5}><BrowserWindow /></Float>
//       <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
//         <group position={[2.4, -0.6, 1.1]} rotation={[0, -0.4, 0.08]}><Phone /></group>
//       </Float>
//       <Float speed={2.6} floatIntensity={1.4}>
//         <mesh position={[-2.5, 1.5, 0.8]} castShadow><sphereGeometry args={[0.42, 48, 48]} /><meshStandardMaterial color={RED} roughness={0.15} /></mesh>
//       </Float>
//       {/* <Float speed={1.8} rotationIntensity={1.5} floatIntensity={1}>
//         <mesh position={[-2.6, -1.4, 1]} castShadow><torusGeometry args={[0.45, 0.17, 32, 64]} /><meshStandardMaterial color={NAVY} roughness={0.6} /></mesh>
//       </Float> */}
//       <Float
//         speed={1.4}
//         rotationIntensity={0.8}
//         floatIntensity={0.45}
//       >
//         <mesh
//           position={[-2.15, -1.15, 1]}
//           scale={0.9}
//           castShadow
//         >
//           <torusGeometry args={[0.45, 0.17, 32, 64]} />
//           <meshStandardMaterial color={NAVY} roughness={0.6} />
//         </mesh>
//       </Float>
//       <Float speed={1.2} rotationIntensity={2} floatIntensity={1.2}>
//         <mesh position={[1.9, 1.9, -0.6]} castShadow><icosahedronGeometry args={[0.32, 0]} /><meshStandardMaterial color={CHAR} roughness={0.3} metalness={0.5} flatShading /></mesh>
//       </Float>
//       <Float speed={2.2} floatIntensity={1}>
//         <RoundedBox args={[1.3, 0.55, 0.1]} radius={0.08} position={[-1.6, -2.0, 1.4]} rotation={[0, 0.3, -0.06]} castShadow>
//           <meshStandardMaterial color={CREAM} roughness={0.4} />
//         </RoundedBox>
//       </Float>
//     </group>
//   );
// }

// export default function HeroScene() {
//   return (
//     <Canvas shadows dpr={[1, 1.75]} camera={{ position: [0, 0, 9], fov: 38 }} gl={{ antialias: true, alpha: true }}>
//       <ambientLight intensity={0.5} />
//       <directionalLight position={[4, 6, 6]} intensity={2.2} castShadow shadow-mapSize={[1024, 1024]} />
//       <pointLight position={[-5, -2, 3]} intensity={18} color={RED} />
//       <Environment resolution={128}>
//         <Lightformer intensity={2} position={[0, 5, 2]} scale={[10, 4, 1]} />
//         <Lightformer intensity={1} color={BEIGE} position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[20, 2, 1]} />
//       </Environment>
//       <Rig />
//       <ContactShadows position={[0, -2.9, 0]} opacity={0.35} scale={14} blur={2.6} far={5} color={NAVY} />
//     </Canvas>
//   );
// }


import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox, Float, ContactShadows } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

const NAVY = "#282B5C", CREAM = "#F7F5FB", BEIGE = "#E9E5F2", CHAR = "#2A2B4A", BLACK = "#14142B", RED = "#86267D";

function BrowserWindow() {
  const bars = [0.5, 0.8, 0.65, 1.1, 1.4, 1.9];
  
  return (
    <group>
      <RoundedBox args={[4.2, 2.9, 0.16]} radius={0.12} smoothness={4} castShadow>
        <meshStandardMaterial color={CREAM} roughness={0.35} />
      </RoundedBox>
      <RoundedBox args={[4.2, 0.36, 0.18]} radius={0.1} position={[0, 1.27, 0.01]}>
        <meshStandardMaterial color={NAVY} roughness={0.4} />
      </RoundedBox>
      {[RED, BEIGE, BEIGE].map((c, i) => (
        <mesh key={i} position={[-1.85 + i * 0.2, 1.27, 0.11]}><circleGeometry args={[0.06, 24]} /><meshBasicMaterial color={c} /></mesh>
      ))}
      {bars.map((h, i) => (
        <RoundedBox key={i} args={[0.36, h, 0.3]} radius={0.05} position={[-1.3 + i * 0.52, -1.1 + h / 2, 0.2]} castShadow>
          <meshStandardMaterial color={i === bars.length - 1 ? RED : NAVY} roughness={0.25} metalness={0.1} />
        </RoundedBox>
      ))}
      <mesh position={[0.9, 0.7, 0.1]}><planeGeometry args={[1.6, 0.14]} /><meshBasicMaterial color={CHAR} /></mesh>
      <mesh position={[0.6, 0.45, 0.1]}><planeGeometry args={[1.0, 0.1]} /><meshBasicMaterial color={BEIGE} /></mesh>
    </group>
  );
}

function Phone() {
  return (
    <group>
      <RoundedBox args={[1.15, 2.3, 0.14]} radius={0.14} smoothness={4} castShadow>
        <meshStandardMaterial color={BLACK} roughness={0.15} metalness={0.6} />
      </RoundedBox>
      <RoundedBox args={[1.0, 2.1, 0.02]} radius={0.1} position={[0, 0, 0.075]}>
        <meshStandardMaterial color={CREAM} roughness={0.5} />
      </RoundedBox>
      <mesh position={[0, 0.35, 0.09]}><planeGeometry args={[0.85, 0.85]} /><meshStandardMaterial color={NAVY} /></mesh>
      <mesh position={[-0.28, -0.3, 0.09]}><circleGeometry args={[0.1, 24]} /><meshBasicMaterial color={RED} /></mesh>
      <mesh position={[0.1, -0.3, 0.09]}><planeGeometry args={[0.5, 0.07]} /><meshBasicMaterial color={CHAR} /></mesh>
      <mesh position={[0, -0.55, 0.09]}><planeGeometry args={[0.8, 0.06]} /><meshBasicMaterial color={BEIGE} /></mesh>
    </group>
  );
}

function Rig() {
  const g = useRef<THREE.Group>(null);
  useFrame((state, d) => {
    if (!g.current) return;
    const dt = Math.min(d, 0.05);
    const p = Math.min(window.scrollY / window.innerHeight, 1.5);
    const k = 1 - Math.exp(-4 * dt);
    g.current.rotation.y += (state.pointer.x * 0.25 - 0.35 + p * 0.9 - g.current.rotation.y) * k;
    g.current.rotation.x += (-state.pointer.y * 0.12 + p * 0.25 - g.current.rotation.x) * k;
    g.current.position.y += (p * 1.6 - g.current.position.y) * k;
    g.current.position.z += (-p * 3 - g.current.position.z) * k;
  });
  return (
    <group ref={g}>
      <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.5}><BrowserWindow /></Float>
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
        <group position={[2.4, -0.6, 1.1]} rotation={[0, -0.4, 0.08]}><Phone /></group>
      </Float>
      <Float speed={2.6} floatIntensity={1.4}>
        <mesh position={[-2.5, 1.5, 0.8]} castShadow><sphereGeometry args={[0.42, 48, 48]} /><meshStandardMaterial color={RED} roughness={0.15} /></mesh>
      </Float>
      {/* <Float speed={1.8} rotationIntensity={1.5} floatIntensity={1}>
        <mesh position={[-2.6, -1.4, 1]} castShadow><torusGeometry args={[0.45, 0.17, 32, 64]} /><meshStandardMaterial color={NAVY} roughness={0.6} /></mesh>
      </Float> */}
      <Float
        speed={1.4}
        rotationIntensity={0.8}
        floatIntensity={0.45}
      >
        <mesh
          position={[-2.15, -1.15, 1]}
          scale={0.9}
          castShadow
        >
          <torusGeometry args={[0.45, 0.17, 32, 64]} />
          <meshStandardMaterial color={NAVY} roughness={0.6} />
        </mesh>
      </Float>
      <Float speed={1.2} rotationIntensity={2} floatIntensity={1.2}>
        <mesh position={[1.9, 1.9, -0.6]} castShadow><icosahedronGeometry args={[0.32, 0]} /><meshStandardMaterial color={CHAR} roughness={0.3} metalness={0.5} flatShading /></mesh>
      </Float>
      <Float speed={2.2} floatIntensity={1}>
        <RoundedBox args={[1.3, 0.55, 0.1]} radius={0.08} position={[-1.6, -2.0, 1.4]} rotation={[0, 0.3, -0.06]} castShadow>
          <meshStandardMaterial color={CREAM} roughness={0.4} />
        </RoundedBox>
      </Float>
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas shadows dpr={[1, 1.75]} camera={{ position: [0, 0, 9], fov: 38 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 6, 6]} intensity={2.2} castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[-5, -2, 3]} intensity={18} color={RED} />
      <Environment resolution={128}>
        <Lightformer intensity={2} position={[0, 5, 2]} scale={[10, 4, 1]} />
        <Lightformer intensity={1} color={BEIGE} position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[20, 2, 1]} />
      </Environment>
      <Rig />
      <ContactShadows position={[0, -2.9, 0]} opacity={0.35} scale={14} blur={2.6} far={5} color={NAVY} />
    </Canvas>
  );
}