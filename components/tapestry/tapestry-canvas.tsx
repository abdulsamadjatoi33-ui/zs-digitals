"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Bloom, ChromaticAberration, EffectComposer, Vignette } from "@react-three/postprocessing";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useLanguage } from "@/components/language-provider";

function createRibbon(offset: number, width: number) {
  const segments = 360;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const pointAt = (progress: number) => {
    const angle = progress * Math.PI * 4.4 + offset;
    const radius = 1.45 + Math.sin(progress * Math.PI * 5 + offset) * 0.22;
    return new THREE.Vector3(
      Math.cos(angle) * radius,
      (progress - 0.5) * 4.3 + Math.sin(angle * 0.52) * 0.42,
      Math.sin(angle) * radius * 0.72,
    );
  };

  for (let index = 0; index <= segments; index += 1) {
    const progress = index / segments;
    const point = pointAt(progress);
    const next = pointAt(Math.min(1, progress + 1 / segments));
    const tangent = next.sub(point).normalize();
    const side = new THREE.Vector3().crossVectors(tangent, new THREE.Vector3(0.2, 0.9, 0.35)).normalize();
    const pulse = width * (0.74 + Math.sin(progress * Math.PI * 7 + offset) * 0.26);
    positions.push(
      point.x + side.x * pulse, point.y + side.y * pulse, point.z + side.z * pulse,
      point.x - side.x * pulse, point.y - side.y * pulse, point.z - side.z * pulse,
    );
    uvs.push(progress, 0, progress, 1);
    if (index < segments) {
      const base = index * 2;
      indices.push(base, base + 1, base + 2, base + 1, base + 3, base + 2);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function KineticSculpture() {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const pointer = useRef(new THREE.Vector2());
  const pointerTarget = useRef(new THREE.Vector2());
  const scrollCurrent = useRef(0);
  const { locale } = useLanguage();
  const direction = locale === "ar" ? -1 : 1;

  const ribbons = useMemo(() => [
    { geometry: createRibbon(0, 0.2), color: "#9900FF" },
    { geometry: createRibbon(Math.PI * 0.7, 0.14), color: "#0C0610" },
    { geometry: createRibbon(Math.PI * 1.35, 0.105), color: "#FFFFFF" },
  ], []);

  const particles = useMemo(() => {
    const values = new Float32Array(210 * 3);
    for (let index = 0; index < 210; index += 1) {
      const radius = 2.2 + ((index * 17) % 100) / 38;
      const angle = index * 2.399;
      values[index * 3] = Math.cos(angle) * radius;
      values[index * 3 + 1] = ((index * 37) % 100) / 10 - 5;
      values[index * 3 + 2] = Math.sin(angle) * radius - 1.5;
    }
    return values;
  }, []);

  useEffect(() => {
    const move = (event: PointerEvent) => {
      pointerTarget.current.set(
        event.clientX / window.innerWidth - 0.5,
        event.clientY / window.innerHeight - 0.5,
      );
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useFrame(({ clock, camera }, delta) => {
    if (!group.current) return;
    const sceneProgress = window.scrollY / Math.max(1, window.innerHeight);
    scrollCurrent.current = THREE.MathUtils.damp(scrollCurrent.current, sceneProgress, 3.1, delta);
    pointer.current.lerp(pointerTarget.current, 1 - Math.exp(-delta * 4));

    const scroll = scrollCurrent.current;
    const targetScale = 0.9 + Math.sin(scroll * 0.82) * 0.18;
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, scroll * 0.72 + pointer.current.y * 0.34, 3, delta);
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, direction * scroll * 1.12 + pointer.current.x * 0.7, 3, delta);
    group.current.rotation.z = THREE.MathUtils.damp(group.current.rotation.z, Math.sin(scroll * 0.88) * 0.52, 2.4, delta);
    group.current.scale.setScalar(THREE.MathUtils.damp(group.current.scale.x, targetScale, 2.4, delta));
    group.current.position.x = THREE.MathUtils.damp(group.current.position.x, pointer.current.x * 0.55 + Math.sin(scroll * 1.18) * 0.38, 2.5, delta);
    group.current.position.y = THREE.MathUtils.damp(group.current.position.y, -pointer.current.y * 0.35 + Math.cos(scroll * 0.92) * 0.28, 2.5, delta);

    if (core.current) {
      core.current.rotation.x = -clock.elapsedTime * 0.22;
      core.current.rotation.y = clock.elapsedTime * 0.31 * direction;
    }
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.current.x * 0.32, 2.2, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, -pointer.current.y * 0.2, 2.2, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, 7.2 + Math.sin(scroll * 0.46) * 1.05, 2, delta);
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={1.05} />
      <directionalLight position={[4, 5, 5]} intensity={5.1} color="#FFFFFF" />
      <pointLight position={[-3, -1, 3]} intensity={26} distance={10} color="#9900FF" />
      <pointLight position={[3, 1, -2]} intensity={9} distance={8} color="#E7C5FF" />
      <group ref={group} rotation={[0.2, -0.4, 0]}>
        {ribbons.map((ribbon, index) => (
          <mesh key={ribbon.color} geometry={ribbon.geometry} rotation={[0, 0, index * 0.12]}>
            <meshPhysicalMaterial
              color={ribbon.color}
              side={THREE.DoubleSide}
              metalness={0.72}
              roughness={0.25}
              clearcoat={0.9}
              clearcoatRoughness={0.2}
              emissive={index === 0 ? "#31004F" : index === 1 ? "#260036" : "#5F167F"}
              emissiveIntensity={index === 0 ? 0.52 : index === 1 ? 0.32 : 0.2}
            />
          </mesh>
        ))}
        <mesh ref={core} scale={0.58}>
          <icosahedronGeometry args={[1, 2]} />
          <meshPhysicalMaterial color="#F7F2FF" emissive="#4E006F" emissiveIntensity={0.12} metalness={0.22} roughness={0.1} transmission={0.34} thickness={1.5} />
        </mesh>
      </group>
      <points rotation={[0, 0, 0.2]}>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[particles, 3]} /></bufferGeometry>
        <pointsMaterial color="#B949FF" size={0.02} sizeAttenuation transparent opacity={0.74} />
      </points>
    </>
  );
}

export function TapestryCanvas() {
  const [reducedMotion, setReducedMotion] = useState(false);
  // Phones/tablets: same scene, leaner GPU budget. The sculpture renders at
  // 0.72 opacity behind bloom blur there, so a lower internal resolution and
  // no MSAA are imperceptible — but they cut frame cost by ~3-4x.
  const [mobileGPU] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(pointer: coarse), (max-width: 800px)").matches
      : false,
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <div className="kinetic-layer" aria-hidden="true">
      <div className="kinetic-fallback" />
      {!reducedMotion && (
        <Canvas
          camera={{ position: [0, 0, 7.4], fov: 38 }}
          dpr={mobileGPU ? [1, 1.75] : [1, 2]}
          gl={{ alpha: true, antialias: !mobileGPU, powerPreference: "high-performance" }}
          fallback={<div className="kinetic-fallback" />}
        >
          <KineticSculpture />
          {mobileGPU ? (
            <EffectComposer multisampling={2}>
              <Bloom intensity={1.35} luminanceThreshold={0.5} luminanceSmoothing={0.86} mipmapBlur />
              {/* CA pass skipped: its 0.00055 offset is ~0.2px at phone widths — invisible */}
              <Vignette eskil={false} offset={0.14} darkness={0.66} />
            </EffectComposer>
          ) : (
            <EffectComposer multisampling={4}>
              <Bloom intensity={1.35} luminanceThreshold={0.5} luminanceSmoothing={0.86} mipmapBlur />
              <ChromaticAberration offset={new THREE.Vector2(0.00055, 0.00055)} radialModulation modulationOffset={0.4} />
              <Vignette eskil={false} offset={0.14} darkness={0.66} />
            </EffectComposer>
          )}
        </Canvas>
      )}
    </div>
  );
}
