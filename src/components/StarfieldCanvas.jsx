import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function StarfieldCanvas({ accentColor = '#ffffff', mode = 'strand' }) {
  const containerRef = useRef(null);
  const accentRef = useRef(accentColor);
  const modeRef = useRef(mode);

  useEffect(() => {
    accentRef.current = accentColor;
    modeRef.current = mode;
  }, [accentColor, mode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer;
    let raf;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        55,
        window.innerWidth / window.innerHeight,
        0.1,
        120
      );
      camera.position.set(0, 0, 12);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      container.appendChild(renderer.domElement);

      // Deep-space starfield
      const count = 1100;
      const pos = new Float32Array(count * 3);
      const col = new Float32Array(count * 3);

      const white = new THREE.Color(0xffffff);
      const cyan = new THREE.Color(0x39d5ff);
      const magenta = new THREE.Color(0xff4fa3);
      const dim = new THREE.Color(0x64748b);

      for (let i = 0; i < count; i += 1) {
        const i3 = i * 3;
        pos[i3] = (Math.random() - 0.5) * 42;
        pos[i3 + 1] = (Math.random() - 0.5) * 32;
        pos[i3 + 2] = (Math.random() - 0.5) * 28 - 4;

        const c =
          i % 19 === 0
            ? cyan
            : i % 23 === 0
              ? magenta
              : i % 3 === 0
                ? white
                : dim;
        col[i3] = c.r;
        col[i3 + 1] = c.g;
        col[i3 + 2] = c.b;
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3));

      const mat = new THREE.PointsMaterial({
        size: 0.055,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
      });

      const stars = new THREE.Points(geo, mat);
      scene.add(stars);

      const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
      const onMove = (e) => {
        pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
        pointer.ty = -(e.clientY / window.innerHeight - 0.5) * 2;
      };
      const onResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      window.addEventListener('pointermove', onMove, { passive: true });
      window.addEventListener('resize', onResize);

      const clock = new THREE.Clock();

      const animate = () => {
        raf = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        pointer.x += (pointer.tx - pointer.x) * 0.04;
        pointer.y += (pointer.ty - pointer.y) * 0.04;

        const speed = modeRef.current === 'detail' ? 0.03 : 0.015;
        stars.rotation.y = t * speed + pointer.x * 0.06;
        stars.rotation.x = pointer.y * 0.04;

        camera.position.x = pointer.x * 0.4;
        camera.position.y = pointer.y * 0.3;
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
      };

      animate();

      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('resize', onResize);
        geo.dispose();
        mat.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      return undefined;
    }
  }, []);

  return <div ref={containerRef} className="starfield-bg" aria-hidden="true" />;
}
