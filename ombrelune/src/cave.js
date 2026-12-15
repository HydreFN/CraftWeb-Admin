// Grotte des Échos : caverne secrète sous l'arche est de la Gorge des Lueurs.
// Elle est construite sous la carte (y = -140) à l'aplomb de l'entrée : la mini-carte reste cohérente.
import * as THREE from 'three';
import * as L from './layout.js';
import { noise2, mulberry32 } from './util.js';
import { addCircle, addLight, projUV, mergeAll } from './props.js';
import { motes } from './particles.js';

export const CAVE = { x: 152, z: 0, y: -140, R: 19, H: 12.5 };
export const inCaveLayer = (y) => y < -60;

// hauteur du plafond (pour la caméra)
export function caveCeiling(x, z) {
  const d = Math.hypot(x - CAVE.x, z - CAVE.z) / (CAVE.R + 1.5);
  return CAVE.y + 0.5 + CAVE.H * Math.sqrt(Math.max(0, 1 - d * d));
}

export function buildCave(scene, M) {
  CAVE.z = L.riverZ(L.GORGE.e0 - 1.5);
  const { x: CX, z: CZ, y: Y0, R } = CAVE;
  const g = new THREE.Group();
  g.visible = false;
  scene.add(g);
  const rnd = mulberry32(909);
  const R2 = (a, b) => a + (b - a) * rnd();
  const lights = [];

  // dôme rocheux, faces tournées vers l'intérieur
  let dome = new THREE.IcosahedronGeometry(1, 4);
  if (dome.index) dome = dome.toNonIndexed();
  {
    const P = dome.attributes.position;
    for (let i = 0; i < P.count; i++) {
      const x = P.getX(i), y = P.getY(i), z = P.getZ(i);
      const n = 0.88 + 0.24 * noise2(x * 2.6 + 3, z * 2.6 + y * 2.1, 7);
      P.setXYZ(i, CX + x * (R + 1.5) * n, Y0 + 0.5 + y * CAVE.H * (0.9 + 0.2 * n), CZ + z * (R + 1.5) * n);
    }
    // inverser l'ordre des sommets de chaque triangle
    for (let i = 0; i < P.count; i += 3) {
      const ax = P.getX(i + 1), ay = P.getY(i + 1), az = P.getZ(i + 1);
      P.setXYZ(i + 1, P.getX(i + 2), P.getY(i + 2), P.getZ(i + 2));
      P.setXYZ(i + 2, ax, ay, az);
    }
    dome.deleteAttribute('normal'); dome.deleteAttribute('uv');
    dome.computeVertexNormals();
    projUV(dome, 4);
  }
  // roche de la grotte : légère lueur bleutée (reflets des cristaux) pour lire les parois dans le noir
  const wallMat = M.rockBare.clone();
  wallMat.emissive = new THREE.Color(0x2c4478); wallMat.emissiveMap = M.rockBare.map; wallMat.emissiveIntensity = 1.6;
  const floorMat = M.rock.clone();
  floorMat.emissive = new THREE.Color(0x163448); floorMat.emissiveMap = M.rock.map; floorMat.emissiveIntensity = 1.3;
  const domeMesh = new THREE.Mesh(dome, wallMat);
  domeMesh.receiveShadow = true;
  g.add(domeMesh);

  // sol (plat pour la physique, texturé)
  const floor = new THREE.CircleGeometry(R + 2.5, 56);
  floor.rotateX(-Math.PI / 2); floor.translate(CX, Y0, CZ);
  { const P = floor.attributes.position, U = floor.attributes.uv; for (let i = 0; i < P.count; i++) U.setXY(i, P.getX(i) / 3.5, P.getZ(i) / 3.5); }
  g.add(new THREE.Mesh(floor, floorMat));

  // stalagmites (bloquent le passage) et stalactites
  const spikes = [], hang = [];
  for (let i = 0; i < 16; i++) {
    const a = R2(0, Math.PI * 2), r = R2(R - 6, R - 1.5), x = CX + Math.cos(a) * r, z = CZ + Math.sin(a) * r;
    if (Math.abs(Math.sin(a)) < 0.35 && Math.cos(a) < 0) continue; // couloir d'entrée (ouest) dégagé
    const h = R2(1.6, 4.2), rb = R2(0.5, 1.1);
    spikes.push(new THREE.ConeGeometry(rb, h, 7).translate(x, Y0 + h / 2 - 0.1, z));
    addCircle(x, z, rb * 0.8, { cave: true });
  }
  for (let i = 0; i < 34; i++) {
    const a = R2(0, Math.PI * 2), r = R2(2, R - 2), x = CX + Math.cos(a) * r, z = CZ + Math.sin(a) * r;
    const h = R2(1.2, 3.6), top = caveCeiling(x, z) + 0.6;
    hang.push(new THREE.ConeGeometry(R2(0.25, 0.6), h, 6).rotateX(Math.PI).translate(x, top - h / 2, z));
  }
  const spikeGeo = mergeAll([...spikes, ...hang]);
  projUV(spikeGeo, 2);
  g.add(new THREE.Mesh(spikeGeo, wallMat));

  // lac souterrain lumineux
  const lake = { x: CX + 2.5, z: CZ + 6.5, r: 5.6 };
  const lakeMat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    vertexShader: 'varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform float uTime; varying vec2 vP;
      void main(){
        float r = length(vP);
        float w = 0.5 + 0.5 * sin(r * 3.2 - uTime * 1.5);
        float n = sin(vP.x * 1.7 + uTime * 0.6) * sin(vP.y * 2.1 - uTime * 0.45);
        vec3 col = mix(vec3(0.0, 0.03, 0.16), vec3(0.04, 0.32, 1.25), 0.3 + 0.35 * w * smoothstep(${lake.r.toFixed(1)}, 0.8, r) + 0.15 * n);
        col += vec3(0.25, 0.6, 1.5) * smoothstep(${(lake.r - 0.6).toFixed(1)}, ${lake.r.toFixed(1)}, r) * 0.7;
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const lakeMesh = new THREE.Mesh(new THREE.CircleGeometry(lake.r, 48), lakeMat);
  lakeMesh.rotation.x = -Math.PI / 2; lakeMesh.position.set(lake.x, Y0 + 0.04, lake.z);
  g.add(lakeMesh);
  lights.push(addLight(lake.x, Y0 + 1.5, lake.z, 0x3a8cff, 5, 12, 0.06, 3));

  // cristaux luminescents en grappes
  const crys = { blue: [], purple: [] };
  const clusters = [];
  for (let k = 0; k < 7; k++) {
    const a = k / 7 * Math.PI * 2 + 0.6, r = R - 2.2, x = CX + Math.cos(a) * r, z = CZ + Math.sin(a) * r;
    if (Math.cos(a) < -0.85) continue; // pas devant l'entrée
    const col = k % 2 ? 'purple' : 'blue';
    for (let i = 0; i < 5; i++) {
      const s = R2(0.6, 1.3), hgt = R2(1.4, 3.2) * s;
      const geo = new THREE.OctahedronGeometry(0.45 * s, 0).scale(1, hgt / (0.9 * s), 1)
        .rotateZ(R2(-0.5, 0.5)).rotateX(R2(-0.5, 0.5)).translate(x + R2(-1, 1), Y0 + hgt * 0.4, z + R2(-1, 1));
      crys[col].push(geo);
    }
    clusters.push({ x, z, col });
    addCircle(x, z, 1.2, { cave: true });
    lights.push(addLight(x - Math.cos(a) * 1.5, Y0 + 2.2, z - Math.sin(a) * 1.5, col === 'blue' ? 0x4aa0ff : 0xa070ff, 5, 11, 0.05, 3));
  }
  // éclats incrustés dans la paroi et le plafond (repères de relief dans le noir)
  {
    const P = dome.attributes.position, up = new THREE.Vector3(0, 1, 0), q = new THREE.Quaternion(), dir = new THREE.Vector3();
    let placed = 0;
    for (let tries = 0; tries < 400 && placed < 26; tries++) {
      const i = Math.floor(rnd() * P.count), x = P.getX(i), y = P.getY(i), z = P.getZ(i);
      if (y < Y0 + 1.2 || y > Y0 + 11) continue;
      dir.set(CX - x, (Y0 + 3 - y) * 0.6, CZ - z).normalize();
      q.setFromUnitVectors(up, dir);
      const col = placed % 3 === 0 ? 'purple' : 'blue';
      for (let k = 0; k < 3; k++) {
        const s = R2(0.5, 1.1);
        crys[col].push(new THREE.OctahedronGeometry(0.22 * s, 0).scale(1, 3.2, 1).translate(0, 0.45 * s, 0)
          .rotateX(R2(-0.4, 0.4)).rotateZ(R2(-0.4, 0.4)).applyQuaternion(q).translate(x + R2(-0.5, 0.5), y + R2(-0.4, 0.4), z + R2(-0.5, 0.5)));
      }
      placed++;
    }
  }
  const crystalMats = {
    blue: new THREE.MeshBasicMaterial({ color: new THREE.Color(0.45, 1.2, 2.8) }),
    purple: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.3, 0.6, 2.8) }),
  };
  for (const c of ['blue', 'purple']) if (crys[c].length) g.add(new THREE.Mesh(mergeAll(crys[c]), crystalMats[c]));

  // autel du Grimoire des Échos (fond est)
  const altar = new THREE.Vector3(CX + R - 5.5, Y0, CZ);
  {
    const base = new THREE.BoxGeometry(1.8, 1.1, 1.2).translate(altar.x, Y0 + 0.55, altar.z);
    const top = new THREE.BoxGeometry(2.1, 0.22, 1.45).translate(altar.x, Y0 + 1.2, altar.z);
    const steps = new THREE.CylinderGeometry(2.4, 2.6, 0.3, 24).translate(altar.x, Y0 + 0.15, altar.z);
    const geo = mergeAll([base, top, steps]); projUV(geo, 1.5);
    g.add(new THREE.Mesh(geo, M.hamlet));
    addCircle(altar.x, altar.z, 1.2, { cave: true });
  }
  const book = new THREE.Group();
  {
    const cover = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.08, 0.46), new THREE.MeshStandardMaterial({ color: 0x2a1a4a, roughness: 0.6, emissive: 0x1a0a40 }));
    const pages = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.1, 0.4), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.5, 1.2) }));
    pages.position.y = 0.06;
    const rune = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.015, 6, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.6, 1.4, 3) }));
    rune.rotation.x = -Math.PI / 2; rune.position.y = 0.12;
    book.add(cover, pages, rune);
    book.position.set(altar.x, Y0 + 1.75, altar.z);
    g.add(book);
  }
  lights.push(addLight(altar.x - 1, Y0 + 2.5, altar.z, 0xbfd8ff, 6, 10, 0.04, 4));

  // couloir de sortie (ouest) : arche sombre éclairée par la lueur du dehors
  const exit = new THREE.Vector3(CX - R + 1.2, Y0, CZ);
  {
    const arch = new THREE.TorusGeometry(2.6, 0.8, 8, 14, Math.PI).rotateY(Math.PI / 2).translate(exit.x - 0.4, Y0, exit.z);
    projUV(arch, 1.5);
    g.add(new THREE.Mesh(arch, wallMat));
    const hole = new THREE.CircleGeometry(2.2, 20, 0, Math.PI).rotateY(Math.PI / 2).translate(exit.x - 0.6, Y0, exit.z);
    g.add(new THREE.Mesh(hole, new THREE.MeshBasicMaterial({ color: new THREE.Color(0.06, 0.14, 0.4) })));
  }
  lights.push(addLight(exit.x + 1.5, Y0 + 2, exit.z, 0x6a9cff, 4, 9, 0, 3));

  // vers luisants au plafond et lucioles près des cristaux
  const data = [];
  for (let i = 0; i < 220; i++) {
    const a = R2(0, Math.PI * 2), r = Math.sqrt(rnd()) * (R - 1), x = CX + Math.cos(a) * r, z = CZ + Math.sin(a) * r;
    const y = rnd() < 0.7 ? caveCeiling(x, z) - R2(0.2, 1.2) : Y0 + R2(0.5, 4);
    const c = rnd() < 0.6 ? [0.35, 0.85, 1] : [0.6, 0.45, 1];
    data.push(x, y, z, ...c);
  }
  const worms = motes(data, { size: 0.11, amp: 0.25, far: 70 });
  g.add(worms.points);

  for (const l of lights) l.on = false;
  return {
    group: g, lights, worms, lake: lakeMat, book, altar, exit, clusters,
    entry: new THREE.Vector3(CX - R + 4.5, Y0, CZ),
    chestSpots: [[CX + 3, CZ - R + 5], [CX - 2, CZ + R - 4.5]],
  };
}
