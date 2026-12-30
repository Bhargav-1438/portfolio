import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export default function ThreeHeroCanvas({ onFallback }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // WebGL capability check before creating renderer
    let testCanvas;
    try {
      testCanvas = document.createElement('canvas');
      const gl =
        testCanvas.getContext('webgl2') ||
        testCanvas.getContext('webgl') ||
        testCanvas.getContext('experimental-webgl');
      if (!gl) {
        onFallback?.();
        return;
      }
    } catch {
      onFallback?.();
      return;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onFallback?.();
      return;
    }

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 460;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 50);
    camera.position.set(0, 0, 5.4);

    // Procedural studio reflections — zero external HDRI network fetch
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();

    // Crisp monochrome studio lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.22);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd4d4d8, 1.25);
    rimLight.position.set(-4, -3, -3);
    scene.add(rimLight);

    // Root monolith group for pointer parallax & scroll recession
    const monolithGroup = new THREE.Group();
    scene.add(monolithGroup);

    // 1. Brushed-silver TorusKnot core
    const coreGeo = new THREE.TorusKnotGeometry(0.72, 0.21, 180, 32);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0xd4d4d8,
      metalness: 0.92,
      roughness: 0.2,
      clearcoat: 0.75,
      clearcoatRoughness: 0.14,
      iridescence: 0.12,
      envMapIntensity: 1.15,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    monolithGroup.add(coreMesh);

    // 2. Geometric wireframe icosahedral cage
    const cageGeo = new THREE.IcosahedronGeometry(1.38, 1);
    const cageMat = new THREE.MeshStandardMaterial({
      color: 0x71717a,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
      metalness: 0.65,
      roughness: 0.4,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    monolithGroup.add(cageMesh);

    // 3. Subtle orbital hairline ring
    const ringGeo = new THREE.TorusGeometry(1.66, 0.005, 8, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xa1a1aa,
      transparent: true,
      opacity: 0.25,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.set(Math.PI * 0.34, Math.PI * 0.15, 0);
    monolithGroup.add(ringMesh);

    // 4. Instanced orbiting nodes along clean tilted rings (36 nodes = 1 draw call)
    const nodeCount = 36;
    const nodeGeo = new THREE.OctahedronGeometry(0.022, 0);
    const nodeMat = new THREE.MeshBasicMaterial({
      color: 0xe4e4e7,
      transparent: true,
      opacity: 0.8,
    });
    const nodesMesh = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const dummy = new THREE.Object3D();
    const orbitParams = Array.from({ length: nodeCount }, (_, i) => {
      const plane = i % 3;
      const angle = (i / nodeCount) * Math.PI * 2;
      const radius = 1.56 + (plane * 0.12);
      const tiltX = plane === 0 ? 0.55 : plane === 1 ? -0.45 : 0.15;
      const tiltZ = plane === 0 ? 0.2 : plane === 1 ? -0.35 : 0.65;
      return { angle, radius, tiltX, tiltZ, speed: 0.14 + plane * 0.04 };
    });
    monolithGroup.add(nodesMesh);

    // Pointer & scroll state
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointer.targetX = THREE.MathUtils.clamp(nx, -1, 1);
      pointer.targetY = THREE.MathUtils.clamp(ny, -1, 1);
    };
    const onPointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave);

    let scrollProgress = 0;
    const onScroll = () => {
      const vh = window.innerHeight || 900;
      scrollProgress = THREE.MathUtils.clamp(window.scrollY / vh, 0, 1);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ResizeObserver for crisp responsive sizing
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(entry.contentRect.width, 1);
      const h = Math.max(entry.contentRect.height, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Pause render loop when offscreen or tab hidden
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let rafId = null;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      if (!isVisible || !isTabVisible) {
        rafId = null;
        return;
      }
      rafId = requestAnimationFrame(renderFrame);

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      // Controlled axial rotation
      coreMesh.rotation.y += delta * 0.18;
      coreMesh.rotation.x += delta * 0.08;
      cageMesh.rotation.y -= delta * 0.07;
      cageMesh.rotation.z += delta * 0.04;
      ringMesh.rotation.z += delta * 0.05;

      // Smooth pointer parallax + scroll recession
      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;
      monolithGroup.rotation.y = pointer.x * 0.28;
      monolithGroup.rotation.x = -pointer.y * 0.2 + scrollProgress * 0.25;
      const scale = 1 - scrollProgress * 0.14;
      monolithGroup.scale.setScalar(scale);

      // Update instanced orbiting nodes
      for (let i = 0; i < nodeCount; i++) {
        const p = orbitParams[i];
        const a = p.angle + elapsed * p.speed;
        const x = Math.cos(a) * p.radius;
        const y = Math.sin(a) * p.radius * Math.sin(p.tiltX);
        const z = Math.sin(a) * p.radius * Math.cos(p.tiltX);
        dummy.position.set(
          x * Math.cos(p.tiltZ) - y * Math.sin(p.tiltZ),
          x * Math.sin(p.tiltZ) + y * Math.cos(p.tiltZ),
          z
        );
        dummy.rotation.set(elapsed * 0.5 + i, elapsed * 0.3, 0);
        dummy.updateMatrix();
        nodesMesh.setMatrixAt(i, dummy.matrix);
      }
      nodesMesh.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
    };

    const syncLoop = () => {
      if (isVisible && isTabVisible && rafId === null) {
        clock.getDelta(); // reset delta spike after pause
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        syncLoop();
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      syncLoop();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    syncLoop();

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      envRT.dispose();
      pmremGenerator.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onFallback]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative w-full h-[300px] sm:h-[360px] md:h-[460px] select-none"
    />
  );
}
