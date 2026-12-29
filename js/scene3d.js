import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';

/**
 * Live Three.js WebGL 3D Nusantara Archipelago Backdrop
 * Renders an animated undulating archipelago mountain/ocean mesh,
 * glowing kunang-kunang (fireflies), and rotating orbital Pusaka rings
 * that smoothly tint to match the centered 3D game cartridge.
 */
export function initScene3D(canvas) {
  if (!canvas) return { setAccent() {} };

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch {
    return { setAccent() {} };
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x05060a, 0.036);

  const camera = new THREE.PerspectiveCamera(
    50,
    window.innerWidth / window.innerHeight,
    0.1,
    120
  );
  camera.position.set(0, 4.2, 16);

  const targetAccent = new THREE.Color('#14b8a6');
  const currentAccent = new THREE.Color('#14b8a6');
  const goldColor = new THREE.Color('#f59e0b');

  // 1. Sculpted 3D Nusantara Archipelago Wave/Mountain Terrain Mesh
  const segX = 56;
  const segZ = 44;
  const terrainGeo = new THREE.PlaneGeometry(58, 44, segX, segZ);
  terrainGeo.rotateX(-Math.PI / 2);

  const posAttr = terrainGeo.attributes.position;
  const baseHeights = new Float32Array(posAttr.count);

  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i);
    // Volcanic ridges inspired by Mount Salak & archipelago horizons
    const ridge1 = Math.exp(-((x + 11) ** 2 + (z + 8) ** 2) / 68) * 5.2;
    const ridge2 = Math.exp(-((x - 13) ** 2 + (z + 10) ** 2) / 80) * 4.4;
    const ridge3 = Math.exp(-((x - 1) ** 2 + (z + 15) ** 2) / 110) * 3.8;
    const ripple = Math.sin(x * 0.28) * Math.cos(z * 0.24) * 0.55;
    baseHeights[i] = ridge1 + ridge2 + ridge3 + ripple - 4.4;
    posAttr.setY(i, baseHeights[i]);
  }
  terrainGeo.computeVertexNormals();

  const terrainWireMat = new THREE.MeshBasicMaterial({
    color: currentAccent.clone(),
    wireframe: true,
    transparent: true,
    opacity: 0.14
  });
  const terrainMesh = new THREE.Mesh(terrainGeo, terrainWireMat);
  terrainMesh.position.set(0, -1.2, -5);
  scene.add(terrainMesh);

  // Glowing Contour Vertices on the terrain
  const terrainDotsMat = new THREE.PointsMaterial({
    color: goldColor,
    size: 0.085,
    transparent: true,
    opacity: 0.34,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const terrainDots = new THREE.Points(terrainGeo, terrainDotsMat);
  terrainDots.position.copy(terrainMesh.position);
  scene.add(terrainDots);

  // 2. Orbital 3D Nusantara Pusaka Astrolabe Rings behind Hero Stage
  const orbitalGroup = new THREE.Group();
  orbitalGroup.position.set(0, 2.2, -7.5);
  scene.add(orbitalGroup);

  const ringMat1 = new THREE.MeshBasicMaterial({
    color: currentAccent.clone(),
    wireframe: true,
    transparent: true,
    opacity: 0.2
  });
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(6.8, 0.045, 12, 72), ringMat1);
  outerRing.rotation.x = Math.PI * 0.38;
  orbitalGroup.add(outerRing);

  const ringMat2 = new THREE.MeshBasicMaterial({
    color: goldColor.clone(),
    wireframe: true,
    transparent: true,
    opacity: 0.18
  });
  const innerRing = new THREE.Mesh(new THREE.TorusGeometry(4.6, 0.035, 10, 56), ringMat2);
  innerRing.rotation.x = -Math.PI * 0.32;
  innerRing.rotation.y = Math.PI * 0.2;
  orbitalGroup.add(innerRing);

  const coreMat = new THREE.MeshBasicMaterial({
    color: currentAccent.clone(),
    wireframe: true,
    transparent: true,
    opacity: 0.16
  });
  const crystalCore = new THREE.Mesh(new THREE.IcosahedronGeometry(2.1, 1), coreMat);
  orbitalGroup.add(crystalCore);

  // 3. Kunang-Kunang (Fireflies) & Archipelago Starfield Particles
  const fireflyCount = 340;
  const fireflyPos = new Float32Array(fireflyCount * 3);
  const fireflyColors = new Float32Array(fireflyCount * 3);
  const fireflySeeds = new Float32Array(fireflyCount);

  const palette = [
    new THREE.Color('#2dd4bf'),
    new THREE.Color('#fbbf24'),
    new THREE.Color('#f472b6'),
    new THREE.Color('#e2e8f0')
  ];

  for (let i = 0; i < fireflyCount; i++) {
    fireflyPos[i * 3] = (Math.random() - 0.5) * 44;
    fireflyPos[i * 3 + 1] = Math.random() * 18 - 4;
    fireflyPos[i * 3 + 2] = (Math.random() - 0.5) * 32 - 4;
    fireflySeeds[i] = Math.random() * Math.PI * 2;

    const c = palette[i % palette.length];
    fireflyColors[i * 3] = c.r;
    fireflyColors[i * 3 + 1] = c.g;
    fireflyColors[i * 3 + 2] = c.b;
  }

  const fireflyGeo = new THREE.BufferGeometry();
  fireflyGeo.setAttribute('position', new THREE.BufferAttribute(fireflyPos, 3));
  fireflyGeo.setAttribute('color', new THREE.BufferAttribute(fireflyColors, 3));

  const fireflyMat = new THREE.PointsMaterial({
    size: 0.14,
    vertexColors: true,
    transparent: true,
    opacity: 0.72,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const fireflies = new THREE.Points(fireflyGeo, fireflyMat);
  scene.add(fireflies);

  // Smooth mouse parallax tracking
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener(
    'pointermove',
    (e) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    },
    { passive: true }
  );

  // Resize handler
  const onResize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
  };
  window.addEventListener('resize', onResize, { passive: true });

  // Pause rendering when browser tab is hidden
  let paused = document.hidden;
  document.addEventListener('visibilitychange', () => {
    paused = document.hidden;
  });

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    if (paused) return;

    const t = clock.getElapsedTime();

    // Smooth accent interpolation
    currentAccent.lerp(targetAccent, 0.04);
    terrainWireMat.color.copy(currentAccent);
    ringMat1.color.copy(currentAccent);
    coreMat.color.copy(currentAccent);

    // Camera parallax spring
    pointer.x += (pointer.tx - pointer.x) * 0.045;
    pointer.y += (pointer.ty - pointer.y) * 0.045;
    camera.position.x = pointer.x * 2.1;
    camera.position.y = 4.2 - pointer.y * 1.15;
    camera.lookAt(0, 0.8, -6);

    if (!reducedMotion) {
      // Gentle wave motion across archipelago terrain
      const p = terrainGeo.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i);
        const z = p.getZ(i);
        const wave = Math.sin(x * 0.22 + t * 0.7) * Math.cos(z * 0.22 + t * 0.5) * 0.32;
        p.setY(i, baseHeights[i] + wave);
      }
      p.needsUpdate = true;

      // Rotate orbital rings
      outerRing.rotation.z = t * 0.14;
      innerRing.rotation.z = -t * 0.2;
      innerRing.rotation.x = -Math.PI * 0.32 + Math.sin(t * 0.4) * 0.15;
      crystalCore.rotation.y = t * 0.22;
      crystalCore.rotation.x = t * 0.13;

      // Drift kunang-kunang particles
      const fp = fireflyGeo.attributes.position;
      for (let i = 0; i < fireflyCount; i++) {
        const seed = fireflySeeds[i];
        const y = fp.getY(i) + Math.sin(t * 0.65 + seed) * 0.0045;
        fp.setY(i, y);
      }
      fp.needsUpdate = true;
      fireflies.rotation.y = t * 0.025;
    }

    renderer.render(scene, camera);
  }

  animate();

  return {
    setAccent(hex) {
      if (hex) targetAccent.set(hex);
    }
  };
}
