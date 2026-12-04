import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xcccccc);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(7, 6, 11);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 0, 0);
controls.update();

const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(40, 40),
  new THREE.MeshStandardMaterial({
    color: 0x453e3e,
    side: THREE.DoubleSide
  })
);
floor.receiveShadow = true;
floor.rotation.x = -Math.PI / 2;
scene.add(floor);

scene.add(new THREE.AmbientLight(0xffffff, 0.5));

const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
directionalLight.castShadow = true;
directionalLight.position.set(6, 9, 5);
scene.add(directionalLight);


const point = new THREE.PointLight(0xff0000, 30);
point.position.set(-4, 4, 4);
scene.add(point);

const pointHelper = new THREE.Mesh(
    new THREE.SphereGeometry(0.15, 16, 8),
    new THREE.MeshStandardMaterial({ color: 0xff8844 })
)
scene.add(pointHelper);
pointHelper.position.copy(point.position);

const sphere = new THREE.Mesh(
  new THREE.SphereGeometry(1.3, 48, 32),
  new THREE.MeshStandardMaterial({ color: 0x1bd377, roughness: 0.4 })
);
sphere.castShadow = true;
sphere.position.set(-3, 1.3, 0);

const cube = new THREE.Mesh(
  new THREE.BoxGeometry(2, 2, 2),
  new THREE.MeshStandardMaterial({ color: 0xde61c9, roughness: 0.6 })
);
cube.position.set(0, 1, 1);
cube.castShadow = true;

const cone = new THREE.Mesh(
  new THREE.ConeGeometry(0.8, 2, 32),
  new THREE.MeshStandardMaterial({ color: 0xd8db61, roughness: 0.7 })
);
cone.position.set(3, 1, 0);
cone.castShadow = true;

scene.add(sphere, cube, cone);

const geo = new THREE.SphereGeometry(1, 24, 16);

const flatSphere = new THREE.Mesh(
  geo,
  new THREE.MeshStandardMaterial({
    color: 0xd33333,
    flatShading: true
  })
);
flatSphere.position.set(-3, 1, 4);

const lambertSphere = new THREE.Mesh(
  geo,
  new THREE.MeshLambertMaterial({ color: 0xd33333 })
);
lambertSphere.castShadow = true;
lambertSphere.position.set(0, 1, 4);

const phongSphere = new THREE.Mesh(
  geo,
  new THREE.MeshPhongMaterial({
    color: 0xd33333,
    specular: 0xffffff,
    shininess: 60
  })
);
phongSphere.castShadow = true;
phongSphere.position.set(3, 1, 4);

scene.add(flatSphere, lambertSphere, phongSphere);


const spotLight = new THREE.SpotLight(0x0000ff, 100);
spotLight.position.set(-6, 8, -4);
spotLight.castShadow = true;


const spotLightHelper = new THREE.CameraHelper(spotLight.shadow.camera);
scene.add(spotLight,spotLightHelper);



        function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}

animate();