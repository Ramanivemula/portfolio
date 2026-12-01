import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Scene3D() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050816, 0.042);

    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
    camera.position.set(0, 0.5, 10);

    // Lighting for 3D crystalline meshes
    const ambientLight = new THREE.AmbientLight(0x94a3b8, 0.9);
    scene.add(ambientLight);

    const cyanLight = new THREE.PointLight(0x22d3ee, 5, 30);
    cyanLight.position.set(6, 5, 6);
    scene.add(cyanLight);

    const indigoLight = new THREE.PointLight(0x818cf8, 4.5, 30);
    indigoLight.position.set(-6, -3, 5);
    scene.add(indigoLight);

    // 1. Hero Geodesic Core + Tri-Orbital Rings
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    const icoGeo = new THREE.IcosahedronGeometry(1.75, 1);
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const icoMesh = new THREE.Mesh(icoGeo, icoMat);
    coreGroup.add(icoMesh);

    const innerGeo = new THREE.OctahedronGeometry(0.95, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      emissive: 0x312e81,
      emissiveIntensity: 0.85,
      metalness: 0.8,
      roughness: 0.18,
      transparent: true,
      opacity: 0.72,
      flatShading: true,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerMesh);

    const rings = [];
    const ringConfigs = [
      { radius: 2.35, tube: 0.016, color: 0x38bdf8, opacity: 0.34, rx: Math.PI / 3, ry: Math.PI / 6 },
      { radius: 2.85, tube: 0.013, color: 0x818cf8, opacity: 0.26, rx: -Math.PI / 2.6, ry: -Math.PI / 5 },
      { radius: 3.35, tube: 0.01, color: 0x34d399, opacity: 0.18, rx: Math.PI / 5, ry: Math.PI / 2.3 },
    ];
    ringConfigs.forEach((cfg) => {
      const geo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 16, 120);
      const mat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.x = cfg.rx;
      mesh.rotation.y = cfg.ry;
      coreGroup.add(mesh);
      rings.push({ mesh, geo, mat, baseOpacity: cfg.opacity });
    });

    // Orbiting energy satellites
    const satellites = [];
    const satGeo = new THREE.SphereGeometry(0.06, 14, 14);
    const satColors = [0x22d3ee, 0x818cf8, 0x34d399, 0xf472b6];
    satColors.forEach((col, i) => {
      const mat = new THREE.MeshBasicMaterial({ color: col });
      const mesh = new THREE.Mesh(satGeo, mat);
      coreGroup.add(mesh);
      satellites.push({
        mesh,
        mat,
        radius: 2.25 + i * 0.34,
        speed: 0.65 + i * 0.2,
        offset: (i * Math.PI * 2) / satColors.length,
      });
    });

    // 2. Animated 3D Cyber-Wave Particle Floor (visible throughout scroll)
    const waveCols = 52;
    const waveRows = 30;
    const waveCount = waveCols * waveRows;
    const wavePositions = new Float32Array(waveCount * 3);
    const waveColors = new Float32Array(waveCount * 3);

    const cCyan = new THREE.Color(0x22d3ee);
    const cIndigo = new THREE.Color(0x818cf8);
    const waveGroup = new THREE.Group();
    waveGroup.position.set(0, -3.2, -2);
    waveGroup.rotation.x = -0.18;
    scene.add(waveGroup);

    let ptr = 0;
    for (let ix = 0; ix < waveCols; ix++) {
      for (let iz = 0; iz < waveRows; iz++) {
        const x = (ix - waveCols / 2) * 0.58;
        const z = (iz - waveRows / 2) * 0.58;
        wavePositions[ptr * 3] = x;
        wavePositions[ptr * 3 + 1] = 0;
        wavePositions[ptr * 3 + 2] = z;

        const blend = ix / waveCols;
        const color = cCyan.clone().lerp(cIndigo, blend);
        waveColors[ptr * 3] = color.r;
        waveColors[ptr * 3 + 1] = color.g;
        waveColors[ptr * 3 + 2] = color.b;
        ptr++;
      }
    }

    const waveGeo = new THREE.BufferGeometry();
    waveGeo.setAttribute("position", new THREE.BufferAttribute(wavePositions, 3));
    waveGeo.setAttribute("color", new THREE.BufferAttribute(waveColors, 3));

    const waveMat = new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0.58,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const wavePoints = new THREE.Points(waveGeo, waveMat);
    waveGroup.add(wavePoints);

    // 3. Floating Ambient 3D Polyhedra across depth
    const floaters = [];
    const floaterGeos = [
      new THREE.TetrahedronGeometry(0.36, 0),
      new THREE.OctahedronGeometry(0.32, 0),
      new THREE.IcosahedronGeometry(0.28, 0),
    ];
    const floaterSpecs = [
      { x: -5.4, y: 2.6, z: -2.5, color: 0x22d3ee, speed: 0.42 },
      { x: -4.2, y: -1.4, z: -4.0, color: 0x818cf8, speed: 0.35 },
      { x: 5.5, y: 3.1, z: -3.5, color: 0x34d399, speed: 0.38 },
      { x: 4.8, y: -2.0, z: -5.0, color: 0x38bdf8, speed: 0.45 },
      { x: -1.5, y: 3.5, z: -6.0, color: 0x818cf8, speed: 0.3 },
      { x: 1.8, y: -2.4, z: -4.5, color: 0x22d3ee, speed: 0.5 },
    ];
    floaterSpecs.forEach((spec, idx) => {
      const mat = new THREE.MeshBasicMaterial({
        color: spec.color,
        wireframe: true,
        transparent: true,
        opacity: 0.28,
      });
      const mesh = new THREE.Mesh(floaterGeos[idx % floaterGeos.length], mat);
      mesh.position.set(spec.x, spec.y, spec.z);
      scene.add(mesh);
      floaters.push({ mesh, mat, baseY: spec.y, speed: spec.speed, phase: idx * 1.3 });
    });

    // 4. Deep Starfield Constellation
    const starCount = 620;
    const starPos = new Float32Array(starCount * 3);
    const starCol = new Float32Array(starCount * 3);
    const starPalette = [
      new THREE.Color(0x22d3ee),
      new THREE.Color(0x818cf8),
      new THREE.Color(0xe2e8f0),
    ];

    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 30;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 22;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 20 - 4;
      const c = starPalette[i % starPalette.length];
      starCol[i * 3] = c.r;
      starCol[i * 3 + 1] = c.g;
      starCol[i * 3 + 2] = c.b;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute("color", new THREE.BufferAttribute(starCol, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const updateLayout = (w) => {
      if (w < 768) {
        coreGroup.position.set(0, 1.5, -1.8);
        coreGroup.scale.setScalar(0.66);
      } else {
        coreGroup.position.set(0.6, 0.3, -1.0);
        coreGroup.scale.setScalar(0.95);
      }
    };
    updateLayout(width);

    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let scrollProgress = 0;

    const handlePointerMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollProgress = window.scrollY / maxScroll;
    };

    const handleResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      updateLayout(w);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    handleScroll();

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        target.x += (pointer.x - target.x) * 0.05;
        target.y += (pointer.y - target.y) * 0.05;

        // Core rotation + smooth scroll-driven drift
        icoMesh.rotation.y = elapsed * 0.2 + target.x * 0.55 + scrollProgress * 2.8;
        icoMesh.rotation.x = elapsed * 0.14 + target.y * 0.45;
        innerMesh.rotation.y = -elapsed * 0.36;
        innerMesh.rotation.z = elapsed * 0.22;

        rings.forEach((r, idx) => {
          r.mesh.rotation.z = elapsed * (0.2 + idx * 0.06) * (idx % 2 === 0 ? 1 : -1);
          r.mesh.rotation.x += 0.0012 * (idx + 1);
        });

        satellites.forEach((sat, idx) => {
          const angle = elapsed * sat.speed + sat.offset;
          sat.mesh.position.set(
            Math.cos(angle) * sat.radius,
            Math.sin(angle * 1.3) * (0.55 + idx * 0.2),
            Math.sin(angle) * sat.radius
          );
        });

        // Animate 3D cyber-wave floor
        const posAttr = waveGeo.attributes.position;
        let idx = 0;
        for (let ix = 0; ix < waveCols; ix++) {
          for (let iz = 0; iz < waveRows; iz++) {
            const y =
              Math.sin((ix + elapsed * 1.8) * 0.26) * 0.42 +
              Math.cos((iz + elapsed * 1.4) * 0.3) * 0.36;
            posAttr.setY(idx, y);
            idx++;
          }
        }
        posAttr.needsUpdate = true;
        waveGroup.rotation.y = target.x * 0.12 + scrollProgress * 0.35;

        // Animate floating polyhedra
        floaters.forEach((f) => {
          f.mesh.rotation.x = elapsed * f.speed;
          f.mesh.rotation.y = elapsed * f.speed * 1.25;
          f.mesh.position.y =
            f.baseY + Math.sin(elapsed * 0.9 + f.phase) * 0.35 + scrollProgress * 1.4;
        });

        // Starfield parallax
        stars.rotation.y = elapsed * 0.025 + target.x * 0.09;
        stars.rotation.x = target.y * 0.06 - scrollProgress * 0.35;

        // Camera glides subtly with pointer & scroll
        camera.position.x = target.x * 0.55;
        camera.position.y = 0.5 + target.y * 0.4 - scrollProgress * 1.1;
        camera.lookAt(0, -scrollProgress * 0.5, -1);

        // Keep core gently visible at reduced opacity when scrolling down
        const heroOpacity = Math.max(0.24, 1 - scrollProgress * 1.2);
        icoMat.opacity = 0.24 * heroOpacity;
        innerMat.opacity = 0.72 * heroOpacity;
        rings.forEach((r) => {
          r.mat.opacity = r.baseOpacity * heroOpacity;
        });
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);

      icoGeo.dispose();
      icoMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      rings.forEach((r) => {
        r.geo.dispose();
        r.mat.dispose();
      });
      satGeo.dispose();
      satellites.forEach((s) => s.mat.dispose());
      waveGeo.dispose();
      waveMat.dispose();
      floaterGeos.forEach((g) => g.dispose());
      floaters.forEach((f) => f.mat.dispose());
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    />
  );
}
