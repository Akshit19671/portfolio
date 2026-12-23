import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function GlassMark3D({ docked = false }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    let renderer;
    let raf;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 50);
      camera.position.set(0, 0, 5.2);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(el.clientWidth || 260, el.clientHeight || 260);
      el.appendChild(renderer.domElement);

      const ambient = new THREE.AmbientLight(0xffffff, 0.8);
      scene.add(ambient);

      const cyanLight = new THREE.PointLight(0x39d5ff, 22, 16);
      cyanLight.position.set(3, 3, 4);
      scene.add(cyanLight);

      const magentaLight = new THREE.PointLight(0xff4fa3, 22, 16);
      magentaLight.position.set(-3, -2, 3);
      scene.add(magentaLight);

      // Geometric beveled "A" shape in 3D
      const shape = new THREE.Shape();
      shape.moveTo(0, 1.35);
      shape.lineTo(1.1, -1.2);
      shape.lineTo(0.62, -1.2);
      shape.lineTo(0.36, -0.55);
      shape.lineTo(-0.36, -0.55);
      shape.lineTo(-0.62, -1.2);
      shape.lineTo(-1.1, -1.2);
      shape.closePath();

      const hole = new THREE.Path();
      hole.moveTo(0, 0.45);
      hole.lineTo(0.22, -0.18);
      hole.lineTo(-0.22, -0.18);
      hole.closePath();
      shape.holes.push(hole);

      const geo = new THREE.ExtrudeGeometry(shape, {
        depth: 0.42,
        bevelEnabled: true,
        bevelThickness: 0.08,
        bevelSize: 0.06,
        bevelSegments: 3,
      });
      geo.center();

      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0xe2e8f0,
        metalness: 0.15,
        roughness: 0.08,
        transmission: 0.72,
        thickness: 1.2,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        transparent: true,
        opacity: 0.88,
      });

      const wireMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        wireframe: true,
        transparent: true,
        opacity: 0.28,
      });

      const group = new THREE.Group();
      group.add(new THREE.Mesh(geo, glassMat));
      group.add(new THREE.Mesh(geo, wireMat));
      scene.add(group);

      const pointer = { x: 0, y: 0 };
      const onMove = (e) => {
        pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
        pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener('pointermove', onMove, { passive: true });

      const clock = new THREE.Clock();
      const animate = () => {
        raf = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        group.rotation.y = Math.sin(t * 0.7) * 0.35 + pointer.x * 0.45;
        group.rotation.x = Math.cos(t * 0.5) * 0.15 + pointer.y * 0.25;
        renderer.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener('pointermove', onMove);
        geo.dispose();
        glassMat.dispose();
        wireMat.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === el) {
          el.removeChild(renderer.domElement);
        }
      };
    } catch {
      return undefined;
    }
  }, []);

  return (
    <div
      ref={mountRef}
      className={`glass-mark-3d ${docked ? 'is-docked' : ''}`}
      aria-hidden="true"
    />
  );
}
