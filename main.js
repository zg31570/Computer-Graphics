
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

camera.position.set(7, 6, 8);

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
controls.update();

const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 3);
directionalLight.position.set(5, 10, 5);
directionalLight.castShadow = true;
directionalLight.shadow.mapSize.width = 2048;
directionalLight.shadow.mapSize.height = 2048;
scene.add(directionalLight);

const floorGeometry = new THREE.PlaneGeometry(12, 12);
const floorMaterial = new THREE.MeshStandardMaterial({
    color: 0xd8c5a5,
    roughness: 0.8
});

const floor = new THREE.Mesh(floorGeometry, floorMaterial);
floor.rotation.x = -Math.PI / 2;
floor.position.y = 0;
floor.receiveShadow = true;
scene.add(floor);

const wallMaterial = new THREE.MeshStandardMaterial({
    color: 0xf1e6d5,
    roughness: 0.9
});

const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(12, 6, 0.2),
    wallMaterial
);
backWall.position.set(0, 3, -6);
backWall.receiveShadow = true;
scene.add(backWall);

const leftWall = new THREE.Mesh(
    new THREE.BoxGeometry(0.2, 6, 12),
    wallMaterial
);
leftWall.position.set(-6, 3, 0);
leftWall.receiveShadow = true;
scene.add(leftWall);

const loader = new GLTFLoader();

loader.load(
    '/models/dining-table.glb',
    function (gltf) {
        const table = gltf.scene;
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
    { x: -0.6, z: 0.8, rotation: Math.PI },
    { x: 0.6, z: 0.8, rotation: Math.PI },
    { x: -0.6, z: -0.8, rotation: 0 },
    { x: 0.6, z: -0.8, rotation: 0 }
];

        chairPositions.forEach(function (position) {
            const chair = originalChair.clone(true);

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

window.addEventListener('resize', function () {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
});
