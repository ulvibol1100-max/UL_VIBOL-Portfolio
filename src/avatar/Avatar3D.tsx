import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { createAvatar } from './createAvatar';

function Avatar() {
  const gl = useThree((s) => s.gl);
  const avatar = useMemo(() => createAvatar(), []);
  const look = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Listen on the whole window, measured from the avatar's face.
    const move = (e: PointerEvent) => {
      const r = gl.domElement.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height * 0.32;
      look.current.x = (e.clientX - cx) / (window.innerWidth / 2);
      look.current.y = -(e.clientY - cy) / (window.innerHeight / 2);
    };
    const reset = () => {
      look.current.x = 0;
      look.current.y = 0;
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerdown', move);
    document.documentElement.addEventListener('pointerleave', reset);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', move);
      document.documentElement.removeEventListener('pointerleave', reset);
    };
  }, [gl]);

  useFrame((state, delta) =>
    avatar.update(look.current, state.clock.elapsedTime, Math.min(delta, 0.05)),
  );

  return <primitive object={avatar.object} />;
}

/** Fills its parent, so give the parent a height. Background is transparent. */
export default function Avatar3D({ className }: { className?: string }) {
  return (
    <div
      className={className}
      style={{ width: '100%', height: '100%' }}
      role="img"
      aria-label="3D cartoon avatar of Vibol Ul"
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 8.7], fov: 28 }}
        gl={{ alpha: true, antialias: true }}
      >
        <hemisphereLight args={['#ffffff', '#8a7a78', 1.7]} />
        <directionalLight position={[1, 2, 6]} intensity={1.2} color="#fff6f0" />
        <directionalLight position={[-4, 2, -2]} intensity={1.4} color="#8B7CFF" />
        <directionalLight position={[4, 0.5, -2]} intensity={1} color="#6EE7F9" />
        <Avatar />
      </Canvas>
    </div>
  );
}
