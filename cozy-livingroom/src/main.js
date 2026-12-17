
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const loader = new GLTFLoader();
const textureLoader = new THREE.TextureLoader();

const scene = new THREE.Scene();
scene.background = new THREE.Color('#E9E0D2');

const camera = new THREE.PerspectiveCamera(
  50,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);

camera.position.set(5, 4, 6);
camera.lookAt(0, 1, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;

document.body.style.margin = '0';
document.body.style.overflow = 'hidden';
document.body.appendChild(renderer.domElement);

// Lights
const light = new THREE.HemisphereLight('#fff5e6', '#b5a58f', 2.5);
scene.add(light);

const lamp = new THREE.PointLight('#ffcf91', 35);
lamp.position.set(2, 4, 2);
lamp.castShadow = true;
lamp.shadow.mapSize.set(1024, 1024);
lamp.shadow.radius = 6;
scene.add(lamp);

// Floor
const floor = new THREE.Mesh(
  new THREE.BoxGeometry(8, 0.2, 8),
  new THREE.MeshStandardMaterial({
    color: '#5e502d',
    roughness: 0.85
  })
);

floor.position.set(0, -0.1, 0);
floor.receiveShadow = true;
scene.add(floor);

// Rug
textureLoader.load(
  '/textures/rug/textures/curly_teddy_natural_diff_2k.jpg',
  (texture) => {
    texture.colorSpace = THREE.SRGBColorSpace;

    const rug = new THREE.Mesh(
      new THREE.PlaneGeometry(6, 5),
      new THREE.MeshStandardMaterial({
        map: texture,
        roughness: 1,
        side: THREE.DoubleSide
      })
    );

    rug.rotation.x = -Math.PI / 2;
    rug.position.y = 0.015;
    rug.receiveShadow = true;
    scene.add(rug);
  },
  undefined,
  (error) => console.error('Rug texture error:', error)
);

// Back wall
const backWall = new THREE.Mesh(
  new THREE.BoxGeometry(8, 4, 0.2),
  new THREE.MeshStandardMaterial({ color: '#cbbfa9' })
);

backWall.position.set(0, 2, -4);
scene.add(backWall);

// Left wall
const leftWall = new THREE.Mesh(
  new THREE.BoxGeometry(0.2, 4, 8),
  new THREE.MeshStandardMaterial({ color: '#C7D2BD' })
);

leftWall.position.set(-4, 2, 0);
scene.add(leftWall);

// Wall picture with wooden frame
textureLoader.load(
  '/images/slika za vo ramka.jpg',
  (texture) => {
    texture.colorSpace = THREE.SRGBColorSpace;

    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 1.6, 0.12),
      new THREE.MeshStandardMaterial({
        color: '#8b5e3c',
        roughness: 0.7
      })
    );

    frame.position.set(2.2, 2.4, -3.9);
    scene.add(frame);

    const picture = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 1.4),
      new THREE.MeshBasicMaterial({ map: texture })
    );

    picture.position.set(2.2, 2.4, -3.82);
    scene.add(picture);
  },
  undefined,
  (error) => console.error('Picture texture error:', error)
);

// Wall lamp
const lampBase = new THREE.Mesh(
  new THREE.CylinderGeometry(0.18, 0.18, 0.08, 32),
  new THREE.MeshStandardMaterial({
    color: '#8b6848',
    roughness: 0.6
  })
);

lampBase.rotation.x = Math.PI / 2;
lampBase.position.set(-2.3, 2.6, -3.84);
scene.add(lampBase);

const lampBulb = new THREE.Mesh(
  new THREE.SphereGeometry(0.15, 24, 24),
  new THREE.MeshStandardMaterial({
    color: '#ffe0a3',
    emissive: '#ffbd66',
    emissiveIntensity: 0.25
  })
);

lampBulb.position.set(-2.3, 2.6, -3.7);
scene.add(lampBulb);

const wallLight = new THREE.PointLight('#ffcc85', 1.5, 2.5);
wallLight.position.set(-2.3, 2.6, -3.3);
wallLight.decay = 2;
scene.add(wallLight);

// Plant
loader.load(
  '/models/plant/potted_plant_02_1k.gltf',
  (gltf) => {
    const plant = gltf.scene;

    plant.traverse((part) => {
      if (part.isMesh) {
        part.castShadow = true;
        part.receiveShadow = true;
      }
    });

    const box = new THREE.Box3().setFromObject(plant);
    const size = new THREE.Vector3();
    box.getSize(size);

    const scale = 2.2 / size.y;
    plant.scale.setScalar(scale);
    plant.updateMatrixWorld(true);

    const plantBox = new THREE.Box3().setFromObject(plant);
    plant.position.set(-2.8, -plantBox.min.y, -2.8);

    scene.add(plant);
  },
  undefined,
  (error) => console.error('Plant model error:', error)
);

// Table
loader.load(
  '/models/table/round_wooden_table_01_4k.gltf',
  (gltf) => {
    const table = gltf.scene;

    table.traverse((part) => {
      if (part.isMesh) {
        part.castShadow = true;
        part.receiveShadow = true;
      }
    });

    const box = new THREE.Box3().setFromObject(table);
    const size = new THREE.Vector3();
    box.getSize(size);

    const scale = 2.2 / Math.max(size.x, size.z);
    table.scale.setScalar(scale);
    table.updateMatrixWorld(true);

    const tableBox = new THREE.Box3().setFromObject(table);
    table.position.set(0, -tableBox.min.y, 0);

    scene.add(table);
  },
  undefined,
  (error) => console.error('Table model error:', error)
);

// Four chairs
loader.load(
  '/models/chair/modern_arm_chair_01_1k.gltf',
  (gltf) => {
    const originalChair = gltf.scene;

    originalChair.traverse((part) => {
      if (part.isMesh) {
        part.castShadow = true;
        part.receiveShadow = true;
      }
    });

    const box = new THREE.Box3().setFromObject(originalChair);
    const size = new THREE.Vector3();
    box.getSize(size);

    const scale = 1.4 / size.y;

    const places = [
      [0, 1.8, Math.PI],
      [0, -1.8, 0],
      [1.8, 0, -Math.PI / 2],
      [-1.8, 0, Math.PI / 2]
    ];

    places.forEach(([x, z, angle]) => {
      const chair = originalChair.clone(true);

      chair.scale.setScalar(scale);
      chair.rotation.y = angle;
      chair.updateMatrixWorld(true);

      const chairBox = new THREE.Box3().setFromObject(chair);
      chair.position.set(x, -chairBox.min.y, z);

      scene.add(chair);
    });
  },
  undefined,
  (error) => console.error('Chair model error:', error)
);

// Window resize
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Render
renderer.setAnimationLoop(() => {
  renderer.render(scene, camera);
});
