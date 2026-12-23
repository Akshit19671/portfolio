import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Space3DBackground({ theme }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer;
    let frameId;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        55,
        window.innerWidth / window.innerHeight,
        0.1,
        100
      );
      camera.position.set(0, 0, 8);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      container.appendChild(renderer.domElement);

      const isLight = theme === 'light';

      // Lighting
      const ambientLight = new THREE.AmbientLight(
        isLight ? 0xffffff : 0xc7d2fe,
        isLight ? 1.1 : 0.7
      );
      scene.add(ambientLight);

      const keyLight = new THREE.PointLight(0x22d3ee, isLight ? 18 : 26, 25);
      keyLight.position.set(5, 4, 5);
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(0xa855f7, isLight ? 14 : 22, 25);
      rimLight.position.set(-5, -3, 3);
      scene.add(rimLight);

      // 3D Sculptural Core Group
      const coreGroup = new THREE.Group();
      coreGroup.position.set(2.4, 0.2, -0.5);
      scene.add(coreGroup);

      // Inner faceted crystal
      const innerGeo = new THREE.IcosahedronGeometry(1.35, 0);
      const innerMat = new THREE.MeshStandardMaterial({
        color: isLight ? 0x4f46e5 : 0x312e81,
        emissive: isLight ? 0x3730a3 : 0x4f46e5,
        emissiveIntensity: isLight ? 0.35 : 0.65,
        roughness: 0.22,
        metalness: 0.85,
        flatShading: true,
      });
      const innerMesh = new THREE.Mesh(innerGeo, innerMat);
      coreGroup.add(innerMesh);

      // Outer wireframe geodesic shell
      const wireGeo = new THREE.IcosahedronGeometry(1.85, 1);
      const wireMat = new THREE.MeshBasicMaterial({
        color: isLight ? 0x0891b2 : 0x22d3ee,
        wireframe: true,
        transparent: true,
        opacity: isLight ? 0.35 : 0.42,
      });
      const wireMesh = new THREE.Mesh(wireGeo, wireMat);
      coreGroup.add(wireMesh);

      // Orbital Ring 1
      const ring1Geo = new THREE.TorusGeometry(2.55, 0.025, 16, 100);
      const ring1Mat = new THREE.MeshBasicMaterial({
        color: isLight ? 0x4f46e5 : 0x818cf8,
        transparent: true,
        opacity: isLight ? 0.45 : 0.55,
      });
      const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
      ring1.rotation.x = Math.PI * 0.38;
      ring1.rotation.y = Math.PI * 0.15;
      coreGroup.add(ring1);

      // Orbital Ring 2
      const ring2Geo = new THREE.TorusGeometry(3.1, 0.018, 16, 100);
      const ring2Mat = new THREE.MeshBasicMaterial({
        color: isLight ? 0x9333ea : 0xc084fc,
        transparent: true,
        opacity: isLight ? 0.35 : 0.42,
      });
      const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
      ring2.rotation.x = -Math.PI * 0.32;
      ring2.rotation.y = -Math.PI * 0.25;
      coreGroup.add(ring2);

      // Orbiting 3D satellites
      const satellites = [];
      const satGeo = new THREE.OctahedronGeometry(0.11, 0);
      const satMat = new THREE.MeshStandardMaterial({
        color: 0x22d3ee,
        emissive: 0x22d3ee,
        emissiveIntensity: 0.8,
        metalness: 0.6,
        roughness: 0.2,
      });

      for (let i = 0; i < 6; i += 1) {
        const sat = new THREE.Mesh(satGeo, satMat);
        satellites.push({
          mesh: sat,
          angle: (i / 6) * Math.PI * 2,
          radius: 2.55 + (i % 2) * 0.55,
          speed: 0.35 + i * 0.06,
          yTilt: (i % 3 - 1) * 0.6,
        });
        coreGroup.add(sat);
      }

      // 3D Starfield / Particle Constellation
      const particleCount = 850;
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);

      const palette = isLight
        ? [
            new THREE.Color(0x4f46e5),
            new THREE.Color(0x0891b2),
            new THREE.Color(0x9333ea),
          ]
        : [
            new THREE.Color(0x818cf8),
            new THREE.Color(0x22d3ee),
            new THREE.Color(0xc084fc),
          ];

      for (let i = 0; i < particleCount; i += 1) {
        const i3 = i * 3;
        positions[i3] = (Math.random() - 0.5) * 28;
        positions[i3 + 1] = (Math.random() - 0.5) * 22;
        positions[i3 + 2] = (Math.random() - 0.5) * 18 - 4;

        const c = palette[i % palette.length];
        colors[i3] = c.r;
        colors[i3 + 1] = c.g;
        colors[i3 + 2] = c.b;
      }

      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute(
        'position',
        new THREE.BufferAttribute(positions, 3)
      );
      particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const particleMat = new THREE.PointsMaterial({
        size: isLight ? 0.065 : 0.055,
        vertexColors: true,
        transparent: true,
        opacity: isLight ? 0.55 : 0.78,
      });

      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

      // Mouse & Scroll state
      const targetPointer = { x: 0, y: 0 };
      const currentPointer = { x: 0, y: 0 };
      let scrollRatio = 0;

      const handlePointerMove = (e) => {
        targetPointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
        targetPointer.y = -(e.clientY / window.innerHeight - 0.5) * 2;
      };

      const handleScroll = () => {
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        scrollRatio = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      };

      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      window.addEventListener('pointermove', handlePointerMove, {
        passive: true,
      });
      window.addEventListener('scroll', handleScroll, { passive: true });
      window.addEventListener('resize', handleResize);

      const clock = new THREE.Clock();

      const animate = () => {
        frameId = requestAnimationFrame(animate);
        const elapsed = clock.getElapsedTime();

        // Smooth pointer interpolation
        currentPointer.x += (targetPointer.x - currentPointer.x) * 0.05;
        currentPointer.y += (targetPointer.y - currentPointer.y) * 0.05;

        // Rotate core & wireframe
        innerMesh.rotation.x = elapsed * 0.22 + currentPointer.y * 0.35;
        innerMesh.rotation.y = elapsed * 0.32 + currentPointer.x * 0.45;

        wireMesh.rotation.x = -elapsed * 0.14 + currentPointer.y * 0.25;
        wireMesh.rotation.y = -elapsed * 0.2 + currentPointer.x * 0.3;

        ring1.rotation.z = elapsed * 0.25;
        ring2.rotation.z = -elapsed * 0.18;

        // Update satellites
        for (const sat of satellites) {
          const a = sat.angle + elapsed * sat.speed;
          sat.mesh.position.set(
            Math.cos(a) * sat.radius,
            Math.sin(a) * sat.radius * 0.45 * sat.yTilt,
            Math.sin(a) * sat.radius
          );
          sat.mesh.rotation.x = elapsed * 1.2;
          sat.mesh.rotation.y = elapsed * 1.5;
        }

        // Scroll-driven 3D camera & core positioning
        coreGroup.position.y = 0.2 - scrollRatio * 2.2;
        coreGroup.position.x =
          (window.innerWidth < 960 ? 0.2 : 2.4) - scrollRatio * 1.4;
        coreGroup.position.z = -0.5 - scrollRatio * 2.0;

        camera.position.x = currentPointer.x * 0.45;
        camera.position.y = currentPointer.y * 0.35 - scrollRatio * 1.2;
        camera.lookAt(0, -scrollRatio * 1.0, 0);

        // Gentle drift of particle field
        particles.rotation.y = elapsed * 0.02 + currentPointer.x * 0.08;
        particles.rotation.x = currentPointer.y * 0.05;

        renderer.render(scene, camera);
      };

      animate();

      return () => {
        cancelAnimationFrame(frameId);
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('resize', handleResize);

        innerGeo.dispose();
        innerMat.dispose();
        wireGeo.dispose();
        wireMat.dispose();
        ring1Geo.dispose();
        ring1Mat.dispose();
        ring2Geo.dispose();
        ring2Mat.dispose();
        satGeo.dispose();
        satMat.dispose();
        particleGeo.dispose();
        particleMat.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      return undefined;
    }
  }, [theme]);

  return <div ref={containerRef} className="webgl-bg" aria-hidden="true" />;
}
