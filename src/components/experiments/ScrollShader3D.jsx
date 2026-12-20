import { useRef, useState, useEffect, useCallback } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform float uProgress;
  uniform vec2 uResolution;
  varying vec2 vUv;

  vec3 palette(float t) {
    vec3 a = vec3(0.05, 0.05, 0.08);
    vec3 b = vec3(0.5, 0.5, 0.5);
    vec3 c = vec3(1.0, 0.7, 0.4);
    vec3 d = vec3(0.8, 0.15, 0.34);
    return a + b * cos(6.28318 * (c * t + d));
  }

  void main() {
    vec2 uv = (vUv - 0.5) * 2.0;
    uv.x *= uResolution.x / uResolution.y;

    float dist = length(uv);
    float angle = atan(uv.y, uv.x);

    float warp = uProgress * 3.0;
    float wave = sin(dist * (8.0 + warp * 6.0) - uTime * 1.5 + angle * (2.0 + warp)) * 0.5 + 0.5;

    vec3 col = palette(wave + uProgress * 0.6 + uTime * 0.05);

    float rings = smoothstep(0.0, 1.0, sin(dist * 20.0 - uTime * 2.0 - warp * 4.0) * 0.5 + 0.5);
    col = mix(col, vec3(0.56, 0.89, 1.0), rings * 0.15 * uProgress);

    float vig = smoothstep(1.4, 0.2, dist);
    col *= vig;

    gl_FragColor = vec4(col, 1.0);
  }
`;

function ShaderPlane({ progressRef }) {
  const uniformsRef = useRef(null);
  if (uniformsRef.current === null) {
    uniformsRef.current = {
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uResolution: { value: new THREE.Vector2(1, 1) },
    };
  }
  const uniforms = uniformsRef.current;

  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime;
    // ease toward the live scroll progress so the warp feels fluid, not snappy
    uniforms.uProgress.value += (progressRef.current - uniforms.uProgress.value) * 0.08;
    uniforms.uResolution.value.set(state.size.width, state.size.height);
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial vertexShader={vertexShader} fragmentShader={fragmentShader} uniforms={uniforms} />
    </mesh>
  );
}

const MAX_SCROLL = 3000; // virtual scroll distance in px — not real page scroll
const TRACK_LABELS = [
  'scroll to warp the shader ↓',
  'keep going',
  'the pattern keeps unfolding',
  'you found the bottom',
];

export default function ScrollShader3D() {
  const progressRef = useRef(0);
  const scrollPos = useRef(0);
  const trackRef = useRef(null);
  const containerRef = useRef(null);
  const [percent, setPercent] = useState(0);

  const applyScroll = useCallback((deltaY) => {
    const next = Math.min(MAX_SCROLL, Math.max(0, scrollPos.current + deltaY));
    scrollPos.current = next;
    const p = next / MAX_SCROLL;
    progressRef.current = p;
    setPercent(Math.round(p * 100));
    if (trackRef.current) {
      trackRef.current.style.transform = `translateY(${-next}px)`;
    }
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onWheel = (e) => {
      e.preventDefault();
      applyScroll(e.deltaY);
    };

    let lastTouchY = null;
    const onTouchStart = (e) => {
      lastTouchY = e.touches[0].clientY;
    };
    const onTouchMove = (e) => {
      if (lastTouchY === null) return;
      e.preventDefault();
      const y = e.touches[0].clientY;
      applyScroll(lastTouchY - y);
      lastTouchY = y;
    };
    const onTouchEnd = () => {
      lastTouchY = null;
    };

    // passive: false is required so preventDefault actually stops the page behind from scrolling
    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd, { passive: true });

    // belt-and-suspenders: lock the page behind the modal while this is mounted
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      document.body.style.overflow = prevOverflow;
    };
  }, [applyScroll]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full bg-void overflow-hidden touch-none select-none"
    >
      <div className="absolute inset-0 pointer-events-none">
        <Canvas orthographic camera={{ position: [0, 0, 1], zoom: 1 }} gl={{ antialias: true }}>
          <ShaderPlane progressRef={progressRef} />
        </Canvas>
      </div>

      {/* purely visual scroll cues — position driven manually via transform, not native overflow */}
      <div ref={trackRef} className="absolute inset-x-0 top-0 will-change-transform pointer-events-none">
        {TRACK_LABELS.map((label, i) => (
          <div key={i} className="h-screen flex items-end justify-center pb-10">
            <span className="font-mono text-[10px] tracking-widest text-fog-bright/70 bg-void/40 backdrop-blur-sm px-3 py-1.5 rounded-full border border-steel">
              {label}
            </span>
          </div>
        ))}
      </div>

      <div className="absolute top-4 right-4 font-mono text-[10px] tracking-widest text-circuit bg-void/60 backdrop-blur-sm px-3 py-1.5 rounded-full border border-steel pointer-events-none">
        SCROLL {percent}%
      </div>
      <div className="absolute bottom-4 left-4 font-mono text-[10px] tracking-widest text-fog/60 pointer-events-none">
        trackpad / wheel / touch-drag
      </div>
    </div>
  );
}