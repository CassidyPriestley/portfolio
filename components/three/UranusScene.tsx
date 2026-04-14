"use client";
import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

type UranusSceneProps = {
  visible: boolean;
};

function PlanetPlaceholder() {
  return (
    <mesh scale={1.8}>
      <sphereGeometry args={[1, 48, 48]} />
      <meshBasicMaterial transparent opacity={0.08} />
    </mesh>
  );
}

function UranusModel({ onReady }: { onReady: () => void }) {
  const { scene } = useGLTF("/models/uranus/uranus.glb");

  useEffect(() => {
    scene.traverse((child: any) => {
      if (!child.isMesh || !child.material) return;

      const name = child.name.toLowerCase();
      const material = child.material;

      material.needsUpdate = true;

      if (name.includes("miranda")) {
        child.visible = false;
        return;
      }

      // main planet
      if (name === "0") {
        material.transparent = false;
        material.opacity = 1;
        material.alphaTest = 0;
        material.depthWrite = true;
        material.depthTest = true;
        material.side = THREE.FrontSide;

        if ("metalness" in material) material.metalness = 0;
        if ("roughness" in material) material.roughness = 1;

        child.renderOrder = 0;
      }

      // hide bright stylized rings
      if (name.includes("uranus2")) {
        child.visible = false;
        return;
      }
    });

    onReady();
  }, [scene, onReady]);

  return <primitive object={scene} scale={0.01} />;
}

function UranusSystem({
  visible,
  scrollY,
}: UranusSceneProps & { scrollY: number }) {
  const motionRef = useRef<THREE.Group>(null);
  const tiltRef = useRef<THREE.Group>(null);
  const spinRef = useRef<THREE.Group>(null);
  const introStartRef = useRef<number | null>(null);
  const [ready, setReady] = useState(false);

  useFrame((state, delta) => {
    if (!motionRef.current || !tiltRef.current || !spinRef.current) return;

    const shouldShow = visible && ready;
    motionRef.current.visible = shouldShow;

    if (!shouldShow) {
      introStartRef.current = null;
      return;
    }

    const time = state.clock.getElapsedTime();

    if (introStartRef.current === null) {
      introStartRef.current = time;
    }

    const introElapsed = time - introStartRef.current;
    const introDuration = 2.2;
    const t = Math.min(introElapsed / introDuration, 1);
    const eased = t * t * (3 - 2 * t);

    // final resting values
    const baseX = -6.8;
    const baseY = -2.5;
    const baseScale = 2.55;

    // intro zoom / settle
    const introX = THREE.MathUtils.lerp(-3.4, baseX, eased);
    const introY = THREE.MathUtils.lerp(-0.3, baseY, eased);
    const introScale = THREE.MathUtils.lerp(1.15, baseScale, eased);

    // parallax scroll offsets
    const parallaxY = scrollY * -0.0012;
    const parallaxX = scrollY * 0.00025;
    const parallaxScale = Math.min(scrollY * 0.00003, 0.12);

    // floating motion
    const floatY = Math.sin(time * 0.35) * 0.08;

    motionRef.current.position.x = introX + parallaxX;
    motionRef.current.position.y = introY + parallaxY + floatY;
    motionRef.current.scale.setScalar(introScale + parallaxScale);

    // maintain Uranus tilt
    tiltRef.current.rotation.x = THREE.MathUtils.lerp(0.95, 1.42, eased);
    tiltRef.current.rotation.z = THREE.MathUtils.lerp(-0.1, -0.34, eased);

    // intro settles into starting y rotation, then slow spin
    if (t >= 0.98) {
      spinRef.current.rotation.x += delta * 0.08;
    }
  });

  return (
    <group ref={motionRef}>
      <group ref={tiltRef}>
        <group ref={spinRef}>
          <Suspense fallback={<PlanetPlaceholder />}>
            <UranusModel onReady={() => setReady(true)} />
          </Suspense>
        </group>
      </group>
    </group>
  );
}

export default function UranusScene({ visible }: UranusSceneProps) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-0 pointer-events-none transition-opacity duration-700 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <Canvas camera={{ position: [0, 0, 20], fov: 45 }}>
        <ambientLight intensity={0.95} />
        <directionalLight position={[8, 6, 8]} intensity={1.1} />
        <pointLight position={[0, 0, 10]} intensity={0.55} color="#9fe7ff" />
        <UranusSystem visible={visible} scrollY={scrollY} />
      </Canvas>
    </div>
  );
}

useGLTF.preload("/models/uranus/uranus.glb");
