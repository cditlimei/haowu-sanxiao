import * as THREE from 'three';
import {mergeGeometries} from '../../node_modules/three/examples/jsm/utils/BufferGeometryUtils.js';

let model;

function skinHeight(normalY, lobes) {
  const shoulder = Math.max(0, normalY);
  const base = Math.max(0, -normalY);
  return .371 * normalY
    - .080 * shoulder ** 14
    + .030 * base ** 14
    + .013 * lobes * shoulder ** 2 * (1 - shoulder);
}

function fruitBody() {
  const geometry = new THREE.SphereGeometry(1, 64, 40);
  const positions = geometry.attributes.position;
  const colors = [];
  const red = new THREE.Color('#d62c1f');
  const ripe = new THREE.Color('#ef793c');
  const bottom = new THREE.Color('#9a2119');
  const color = new THREE.Color();

  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i), y = positions.getY(i), z = positions.getZ(i);
    const angle = Math.atan2(z, x);
    const lobes = Math.cos(5 * angle + .28 * y);
    const width = .472 * (1 + .050 * y + .045 * lobes * (1 - y * y));
    positions.setXYZ(i, x * width, skinHeight(y, lobes), z * width);

    const mottling = .5 + .22 * Math.sin(angle * 4 + y * 7) * (1 - y * y)
      + .13 * Math.sin(13 * angle - 8 * y) * (1 - y * y);
    const shoulder = THREE.MathUtils.smoothstep(y,.26,.89);
    color.copy(red).lerp(bottom,.53 * Math.max(0,-y));
    color.lerp(ripe,.12 * mottling + .32 * shoulder * mottling);
    colors.push(color.r,color.g,color.b);
  }

  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  return new THREE.Mesh(geometry, new THREE.MeshPhysicalMaterial({
    vertexColors:true, roughness:.32, clearcoat:.60, clearcoatRoughness:.18,
  }));
}

function sepal(angle, reach, bend) {
  const positions = [], colors = [], indices = [];
  const hint = new THREE.Color('#608539'), edge = new THREE.Color('#315523');
  const radial = new THREE.Vector2(Math.cos(angle),Math.sin(angle));
  const across = new THREE.Vector2(-radial.y,radial.x);
  for (let row = 0; row <= 12; row++) {
    const t = row / 12;
    const radius = .026 + reach * t;
    const width = .056 * Math.sin(Math.PI * t) ** .66;
    const y = skinHeight(Math.sqrt(1 - (radius / .494) ** 2),Math.cos(5 * angle)) + .015;
    for (let col = -1; col <= 1; col++) {
      const offset = width * col + bend * t * t;
      positions.push(radial.x * radius + across.x * offset,
        y + (col === 0 ? .018 : 0) * Math.sin(Math.PI * t) + .042 * t ** 6,
        radial.y * radius + across.y * offset);
      const shade = edge.clone().lerp(hint,col === 0 ? .91 : .39 + .15 * col);
      colors.push(shade.r,shade.g,shade.b);
    }
    if (row > 0) {
      const a = 3 * (row - 1), b = 3 * row;
      indices.push(a,b,b+1,a,b+1,a+1,a+1,b+1,b+2,a+1,b+2,a+2);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors,3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function tomatoModel() {
  const root = new THREE.Group();
  const fruit = fruitBody();
  const leaves = [.296,.319,.284,.308,.266].map((reach,i) =>
    sepal(.28 + i * Math.PI * 2 / 5,reach, i % 2 ? -.036 : .037));
  const crown = new THREE.Mesh(mergeGeometries(leaves), new THREE.MeshStandardMaterial({
    vertexColors:true,roughness:.74,side:THREE.DoubleSide,
  }));
  leaves.forEach(leaf => leaf.dispose());
  const stalk = new THREE.Mesh(new THREE.CylinderGeometry(.025,.042,.109,14),
    new THREE.MeshStandardMaterial({color:'#516b30',roughness:.74}));
  stalk.position.set(-.014,.355,.004);
  stalk.rotation.z = .25;
  root.add(fruit,crown,stalk);

  // Leave the base in the same bounds as the other fruit. Cant the crown
  // forward so the sepals remain visible in the tray and between overlaps.
  const axis = new THREE.Vector3(1,0,0);
  for (const mesh of root.children) {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData.sharedGeometry = true;
    mesh.position.applyAxisAngle(axis,.43);
    mesh.rotateOnWorldAxis(axis,.43);
  }
  root.userData = {solid:true,assetKind:'tomato',assetRevision:'vine-tomato-1'};
  return root;
}

export async function prepareVineTomato() {
  model ??= tomatoModel();
}

export function makeVineTomato() {
  model ??= tomatoModel();
  return model.clone(true);
}
