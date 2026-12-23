import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Symbiote3DScene({ overdrive = false }) {
  const containerRef = useRef(null);
  const overdriveRef = useRef(overdrive);

  useEffect(() => {
    overdriveRef.current = overdrive;
  }, [overdrive]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer;
    let frameId;

    try {
      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x030306, 0.048);

      const camera = new THREE.PerspectiveCamera(
        50,
        window.innerWidth / window.innerHeight,
        0.1,
        100
      );
      camera.position.set(0, 0, 8.5);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      container.appendChild(renderer.domElement);

      // Cinematic Venom Lighting
      const ambient = new THREE.AmbientLight(0xdbeafe, 0.45);
      scene.add(ambient);

      const whiteRim = new THREE.DirectionalLight(0xffffff, 2.8);
      whiteRim.position.set(-4, 5, 4);
      scene.add(whiteRim);

      const crimsonLight = new THREE.PointLight(0xff1e42, 34, 24);
      crimsonLight.position.set(4.5, -2.5, 4.5);
      scene.add(crimsonLight);

      const cyanRim = new THREE.PointLight(0x38bdf8, 18, 24);
      cyanRim.position.set(-5, 3, -2);
      scene.add(cyanRim);

      // Symbiote Core Group
      const symGroup = new THREE.Group();
      symGroup.position.set(window.innerWidth < 960 ? 0.2 : 2.35, 0.1, -0.4);
      scene.add(symGroup);

      // High-subdivision sphere for organic morphing
      const blobGeo = new THREE.IcosahedronGeometry(1.75, 5);
      const basePositions = Float32Array.from(blobGeo.attributes.position.array);

      const blobMat = new THREE.MeshPhysicalMaterial({
        color: 0x07070c,
        emissive: 0x120309,
        emissiveIntensity: 0.7,
        metalness: 0.88,
        roughness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
      });
      const blobMesh = new THREE.Mesh(blobGeo, blobMat);
      symGroup.add(blobMesh);

      // Razor-sharp wireframe cage (Forged.build prismatic edge vibe)
      const cageGeo = new THREE.IcosahedronGeometry(2.25, 1);
      const cageMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        wireframe: true,
        transparent: true,
        opacity: 0.14,
      });
      const cageMesh = new THREE.Mesh(cageGeo, cageMat);
      symGroup.add(cageMesh);

      // 3D Writhing Symbiote Tendrils
      const tendrils = [];
      const tendrilMat = new THREE.MeshPhysicalMaterial({
        color: 0x09090f,
        emissive: 0xff1e42,
        emissiveIntensity: 0.22,
        metalness: 0.9,
        roughness: 0.15,
        clearcoat: 1.0,
      });

      const tendrilCount = 8;
      for (let i = 0; i < tendrilCount; i += 1) {
        const angle = (i / tendrilCount) * Math.PI * 2;
        const points = [];
        for (let p = 0; p < 5; p += 1) {
          const r = 1.4 + p * 0.55;
          points.push(
            new THREE.Vector3(
              Math.cos(angle + p * 0.25) * r,
              Math.sin(p * 0.9 + i) * 0.65,
              Math.sin(angle + p * 0.25) * r
            )
          );
        }
        const curve = new THREE.CatmullRomCurve3(points);
        const tubeGeo = new THREE.TubeGeometry(curve, 24, 0.045, 8, false);
        const tubeMesh = new THREE.Mesh(tubeGeo, tendrilMat);
        tendrils.push({ mesh: tubeMesh, baseAngle: angle, speed: 0.4 + i * 0.08 });
        symGroup.add(tubeMesh);
      }

      // 3D Symbiote Spores / Starfield
      const sporeCount = 950;
      const sporePos = new Float32Array(sporeCount * 3);
      const sporeColors = new Float32Array(sporeCount * 3);

      const cWhite = new THREE.Color(0xffffff);
      const cRed = new THREE.Color(0xff1e42);
      const cSlate = new THREE.Color(0x64748b);

      for (let i = 0; i < sporeCount; i += 1) {
        const i3 = i * 3;
        sporePos[i3] = (Math.random() - 0.5) * 30;
        sporePos[i3 + 1] = (Math.random() - 0.5) * 22;
        sporePos[i3 + 2] = (Math.random() - 0.5) * 20 - 4;

        const c = i % 5 === 0 ? cRed : i % 2 === 0 ? cWhite : cSlate;
        sporeColors[i3] = c.r;
        sporeColors[i3 + 1] = c.g;
        sporeColors[i3 + 2] = c.b;
      }

      const sporeGeo = new THREE.BufferGeometry();
      sporeGeo.setAttribute('position', new THREE.BufferAttribute(sporePos, 3));
      sporeGeo.setAttribute('color', new THREE.BufferAttribute(sporeColors, 3));

      const sporeMat = new THREE.PointsMaterial({
        size: 0.052,
        vertexColors: true,
        transparent: true,
        opacity: 0.78,
      });
      const spores = new THREE.Points(sporeGeo, sporeMat);
      scene.add(spores);

      // Pointer & Scroll state
      const targetPointer = { x: 0, y: 0 };
      const currentPointer = { x: 0, y: 0 };
      let scrollRatio = 0;

      const onPointerMove = (e) => {
        targetPointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
        targetPointer.y = -(e.clientY / window.innerHeight - 0.5) * 2;
      };

      const onScroll = () => {
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        scrollRatio = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      };

      const onResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onResize);

      const clock = new THREE.Clock();

      const animate = () => {
        frameId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        const boost = overdriveRef.current ? 2.2 : 1.0;

        currentPointer.x += (targetPointer.x - currentPointer.x) * 0.055;
        currentPointer.y += (targetPointer.y - currentPointer.y) * 0.055;

        // Organic vertex displacement for Venom symbiote blob
        const posAttr = blobGeo.attributes.position;
        const arr = posAttr.array;
        const amp = overdriveRef.current ? 0.28 : 0.17;
        for (let i = 0; i < arr.length; i += 3) {
          const bx = basePositions[i];
          const by = basePositions[i + 1];
          const bz = basePositions[i + 2];
          const wave =
            Math.sin(bx * 2.4 + t * 1.9 * boost) *
            Math.cos(by * 2.1 - t * 1.5 * boost) *
            Math.sin(bz * 2.3 + t * 1.7 * boost);
          const scale = 1 + wave * amp;
          arr[i] = bx * scale;
          arr[i + 1] = by * scale;
          arr[i + 2] = bz * scale;
        }
        posAttr.needsUpdate = true;
        blobGeo.computeVertexNormals();

        // Update overdrive emissive & light intensity
        crimsonLight.intensity = overdriveRef.current ? 56 : 34;
        tendrilMat.emissiveIntensity = overdriveRef.current ? 0.65 : 0.22;
        cageMat.opacity = overdriveRef.current ? 0.28 : 0.14;

        // Rotate symbiote & tendrils
        symGroup.rotation.y = t * 0.22 * boost + currentPointer.x * 0.55;
        symGroup.rotation.x = currentPointer.y * 0.35;

        cageMesh.rotation.y = -t * 0.35 * boost;
        cageMesh.rotation.z = t * 0.2 * boost;

        for (let i = 0; i < tendrils.length; i += 1) {
          const td = tendrils[i];
          td.mesh.rotation.y = td.baseAngle + Math.sin(t * td.speed * boost) * 0.45;
          td.mesh.rotation.z = Math.cos(t * td.speed * boost) * 0.3;
        }

        // Scroll parallax
        const baseX = window.innerWidth < 960 ? 0.2 : 2.35;
        symGroup.position.x = baseX - scrollRatio * 1.6;
        symGroup.position.y = 0.1 - scrollRatio * 1.8;
        symGroup.position.z = -0.4 - scrollRatio * 2.4;

        camera.position.x = currentPointer.x * 0.45;
        camera.position.y = currentPointer.y * 0.3 - scrollRatio * 1.1;
        camera.lookAt(0, -scrollRatio * 0.8, 0);

        spores.rotation.y = t * 0.025 * boost + currentPointer.x * 0.08;
        spores.rotation.x = currentPointer.y * 0.05;

        renderer.render(scene, camera);
      };

      animate();

      return () => {
        cancelAnimationFrame(frameId);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onResize);

        blobGeo.dispose();
        blobMat.dispose();
        cageGeo.dispose();
        cageMat.dispose();
        tendrilMat.dispose();
        tendrils.forEach((td) => td.mesh.geometry.dispose());
        sporeGeo.dispose();
        sporeMat.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      return undefined;
    }
  }, []);

  return <div ref={containerRef} className="webgl-bg" aria-hidden="true" />;
}
