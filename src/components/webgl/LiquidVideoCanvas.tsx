"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform sampler2D uTexture;
  uniform vec2 uMouse;
  uniform float uTime;
  uniform float uHover;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    float dist = distance(uv, uMouse);
    float radius = 0.36;
    float strength = smoothstep(radius, 0.0, dist) * uHover;

    vec2 dir = normalize(uv - uMouse + vec2(0.0001));
    float wave = sin(dist * 28.0 - uTime * 3.2) * 0.014 * strength;
    vec2 displacedUv = uv + dir * wave;

    float r = texture2D(uTexture, displacedUv + vec2(0.003 * strength, 0.0)).r;
    float g = texture2D(uTexture, displacedUv).g;
    float b = texture2D(uTexture, displacedUv - vec2(0.003 * strength, 0.0)).b;

    gl_FragColor = vec4(r, g, b, 1.0);
  }
`;

function LiquidPlane({ videoEl }: { videoEl: HTMLVideoElement }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();
  const mouseTarget = useRef(new THREE.Vector2(0.5, 0.5));
  const hoverTarget = useRef(0);

  const texture = useMemo(() => {
    const tex = new THREE.VideoTexture(videoEl);
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, [videoEl]);

  const uniforms = useMemo(
    () => ({
      uTexture: { value: texture },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uTime: { value: 0 },
      uHover: { value: 0 },
    }),
    [texture]
  );

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseTarget.current.set(
        e.clientX / window.innerWidth,
        1.0 - e.clientY / window.innerHeight
      );
      hoverTarget.current = 1.0;
    };
    const onLeave = () => {
      hoverTarget.current = 0.0;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      texture.dispose();
    };
  }, [texture]);

  useFrame((_, delta) => {
    uniforms.uTime.value += delta;
    uniforms.uMouse.value.lerp(mouseTarget.current, 0.08);
    uniforms.uHover.value = THREE.MathUtils.lerp(
      uniforms.uHover.value,
      hoverTarget.current,
      0.06
    );
  });

  return (
    <mesh ref={meshRef} scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
      />
    </mesh>
  );
}

export default function LiquidVideoCanvas({
  videoEl,
}: {
  videoEl: HTMLVideoElement | null;
}) {
  if (!videoEl) return null;

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 1], fov: 50 }}
      gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
      className="pointer-events-none h-full w-full"
    >
      <LiquidPlane videoEl={videoEl} />
    </Canvas>
  );
}
