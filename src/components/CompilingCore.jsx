import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const PARTICLE_COUNT = 900;

// Sample points roughly across an icosahedron's surface for the "compiled" target shape
function useTargetPositions(count, radius) {
  return useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(radius, 6);
    const posAttr = geo.getAttribute('position');
    const vertexCount = posAttr.count;
    const out = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const v = Math.floor(Math.random() * vertexCount);
      out[i * 3] = posAttr.getX(v);
      out[i * 3 + 1] = posAttr.getY(v);
      out[i * 3 + 2] = posAttr.getZ(v);
    }
    geo.dispose();
    return out;
  }, [count, radius]);
}

function useScatteredPositions(count, spread) {
  return useMemo(() => {
    const out = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      out[i * 3] = (Math.random() - 0.5) * spread;
      out[i * 3 + 1] = (Math.random() - 0.5) * spread;
      out[i * 3 + 2] = (Math.random() - 0.5) * spread;
    }
    return out;
  }, [count, spread]);
}

function Shards({ progressRef, mouseRef }) {
  const pointsRef = useRef();
  const tilt = useRef({ x: 0, y: 0 });
  const scattered = useScatteredPositions(PARTICLE_COUNT, 6.5);
  const target = useTargetPositions(PARTICLE_COUNT, 2.1);
  const current = useMemo(() => new Float32Array(scattered), [scattered]);
  const colorScatter = new THREE.Color('#8fe3ff');
  const colorCompiled = new THREE.Color('#ff3d1f');

  const colors = useMemo(() => {
    const arr = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      arr[i * 3] = colorScatter.r;
      arr[i * 3 + 1] = colorScatter.g;
      arr[i * 3 + 2] = colorScatter.b;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const p = progressRef.current; // 0 -> 1
    const geo = pointsRef.current.geometry;
    const posArr = geo.attributes.position.array;
    const colArr = geo.attributes.color.array;
    const lerpSpeed = Math.min(1, delta * 3);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const ix = i * 3;
      const tx = THREE.MathUtils.lerp(scattered[ix], target[ix], p);
      const ty = THREE.MathUtils.lerp(scattered[ix + 1], target[ix + 1], p);
      const tz = THREE.MathUtils.lerp(scattered[ix + 2], target[ix + 2], p);
      posArr[ix] = THREE.MathUtils.lerp(posArr[ix], tx, lerpSpeed);
      posArr[ix + 1] = THREE.MathUtils.lerp(posArr[ix + 1], ty, lerpSpeed);
      posArr[ix + 2] = THREE.MathUtils.lerp(posArr[ix + 2], tz, lerpSpeed);

      colArr[ix] = THREE.MathUtils.lerp(colorScatter.r, colorCompiled.r, p);
      colArr[ix + 1] = THREE.MathUtils.lerp(colorScatter.g, colorCompiled.g, p);
      colArr[ix + 2] = THREE.MathUtils.lerp(colorScatter.b, colorCompiled.b, p);
    }
    geo.attributes.position.needsUpdate = true;
    geo.attributes.color.needsUpdate = true;

    pointsRef.current.rotation.y += delta * (0.08 + p * 0.15);

    // mouseRef holds normalized pointer position (-1 to 1); blend it in smoothly
    const targetTiltX = Math.sin(state.clock.elapsedTime * 0.15) * 0.15 + mouseRef.current.y * 0.35;
    const targetTiltY = mouseRef.current.x * 0.35;
    tilt.current.x = THREE.MathUtils.lerp(tilt.current.x, targetTiltX, Math.min(1, delta * 2.5));
    tilt.current.y = THREE.MathUtils.lerp(tilt.current.y, targetTiltY, Math.min(1, delta * 2.5));
    pointsRef.current.rotation.x = tilt.current.x;
    pointsRef.current.position.x = tilt.current.y * 0.6;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[current, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        vertexColors
        transparent
        opacity={0.9}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function CompilingCore({ progressRef }) {
  const mouseRef = useRef({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = (e.clientY / window.innerHeight) * 2 - 1;
    mouseRef.current = { x, y };
  };

  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.75]}
      onPointerMove={handlePointerMove}
    >
      <Shards progressRef={progressRef} mouseRef={mouseRef} />
    </Canvas>
  );
}
