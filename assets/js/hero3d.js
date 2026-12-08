
import * as THREE from
  "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

// ==============================
// SCENE
// ==============================

const container = document.getElementById("hero3d");

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  42,
  container.clientWidth / container.clientHeight,
  0.1,
  100
);

camera.position.set(0, 0, 10);

const renderer = new THREE.WebGLRenderer({
  alpha: true,
  antialias: true
});

renderer.setSize(
  container.clientWidth,
  container.clientHeight
);

renderer.setPixelRatio(
  Math.min(window.devicePixelRatio, 2)
);

renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

renderer.outputColorSpace = THREE.SRGBColorSpace;

renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;

container.appendChild(renderer.domElement);

// ==============================
// LIGHTING
// ==============================

scene.add(
  new THREE.AmbientLight(0xffffff, 1.1)
);

const mainLight = new THREE.DirectionalLight(
  0xffffff,
  3
);

mainLight.position.set(-3, 5, 6);
scene.add(mainLight);

const orangeLight = new THREE.PointLight(
  0xff762b,
  65,
  15
);

orangeLight.position.set(2, 2, 2);
scene.add(orangeLight);

// ==============================
// 3D CUBES
// ==============================

const cubes = [];

const cubeMaterial = new THREE.MeshStandardMaterial({
  color: 0x354b61,
  metalness: 0.45,
  roughness: 0.48
});

const cubeMaterial2 = new THREE.MeshStandardMaterial({
  color: 0x573526,
  metalness: 0.4,
  roughness: 0.55
});

function createCube(size, x, y, z, material) {

  const geometry = new THREE.BoxGeometry(
    size,
    size,
    size
  );

  const cube = new THREE.Mesh(
    geometry,
    material
  );

  cube.position.set(x, y, z);

  cube.rotation.set(
    Math.random() * 0.5,
    Math.random() * 0.5,
    Math.random() * 0.5
  );

  cube.castShadow = true;
  cube.receiveShadow = true;

  cube.userData = {
    baseX: x,
    baseY: y,
    baseZ: z,
    speed: 0.5 + Math.random() * 0.5,
    phase: Math.random() * Math.PI * 2
  };

  scene.add(cube);
  cubes.push(cube);

  return cube;
}

// Main floating cubes

createCube(1.7, -2.1, 1.5, -0.8, cubeMaterial);

createCube(2.0, 0.2, 0.1, 0.3, cubeMaterial2);

createCube(1.5, 1.8, -1.4, -0.4, cubeMaterial);

createCube(1.1, -1.2, -2.1, 0.5, cubeMaterial2);

// ==============================
// GLOWING SPHERE
// ==============================

const sphereGeometry = new THREE.SphereGeometry(
  0.22,
  32,
  32
);

const sphereMaterial = new THREE.MeshStandardMaterial({
  color: 0xffd1a3,
  emissive: 0xff692b,
  emissiveIntensity: 3,
  roughness: 0.2
});

const sphere = new THREE.Mesh(
  sphereGeometry,
  sphereMaterial
);

sphere.position.set(1.3, 2.1, 0.5);

scene.add(sphere);

// Sphere glow light

const sphereLight = new THREE.PointLight(
  0xff9b54,
  30,
  10
);

sphereLight.position.copy(sphere.position);
scene.add(sphereLight);

// ==============================
// MOUSE INTERACTION
// ==============================

const mouse = new THREE.Vector2(0, 0);

const raycaster = new THREE.Raycaster();

const dragPlane = new THREE.Plane();

const dragPoint = new THREE.Vector3();

let selectedCube = null;
let isDragging = false;

const pointer = renderer.domElement;

function updatePointer(event) {

  const rect = pointer.getBoundingClientRect();

  mouse.x =
    ((event.clientX - rect.left) / rect.width) * 2 - 1;

  mouse.y =
    -((event.clientY - rect.top) / rect.height) * 2 + 1;

}

pointer.addEventListener("pointermove", (event) => {

  updatePointer(event);

  if (!selectedCube) {

    raycaster.setFromCamera(mouse, camera);

    const hits = raycaster.intersectObjects(cubes);

    pointer.style.cursor =
      hits.length ? "grab" : "default";

  }

  if (isDragging && selectedCube) {

    raycaster.setFromCamera(mouse, camera);

    if (raycaster.ray.intersectPlane(
      dragPlane,
      dragPoint
    )) {

      selectedCube.position.x = dragPoint.x;
      selectedCube.position.y = dragPoint.y;

      selectedCube.userData.baseX = dragPoint.x;
      selectedCube.userData.baseY = dragPoint.y;

    }

  }

});

pointer.addEventListener("pointerdown", (event) => {

  updatePointer(event);

  raycaster.setFromCamera(mouse, camera);

  const hits = raycaster.intersectObjects(cubes);

  if (hits.length) {

    selectedCube = hits[0].object;

    isDragging = true;

    dragPlane.set(
      new THREE.Vector3(0, 0, 1),
      -selectedCube.position.z
    );

    pointer.setPointerCapture(event.pointerId);

    pointer.style.cursor = "grabbing";

  }

});

function stopDragging() {

  isDragging = false;
  selectedCube = null;

  pointer.style.cursor = "default";

}

pointer.addEventListener("pointerup", stopDragging);
pointer.addEventListener("pointercancel", stopDragging);

// ==============================
// ANIMATION
// ==============================

const clock = new THREE.Clock();

const smoothMouse = new THREE.Vector2();

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

function animate() {

  requestAnimationFrame(animate);

  const time = clock.getElapsedTime();

  const speed = prefersReducedMotion ? 0.15 : 1;

  smoothMouse.lerp(mouse, 0.035);

  // Floating and rotation of each cube

  cubes.forEach((cube) => {

    if (cube === selectedCube) return;

    const data = cube.userData;

    cube.position.x =
      data.baseX +
      smoothMouse.x * 0.35;

    cube.position.y =
      data.baseY +
      Math.sin(time * data.speed + data.phase) *
      0.12 * speed +
      smoothMouse.y * 0.3;

    cube.rotation.x += 0.0015 * speed;
    cube.rotation.y += 0.002 * speed;

    cube.rotation.z +=
      smoothMouse.x * 0.0008 * speed;

  });

  // Floating glowing sphere

  sphere.position.y =
    2.1 + Math.sin(time * 1.3) * 0.18 * speed;

  sphereLight.position.copy(sphere.position);

  // Scene responds to cursor

  scene.rotation.y +=
    (smoothMouse.x * 0.08 - scene.rotation.y) * 0.025;

  scene.rotation.x +=
    (-smoothMouse.y * 0.05 - scene.rotation.x) * 0.025;

  renderer.render(scene, camera);

}

animate();

// ==============================
// RESPONSIVE RESIZE
// ==============================

window.addEventListener("resize", () => {

  const width = container.clientWidth;
  const height = container.clientHeight;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  renderer.setSize(width, height);

  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
  );

});
