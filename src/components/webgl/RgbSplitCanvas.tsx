"use client";

import React, { useEffect, useMemo } from "react";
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
  uniform float uTime;
  uniform float uIntensity;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    float wave = sin(uv.y * 16.0 + uTime * 4.5) * 0.008 * uIntensity;
    float shift = 0.012 * uIntensity;

    float r = texture2D(uTexture, uv + vec2(shift + wave, 0.0)).r;
    float g = texture2D(uTexture, uv + vec2(wave * 0.4, 0.0)).g;
    float b = texture2D(uTexture, uv - vec2(shift - wave, 0.0)).b;

    gl_FragColor = vec4(r, g, b, 1.0);
  }
`;

function RgbPlane({ imageUrl }: { imageUrl: string }) {
  const { viewport } = useThree();
  const texture = useMemo(() => {
    const loader = new THREE.TextureLoader();
    const tex = loader.load(imageUrl);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, [imageUrl]);

  const uniforms = useMemo(
    () => ({
      uTexture: { value: texture },
      uTime: { value: 0 },
      uIntensity: { value: 0 },
    }),
    [texture]
  );

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  useFrame((_, delta) => {
    uniforms.uTime.value += delta;
    uniforms.uIntensity.value = THREE.MathUtils.lerp(uniforms.uIntensity.value, 1.0, 0.12);
  });

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial vertexShader={vertexShader} fragmentShader={fragmentShader} uniforms={uniforms} />
    </mesh>
  );
}

export default function RgbSplitCanvas({ imageUrl }: { imageUrl: string }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 1], fov: 50 }}
      gl={{ antialias: false, powerPreference: "high-performance" }}
      className="pointer-events-none h-full w-full"
    >
      <RgbPlane imageUrl={imageUrl} />
    </Canvas>
  );
}
