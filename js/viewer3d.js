/* Visualizador 3D interativo — carregado sob demanda (só ao abrir a obra com 3D).
   Se assets/modelo.glb existir, ele é usado; senão, uma escultura provisória
   feita de primitivas (fácil de substituir). Three.js via CDN (importmap). */
export async function initViewer3d(container, modelPath) {
  const THREE = await import("three");
  const { OrbitControls } = await import("three/addons/controls/OrbitControls.js");
  const { RoomEnvironment } = await import("three/addons/environments/RoomEnvironment.js");
  const { GLTFLoader } = await import("three/addons/loaders/GLTFLoader.js");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  container.innerHTML = "";
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);
  renderer.domElement.setAttribute("aria-label", "Modelo 3D interativo");
  renderer.domElement.setAttribute("role", "img");

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(3, 5, 4); key.castShadow = true; key.shadow.mapSize.set(1024, 1024);
  scene.add(key, new THREE.AmbientLight(0xffffff, 0.35));
  const rim = new THREE.DirectionalLight(0xd98a4a, 1.2);
  rim.position.set(-4, 2, -3); scene.add(rim);

  const group = new THREE.Group(); scene.add(group);
  const bronze = new THREE.MeshPhysicalMaterial({ color: 0xb07a45, metalness: 0.85, roughness: 0.35 });
  const clay = new THREE.MeshStandardMaterial({ color: 0xcfc4b2, roughness: 0.9 });
  const stone = new THREE.MeshStandardMaterial({ color: 0x3d342b, roughness: 0.95 });

  function placeholderSculpture() {
    const head = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), bronze);
    head.position.y = 1.55; head.scale.y = 1.08;
    const earGeo = new THREE.ConeGeometry(0.34, 0.85, 4);
    const earL = new THREE.Mesh(earGeo, clay); earL.position.set(-0.62, 2.55, 0); earL.rotation.z = 0.35;
    const earR = new THREE.Mesh(earGeo, clay); earR.position.set(0.62, 2.55, 0); earR.rotation.z = -0.35;
    const muzzle = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.9, 24), clay);
    muzzle.rotation.x = Math.PI / 2; muzzle.position.set(0, 1.38, 1.05);
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.4, 0.5, 48), stone);
    pedestal.position.y = 0.25;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.045, 16, 80), bronze);
    ring.rotation.x = Math.PI / 2.4; ring.position.y = 1.5;
    [head, earL, earR, muzzle, pedestal, ring].forEach((m) => { m.castShadow = true; m.receiveShadow = true; group.add(m); });
  }

  async function tryLoadModel() {
    if (!modelPath) return false;
    try {
      const head = await fetch(modelPath, { method: "HEAD" });
      if (!head.ok) return false;
      const gltf = await new GLTFLoader().loadAsync(modelPath);
      const model = gltf.scene;
      model.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      const box = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      model.position.sub(center); model.position.y += size.y / 2;
      group.add(model);
      return true;
    } catch (e) { return false; }
  }

  if (!(await tryLoadModel())) placeholderSculpture();

  const box = new THREE.Box3().setFromObject(group);
  const size = box.getSize(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z) || 3;
  camera.position.set(maxDim * 1.1, maxDim * 0.75, maxDim * 1.7);
  camera.lookAt(0, size.y / 2 || 1, 0);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = !reduced;
  controls.enablePan = false;
  controls.minDistance = maxDim * 0.8; controls.maxDistance = maxDim * 4;
  controls.maxPolarAngle = Math.PI * 0.55;
  controls.target.set(0, (size.y / 2) || 1, 0);
  if (!reduced) controls.autoRotate = true, controls.autoRotateSpeed = 0.9;
  controls.addEventListener("start", () => { controls.autoRotate = false; });

  function resize() {
    const w = container.clientWidth || 600, h = container.clientHeight || 400;
    camera.aspect = w / h; camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }
  const ro = new ResizeObserver(resize); ro.observe(container); resize();

  let visible = true;
  const io = new IntersectionObserver((en) => { visible = en[0].isIntersecting; });
  io.observe(container);
  renderer.setAnimationLoop(() => {
    if (!visible) return;
    controls.update();
    renderer.render(scene, camera);
  });
  if (reduced) renderer.render(scene, camera);

  return function cleanup() {
    renderer.setAnimationLoop(null);
    ro.disconnect(); io.disconnect(); controls.dispose();
    scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
    });
    pmrem.dispose(); renderer.dispose();
    container.innerHTML = "";
  };
}
