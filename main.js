import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xf3eee5);

const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.set(7, 6, 9);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1;
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 1, 0);

const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 20),
    new THREE.MeshStandardMaterial({ color: 0xc69b6d, roughness: 0.8 })
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = 0;
floor.receiveShadow = true;
scene.add(floor);

// Floor

const floorGrid = new THREE.GridHelper(20, 20, 0x98734f, 0xb38c64);
floorGrid.position.y = 0.01;
scene.add(floorGrid);

// Back Wall

const backWall = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 8),
    new THREE.MeshStandardMaterial({ color: 0xe8ddca, side: THREE.DoubleSide })
);
backWall.position.set(0, 4, -10);
scene.add(backWall);

// Left Wall

const leftWall = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 8),
    new THREE.MeshStandardMaterial({ color: 0xd8c9b5, side: THREE.DoubleSide })
);
leftWall.rotation.y = Math.PI / 2;
leftWall.position.set(-10, 4, 0);
scene.add(leftWall);

const ambientLight = new THREE.AmbientLight(0xffffff, 2);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 3);
directionalLight.position.set(5, 10, 5);
directionalLight.castShadow = true;
scene.add(directionalLight);

directionalLight.shadow.mapSize.width = 2048;
directionalLight.shadow.mapSize.height = 2048;

const loader = new GLTFLoader();

loader.load(
    '/models/dining-table.glb',
    function (gltf) {
        const table = gltf.scene;

        table.scale.set(1, 1, 1);
        table.position.set(0, 0, 0);

        table.traverse(function (child) {
            if (child.isMesh) {
                child.castShadow = true;
                child.receiveShadow = true;
            }
        });

        scene.add(table);
    },
    undefined,
    function (error) {
        console.error('Error loading dining table:', error);
    }
);

loader.load(
    '/models/dining-chair.glb',
    function (gltf) {
        const originalChair = gltf.scene;

const chairPositions = [
    { x: -0.8, z: 0.8, rotation: Math.PI },
    { x: 0.8, z: 0.8, rotation: Math.PI },
    { x: -0.8, z: -0.8, rotation: 0 },
    { x: 0.8-, z: -0.8, rotation: 0 }
];

        chairPositions.forEach(function (position) {
            const chair = originalChair.clone(true);

            chair.scale.set(1, 1, 1);
            chair.position.set(position.x, 0, position.z);
            chair.rotation.y = position.rotation;

            chair.traverse(function (child) {
                if (child.isMesh) {
                    child.castShadow = true;
                    child.receiveShadow = true;
                }
            });

            scene.add(chair);
        });
    },
    undefined,
    function (error) {
        console.error('Error loading dining chairs:', error);
    }
);

function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
}

animate();

// Responsive Window

window.addEventListener('resize', function () {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});