import * as THREE from 'three';
import type { DomainRecord, FactionArc, FactionId, FactionRecord, TimelinePhaseId } from '../../types/atlas';
import { DEG2RAD, getSurfaceFrame, GLOBE_RADIUS, latLonToVec3, SHIELD_LATITUDE } from './geoUtils';
import { createFlareStarTexture, createRadialGlowTexture } from './proceduralTextures';
import {
  ARC_FRAGMENT_SHADER,
  ARC_VERTEX_SHADER,
  SHIELD_BAND_FRAGMENT_SHADER,
  SHIELD_BAND_VERTEX_SHADER,
  SUN_FRAGMENT_SHADER,
  SUN_VERTEX_SHADER,
} from './shaders';

function tagPickable(obj: THREE.Object3D, domainId: string): void {
  obj.userData.domainId = domainId;
}

function disposeObject3D(root: THREE.Object3D): void {
  const seenGeos = new Set<THREE.BufferGeometry>();
  const seenMats = new Set<THREE.Material>();
  const seenTexs = new Set<THREE.Texture>();

  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh & THREE.Line & THREE.Points & THREE.Sprite;
    if (mesh.geometry && !seenGeos.has(mesh.geometry)) {
      seenGeos.add(mesh.geometry);
      mesh.geometry.dispose();
    }
    const mats = Array.isArray(mesh.material) ? mesh.material : mesh.material ? [mesh.material] : [];
    for (const mat of mats) {
      if (!seenMats.has(mat)) {
        seenMats.add(mat);
        const maybeMap = mat as THREE.MeshBasicMaterial & THREE.SpriteMaterial;
        if (maybeMap.map && !seenTexs.has(maybeMap.map)) {
          seenTexs.add(maybeMap.map);
          maybeMap.map.dispose();
        }
        mat.dispose();
      }
    }
  });
}

export interface LandmarkHandle {
  group: THREE.Group;
  pickables: THREE.Object3D[];
  update: (time: number, phaseNum: number, selectedId: string | null, hoveredId: string | null) => void;
  dispose: () => void;
}

/**
 * The Shield Wall encircling latitude -32° — a sculpted fortified ring of
 * monolith slate-obsidian bastions, brass cornices, and glowing containment band.
 */
export function buildShieldWall(radius: number = GLOBE_RADIUS): LandmarkHandle {
  const group = new THREE.Group();
  group.name = 'the-shield';
  const pickables: THREE.Object3D[] = [];

  const latRad = SHIELD_LATITUDE * DEG2RAD;
  const ringR = radius * Math.cos(latRad);
  const ringY = radius * Math.sin(latRad);

  // Tilt angle pointing slightly outward along sphere normal at -32°
  const wallMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#192428'),
    roughness: 0.48,
    metalness: 0.72,
    emissive: new THREE.Color('#0c2820'),
    emissiveIntensity: 0.35,
  });

  const goldMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#cfa85c'),
    roughness: 0.32,
    metalness: 0.88,
    emissive: new THREE.Color('#4a3514'),
    emissiveIntensity: 0.25,
  });

  const beaconMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#38d399'),
    transparent: true,
    opacity: 0.85,
  });

  // Base fortified ring core
  const baseGeo = new THREE.TorusGeometry(ringR + 0.012, 0.032, 12, 128);
  baseGeo.rotateX(Math.PI / 2);
  const baseMesh = new THREE.Mesh(baseGeo, wallMat);
  baseMesh.position.y = ringY;
  tagPickable(baseMesh, 'the-shield');
  group.add(baseMesh);
  pickables.push(baseMesh);

  // Upper & lower antique gold cornice rails
  const topTrimGeo = new THREE.TorusGeometry(ringR + 0.042, 0.0085, 8, 128);
  topTrimGeo.rotateX(Math.PI / 2);
  const topTrim = new THREE.Mesh(topTrimGeo, goldMat);
  topTrim.position.y = ringY + 0.032;
  tagPickable(topTrim, 'the-shield');
  group.add(topTrim);

  const lowerTrimGeo = new THREE.TorusGeometry(ringR + 0.035, 0.007, 8, 128);
  lowerTrimGeo.rotateX(Math.PI / 2);
  const lowerTrim = new THREE.Mesh(lowerTrimGeo, goldMat);
  lowerTrim.position.y = ringY - 0.026;
  group.add(lowerTrim);

  // 72 sculpted monolith bastion towers & alternating taller watchtower spires
  const bastionCount = 72;
  const bastionGeo = new THREE.BoxGeometry(0.036, 0.088, 0.058);
  const bastions = new THREE.InstancedMesh(bastionGeo, wallMat, bastionCount);
  tagPickable(bastions, 'the-shield');

  const spireGeo = new THREE.ConeGeometry(0.016, 0.068, 4);
  const spires = new THREE.InstancedMesh(spireGeo, goldMat, Math.floor(bastionCount / 4));

  const lanternGeo = new THREE.SphereGeometry(0.011, 8, 6);
  const lanterns = new THREE.InstancedMesh(lanternGeo, beaconMat, Math.floor(bastionCount / 4));

  const dummy = new THREE.Object3D();
  const normal = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  let spireIdx = 0;

  for (let i = 0; i < bastionCount; i++) {
    const lon = -180 + (i / bastionCount) * 360;
    const pos = latLonToVec3(SHIELD_LATITUDE, lon, radius + 0.028);
    normal.copy(pos).normalize();

    const isMajor = i % 4 === 0;
    const scaleY = isMajor ? 1.48 : 0.92 + ((i * 7) % 3) * 0.14;
    dummy.position.copy(pos);
    dummy.quaternion.setFromUnitVectors(up, normal);
    dummy.rotateY(lon * DEG2RAD);
    dummy.scale.set(isMajor ? 1.32 : 1.0, scaleY, isMajor ? 1.25 : 0.95);
    dummy.updateMatrix();
    bastions.setMatrixAt(i, dummy.matrix);

    if (isMajor && spireIdx < Math.floor(bastionCount / 4)) {
      const spirePos = latLonToVec3(SHIELD_LATITUDE, lon, radius + 0.095);
      dummy.position.copy(spirePos);
      dummy.quaternion.setFromUnitVectors(up, normal);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      spires.setMatrixAt(spireIdx, dummy.matrix);

      const lampPos = latLonToVec3(SHIELD_LATITUDE, lon, radius + 0.132);
      dummy.position.copy(lampPos);
      dummy.quaternion.identity();
      dummy.updateMatrix();
      lanterns.setMatrixAt(spireIdx, dummy.matrix);
      spireIdx++;
    }
  }
  bastions.instanceMatrix.needsUpdate = true;
  spires.instanceMatrix.needsUpdate = true;
  lanterns.instanceMatrix.needsUpdate = true;

  group.add(bastions, spires, lanterns);
  pickables.push(bastions);

  // Translucent emerald/gold containment energy band rising above the ramparts
  const bandHeight = 0.092;
  const bandGeo = new THREE.CylinderGeometry(ringR + 0.068, ringR + 0.045, bandHeight, 128, 1, true);
  const bandMat = new THREE.ShaderMaterial({
    vertexShader: SHIELD_BAND_VERTEX_SHADER,
    fragmentShader: SHIELD_BAND_FRAGMENT_SHADER,
    uniforms: {
      uTime: { value: 0 },
      uPhase: { value: 1 },
      uHighlight: { value: 0 },
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
  const bandMesh = new THREE.Mesh(bandGeo, bandMat);
  bandMesh.position.y = ringY + 0.048;
  tagPickable(bandMesh, 'the-shield');
  group.add(bandMesh);
  pickables.push(bandMesh);

  let highlightVal = 0;

  return {
    group,
    pickables,
    update: (time, phaseNum, selectedId, hoveredId) => {
      const target = selectedId === 'the-shield' ? 1 : hoveredId === 'the-shield' ? 0.55 : 0;
      highlightVal += (target - highlightVal) * 0.12;
      bandMat.uniforms.uTime.value = time;
      bandMat.uniforms.uPhase.value = phaseNum;
      bandMat.uniforms.uHighlight.value = highlightVal;

      const isSiege = Math.max(0, 1 - Math.abs(phaseNum - 2));
      const isInc = Math.max(0, 1 - Math.abs(phaseNum - 0));
      beaconMat.color.setHex(isSiege > 0.5 ? 0xf25b3d : isInc > 0.5 ? 0xf0a848 : 0x38d399);
      goldMat.emissiveIntensity = 0.24 + highlightVal * 0.55;
      wallMat.emissiveIntensity = 0.35 + highlightVal * 0.35 + isSiege * 0.2;
    },
    dispose: () => disposeObject3D(group),
  };
}

/**
 * Knowhere Moon — sculpted Celestial-skull-inspired severed moon with antique gold
 * mining ring collar, recessed glowing eye sockets, and elliptical orbit track.
 */
export function buildKnowhereMoon(radius: number = GLOBE_RADIUS): LandmarkHandle {
  const group = new THREE.Group();
  group.name = 'knowhere-system';
  const pickables: THREE.Object3D[] = [];

  const semiMajor = radius * 1.72;
  const semiMinor = radius * 1.56;
  const orbitTiltX = 0.22;
  const orbitTiltZ = -0.18;

  // Tilted orbital frame
  const orbitFrame = new THREE.Group();
  orbitFrame.rotation.set(orbitTiltX, 0, orbitTiltZ);
  group.add(orbitFrame);

  // Subtle dashed elliptical orbit path
  const pts: THREE.Vector3[] = [];
  const segs = 128;
  for (let i = 0; i <= segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * semiMajor, 0, Math.sin(a) * semiMinor));
  }
  const orbitGeo = new THREE.BufferGeometry().setFromPoints(pts);
  const orbitMat = new THREE.LineDashedMaterial({
    color: new THREE.Color('#c9a45c'),
    transparent: true,
    opacity: 0.28,
    dashSize: 0.09,
    gapSize: 0.08,
  });
  const orbitLine = new THREE.Line(orbitGeo, orbitMat);
  orbitLine.computeLineDistances();
  orbitFrame.add(orbitLine);

  // Knowhere body group
  const moonPivot = new THREE.Group();
  moonPivot.name = 'knowhere';
  orbitFrame.add(moonPivot);

  // Sculpted Celestial-skull-inspired asteroid geometry
  const skullGeo = new THREE.IcosahedronGeometry(0.18, 3);
  const posAttr = skullGeo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < posAttr.count; i++) {
    v.fromBufferAttribute(posAttr, i);
    const dir = v.clone().normalize();

    // Elongated cranium back, flattened face plate, slight jaw taper
    let r = 0.178;
    const ridge = Math.sin(dir.x * 8.0 + dir.y * 5.0) * 0.011 + Math.cos(dir.z * 9.0) * 0.009;
    r += ridge;

    // Slight cranium elongation on -Z
    if (dir.z < 0) r += Math.abs(dir.z) * 0.028;
    // Slight brow ridge
    if (dir.z > 0.35 && dir.y > 0.15 && dir.y < 0.55) r += 0.018;

    // Carve dual recessed eye-sockets on +Z face
    const eyeL = Math.hypot(dir.x + 0.34, dir.y - 0.10, dir.z - 0.90);
    const eyeR = Math.hypot(dir.x - 0.34, dir.y - 0.10, dir.z - 0.90);
    if (eyeL < 0.34) r -= (0.34 - eyeL) * 0.13;
    if (eyeR < 0.34) r -= (0.34 - eyeR) * 0.13;

    // Subtle cheek taper at bottom
    if (dir.y < -0.3) r *= 0.88 + (dir.y + 1.0) * 0.12;

    v.copy(dir).multiplyScalar(r);
    posAttr.setXYZ(i, v.x, v.y, v.z);
  }
  skullGeo.computeVertexNormals();

  const skullMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#5a626b'),
    roughness: 0.72,
    metalness: 0.38,
    emissive: new THREE.Color('#132420'),
    emissiveIntensity: 0.22,
  });
  const skullMesh = new THREE.Mesh(skullGeo, skullMat);
  tagPickable(skullMesh, 'knowhere');
  moonPivot.add(skullMesh);

  // Faint emerald industrial mining lights seated deep inside the sockets
  const eyeGlowMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#38d399'),
    transparent: true,
    opacity: 0.92,
  });
  const eyeGeo = new THREE.SphereGeometry(0.024, 10, 8);
  const leftEye = new THREE.Mesh(eyeGeo, eyeGlowMat);
  leftEye.position.set(-0.048, 0.018, 0.132);
  const rightEye = new THREE.Mesh(eyeGeo, eyeGlowMat);
  rightEye.position.set(0.048, 0.018, 0.132);
  moonPivot.add(leftEye, rightEye);

  // Antique-gold docking collar ring around Knowhere
  const ringMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#d2ae66'),
    roughness: 0.32,
    metalness: 0.86,
    emissive: new THREE.Color('#473314'),
    emissiveIntensity: 0.25,
  });
  const collarGeo = new THREE.TorusGeometry(0.265, 0.009, 8, 64);
  const collar = new THREE.Mesh(collarGeo, ringMat);
  collar.rotation.set(Math.PI * 0.42, 0.18, 0);
  tagPickable(collar, 'knowhere');
  moonPivot.add(collar);

  const outerCollarGeo = new THREE.TorusGeometry(0.305, 0.0035, 6, 64);
  const outerCollar = new THREE.Mesh(outerCollarGeo, ringMat);
  outerCollar.rotation.set(-Math.PI * 0.36, -0.25, 0.15);
  moonPivot.add(outerCollar);

  // Soft beacon halo sprite
  const haloTex = createRadialGlowTexture([
    [0, 'rgba(56, 211, 153, 0.42)'],
    [0.4, 'rgba(201, 164, 92, 0.14)'],
    [1, 'rgba(0, 0, 0, 0)'],
  ]);
  const haloMat = new THREE.SpriteMaterial({
    map: haloTex,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const halo = new THREE.Sprite(haloMat);
  halo.scale.set(0.95, 0.95, 1);
  moonPivot.add(halo);

  // Generous invisible hit sphere for effortless clicking while orbiting
  const hitGeo = new THREE.SphereGeometry(0.36, 12, 10);
  const hitMat = new THREE.MeshBasicMaterial({ visible: false });
  const hitMesh = new THREE.Mesh(hitGeo, hitMat);
  tagPickable(hitMesh, 'knowhere');
  moonPivot.add(hitMesh);
  pickables.push(hitMesh, skullMesh, collar);

  let highlight = 0;

  return {
    group,
    pickables,
    update: (time, phaseNum, selectedId, hoveredId) => {
      const target = selectedId === 'knowhere' ? 1 : hoveredId === 'knowhere' ? 0.6 : 0;
      highlight += (target - highlight) * 0.12;

      const speed = phaseNum < 0.5 ? 0.14 : phaseNum > 1.5 ? 0.11 : 0.075;
      const angle = 1.18 + time * speed;
      moonPivot.position.set(Math.cos(angle) * semiMajor, Math.sin(angle * 2) * 0.1, Math.sin(angle) * semiMinor);
      // Keep face looking generally toward Battleworld
      moonPivot.lookAt(0, 0, 0);
      collar.rotation.z = time * 0.25;
      outerCollar.rotation.z = -time * 0.18;

      orbitMat.opacity = 0.24 + highlight * 0.42;
      halo.scale.setScalar(0.92 + highlight * 0.45);
      ringMat.emissiveIntensity = 0.25 + highlight * 0.7;
      skullMat.emissiveIntensity = 0.22 + highlight * 0.42;
    },
    dispose: () => disposeObject3D(group),
  };
}

export interface SunHandle extends LandmarkHandle {
  sunWorldPosition: THREE.Vector3;
}

/**
 * The Sun (Human Torch — Johnny Storm) — blazing plasma orb driving warm solar
 * key contrast across Battleworld's cool emerald-shadow hemisphere.
 */
export function buildTheSun(radius: number = GLOBE_RADIUS): SunHandle {
  const group = new THREE.Group();
  group.name = 'the-sun';
  const pickables: THREE.Object3D[] = [];
  const sunWorldPosition = new THREE.Vector3();

  const orbitR = radius * 2.55;

  // Faint solar meridian arc
  const ringGeo = new THREE.TorusGeometry(orbitR, 0.004, 6, 128);
  ringGeo.rotateX(Math.PI / 2);
  const ringMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#e6c887'),
    transparent: true,
    opacity: 0.12,
  });
  const meridianGroup = new THREE.Group();
  meridianGroup.rotation.set(0.18, 0, -0.14);
  meridianGroup.add(new THREE.Mesh(ringGeo, ringMat));
  group.add(meridianGroup);

  const sunPivot = new THREE.Group();
  meridianGroup.add(sunPivot);

  const sunGeo = new THREE.SphereGeometry(0.34, 40, 32);
  const sunMat = new THREE.ShaderMaterial({
    vertexShader: SUN_VERTEX_SHADER,
    fragmentShader: SUN_FRAGMENT_SHADER,
    uniforms: {
      uTime: { value: 0 },
      uPhase: { value: 1 },
    },
  });
  const sunCore = new THREE.Mesh(sunGeo, sunMat);
  tagPickable(sunCore, 'the-sun');
  sunPivot.add(sunCore);

  // Inner soft plasma glow sprite
  const glowTex = createRadialGlowTexture([
    [0, 'rgba(255, 248, 212, 0.95)'],
    [0.24, 'rgba(255, 186, 68, 0.62)'],
    [0.54, 'rgba(218, 92, 24, 0.22)'],
    [1, 'rgba(0, 0, 0, 0)'],
  ], 256);
  const glowMat = new THREE.SpriteMaterial({
    map: glowTex,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const glowSprite = new THREE.Sprite(glowMat);
  glowSprite.scale.set(2.05, 2.05, 1);
  sunPivot.add(glowSprite);

  // Subtle cross star flare sprite
  const flareTex = createFlareStarTexture(128);
  const flareMat = new THREE.SpriteMaterial({
    map: flareTex,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const flareSprite = new THREE.Sprite(flareMat);
  flareSprite.scale.set(2.35, 2.35, 1);
  sunPivot.add(flareSprite);

  // Invisible pickable sphere
  const hitGeo = new THREE.SphereGeometry(0.55, 12, 10);
  const hitMat = new THREE.MeshBasicMaterial({ visible: false });
  const hitMesh = new THREE.Mesh(hitGeo, hitMat);
  tagPickable(hitMesh, 'the-sun');
  sunPivot.add(hitMesh);
  pickables.push(hitMesh, sunCore);

  let highlight = 0;

  return {
    group,
    pickables,
    sunWorldPosition,
    update: (time, phaseNum, selectedId, hoveredId) => {
      const target = selectedId === 'the-sun' ? 1 : hoveredId === 'the-sun' ? 0.6 : 0;
      highlight += (target - highlight) * 0.12;

      // Keep The Sun hovering gently in the upper-right hero quadrant so
      // Battleworld always shows dramatic golden-vs-emerald chiaroscuro!
      const angle = -1.62 + Math.sin(time * 0.035) * 0.18;
      sunPivot.position.set(Math.cos(angle) * orbitR, 1.38 + Math.sin(time * 0.06) * 0.12, Math.sin(angle) * orbitR);
      sunPivot.getWorldPosition(sunWorldPosition);

      sunMat.uniforms.uTime.value = time;
      sunMat.uniforms.uPhase.value = phaseNum;

      const isInc = Math.max(0, 1 - Math.abs(phaseNum - 0));
      const pulse = 1 + Math.sin(time * (2.0 + isInc * 3.0)) * (0.045 + isInc * 0.04);
      glowSprite.scale.setScalar((2.05 + highlight * 0.65) * pulse);
      flareSprite.scale.setScalar((2.35 + highlight * 0.85) * pulse);
      ringMat.opacity = 0.11 + highlight * 0.28;
    },
    dispose: () => disposeObject3D(group),
  };
}

/**
 * Doomstadt Polar Crown — delicate vertical golden-emerald spire, rotating
 * compass-rose astrolabe ring, and soft god-ray anchored over God Emperor Doom's seat.
 */
export function buildDoomstadtCrown(
  doomLat: number,
  doomLon: number,
  radius: number = GLOBE_RADIUS
): LandmarkHandle {
  const group = new THREE.Group();
  group.name = 'doomstadt-crown';
  const pickables: THREE.Object3D[] = [];

  const anchor = new THREE.Group();
  const pos = latLonToVec3(doomLat, doomLon, radius);
  const { quaternion } = getSurfaceFrame(doomLat, doomLon);
  anchor.position.copy(pos);
  anchor.quaternion.copy(quaternion);
  group.add(anchor);

  const goldMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#e6c887'),
    roughness: 0.28,
    metalness: 0.92,
    emissive: new THREE.Color('#5a4217'),
    emissiveIntensity: 0.42,
  });

  const emeraldMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#38d399'),
    transparent: true,
    opacity: 0.88,
  });

  // Base pedestal stepped collar sitting on Doomstadt
  const pedGeo = new THREE.CylinderGeometry(0.036, 0.068, 0.035, 8);
  const ped = new THREE.Mesh(pedGeo, goldMat);
  ped.position.y = 0.015;
  tagPickable(ped, 'doomstadt');
  anchor.add(ped);

  // Slender imperial beacon spire
  const spireGeo = new THREE.ConeGeometry(0.018, 0.34, 6);
  const spire = new THREE.Mesh(spireGeo, goldMat);
  spire.position.y = 0.18;
  tagPickable(spire, 'doomstadt');
  anchor.add(spire);

  // Soft vertical god-ray column fading cleanly upward
  const beamGeo = new THREE.CylinderGeometry(0.008, 0.038, 0.62, 16, 1, true);
  const beamMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#38d399'),
    transparent: true,
    opacity: 0.22,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const beam = new THREE.Mesh(beamGeo, beamMat);
  beam.position.y = 0.31;
  anchor.add(beam);

  // Counter-rotating concentric compass-rose crown rings
  const ring1 = new THREE.Group();
  ring1.position.y = 0.14;
  const r1Geo = new THREE.TorusGeometry(0.115, 0.0055, 8, 48);
  r1Geo.rotateX(Math.PI / 2);
  ring1.add(new THREE.Mesh(r1Geo, goldMat));
  // 4 cardinal diamond prongs
  const prongGeo = new THREE.OctahedronGeometry(0.014, 0);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const p = new THREE.Mesh(prongGeo, i % 2 === 0 ? goldMat : emeraldMat);
    p.position.set(Math.cos(a) * 0.125, 0, Math.sin(a) * 0.125);
    p.scale.set(0.8, 1.5, 0.8);
    ring1.add(p);
  }
  anchor.add(ring1);

  const ring2 = new THREE.Group();
  ring2.position.y = 0.24;
  const r2Geo = new THREE.TorusGeometry(0.072, 0.0038, 8, 36);
  r2Geo.rotateX(Math.PI / 2);
  ring2.add(new THREE.Mesh(r2Geo, emeraldMat));
  anchor.add(ring2);

  // Apex star flare
  const flareTex = createFlareStarTexture(96);
  const apexMat = new THREE.SpriteMaterial({
    map: flareTex,
    transparent: true,
    opacity: 0.82,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const apex = new THREE.Sprite(apexMat);
  apex.position.y = 0.36;
  apex.scale.set(0.28, 0.28, 1);
  anchor.add(apex);

  pickables.push(ped, spire);

  return {
    group,
    pickables,
    update: (time, phaseNum, selectedId, hoveredId) => {
      ring1.rotation.y = time * 0.35;
      ring2.rotation.y = -time * 0.55;
      const isSiege = Math.max(0, 1 - Math.abs(phaseNum - 2));
      const boost = selectedId === 'doomstadt' ? 0.25 : hoveredId === 'doomstadt' ? 0.12 : 0;
      const pulse = 0.85 + 0.15 * Math.sin(time * 2.2);
      beamMat.color.setHex(isSiege > 0.5 ? 0xf0a04c : 0x38d399);
      beamMat.opacity = (0.18 + boost) * pulse;
      apex.scale.setScalar((0.26 + boost * 0.3) * pulse);
    },
    dispose: () => disposeObject3D(group),
  };
}

/**
 * Royal Atlas Armillary / Astrolabe Rings — ultra-fine engraved antique-gold
 * orbital instrument gimbal rings slowly rotating around Battleworld.
 */
export function buildArmillaryRings(radius: number = GLOBE_RADIUS): LandmarkHandle {
  const group = new THREE.Group();
  group.name = 'armillary-rings';

  const goldWire = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#c9a45c'),
    roughness: 0.35,
    metalness: 0.88,
    transparent: true,
    opacity: 0.48,
  });

  const goldFine = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#e6c887'),
    transparent: true,
    opacity: 0.24,
  });

  const emeraldAccent = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#2fb884'),
    transparent: true,
    opacity: 0.36,
  });

  // 1. Equatorial graduated compass ring (120 precision engraved ticks)
  const eqGroup = new THREE.Group();
  const eqR = radius * 1.38;
  const eqRingGeo = new THREE.TorusGeometry(eqR, 0.006, 8, 160);
  eqRingGeo.rotateX(Math.PI / 2);
  eqGroup.add(new THREE.Mesh(eqRingGeo, goldWire));

  const eqInnerGeo = new THREE.TorusGeometry(eqR - 0.045, 0.0028, 6, 160);
  eqInnerGeo.rotateX(Math.PI / 2);
  eqGroup.add(new THREE.Mesh(eqInnerGeo, goldFine));

  const tickCount = 120;
  const tickGeo = new THREE.BoxGeometry(0.004, 0.003, 0.036);
  const ticks = new THREE.InstancedMesh(tickGeo, goldFine, tickCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < tickCount; i++) {
    const a = (i / tickCount) * Math.PI * 2;
    const isMajor = i % 10 === 0;
    const isMid = i % 5 === 0;
    dummy.position.set(Math.cos(a) * (eqR - 0.022), 0, Math.sin(a) * (eqR - 0.022));
    dummy.rotation.set(0, -a + Math.PI / 2, 0);
    dummy.scale.set(isMajor ? 1.8 : 1, isMajor ? 1.6 : 1, isMajor ? 1.65 : isMid ? 1.2 : 0.72);
    dummy.updateMatrix();
    ticks.setMatrixAt(i, dummy.matrix);
  }
  ticks.instanceMatrix.needsUpdate = true;
  eqGroup.add(ticks);
  group.add(eqGroup);

  // 2. Tilted ecliptic ring with 4 cardinal diamond studs
  const ecGroup = new THREE.Group();
  ecGroup.rotation.set(0.41, 0.2, -0.14);
  const ecR = radius * 1.5;
  const ecGeo = new THREE.TorusGeometry(ecR, 0.0048, 8, 160);
  ecGeo.rotateX(Math.PI / 2);
  ecGroup.add(new THREE.Mesh(ecGeo, goldWire));

  const ecOuterGeo = new THREE.TorusGeometry(ecR + 0.028, 0.0022, 6, 160);
  ecOuterGeo.rotateX(Math.PI / 2);
  ecGroup.add(new THREE.Mesh(ecOuterGeo, emeraldAccent));

  const studGeo = new THREE.OctahedronGeometry(0.026, 0);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const stud = new THREE.Mesh(studGeo, i === 0 ? emeraldAccent : goldWire);
    stud.position.set(Math.cos(a) * ecR, 0, Math.sin(a) * ecR);
    stud.scale.set(0.75, 1.4, 0.75);
    ecGroup.add(stud);
  }
  group.add(ecGroup);

  // 3. Delicate polar meridian ring
  const merGroup = new THREE.Group();
  const merR = radius * 1.28;
  const merGeo = new THREE.TorusGeometry(merR, 0.0032, 6, 140);
  merGroup.add(new THREE.Mesh(merGeo, goldFine));
  group.add(merGroup);

  return {
    group,
    pickables: [],
    update: (time, phaseNum) => {
      const speedMult = phaseNum < 0.5 ? 1.85 : phaseNum > 1.5 ? 1.35 : 1.0;
      eqGroup.rotation.y = time * 0.022 * speedMult;
      ecGroup.rotation.y = -time * 0.016 * speedMult;
      merGroup.rotation.y = time * 0.01 * speedMult;
      const isSiege = Math.max(0, 1 - Math.abs(phaseNum - 2));
      emeraldAccent.color.setHex(isSiege > 0.5 ? 0xd94f3a : 0x2fb884);
    },
    dispose: () => disposeObject3D(group),
  };
}

/**
 * Multi-scale cosmic starfield in warm ivory, antique gold, and subtle cool emerald/silver.
 */
export function buildStarfield(): { group: THREE.Group; update: (t: number) => void; dispose: () => void } {
  const group = new THREE.Group();
  group.name = 'starfield';

  const count = 2600;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const palette = [
    new THREE.Color('#f4eee0'), // warm ivory
    new THREE.Color('#e6c887'), // antique gold
    new THREE.Color('#d2e4de'), // cool alabaster-mint
    new THREE.Color('#9ec4b8'), // faint emerald dust
    new THREE.Color('#cfd8e0'), // crisp silver
  ];

  // Deterministic seeded PRNG so renders are consistent & reproducible
  let seed = 133742;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (let i = 0; i < count; i++) {
    const r = 18 + rand() * 38;
    const u = rand();
    const v = rand();
    const theta = 2 * Math.PI * u;
    const phi = Math.acos(2 * v - 1);

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.cos(phi);
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

    const col = palette[Math.floor(rand() * palette.length)];
    const brightness = 0.48 + rand() * 0.52;
    colors[i * 3] = col.r * brightness;
    colors[i * 3 + 1] = col.g * brightness;
    colors[i * 3 + 2] = col.b * brightness;
  }

  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const starTex = createRadialGlowTexture([
    [0, 'rgba(255, 255, 255, 1)'],
    [0.35, 'rgba(245, 240, 224, 0.55)'],
    [1, 'rgba(0, 0, 0, 0)'],
  ], 32);

  const starMat = new THREE.PointsMaterial({
    size: 0.24,
    map: starTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    sizeAttenuation: true,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(starGeo, starMat);
  group.add(points);

  // Faint cosmic emerald/gold nebula dust clouds deep in the background
  const dustTex = createRadialGlowTexture([
    [0, 'rgba(31, 157, 109, 0.085)'],
    [0.5, 'rgba(201, 164, 92, 0.032)'],
    [1, 'rgba(0, 0, 0, 0)'],
  ], 128);

  const dustCoords: Array<[number, number, number, number]> = [
    [-16, 10, -24, 22],
    [18, -8, -22, 20],
    [0, 14, 26, 24],
    [-14, -12, 20, 18],
  ];
  for (const [x, y, z, s] of dustCoords) {
    const sp = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: dustTex,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    sp.position.set(x, y, z);
    sp.scale.set(s, s * 0.72, 1);
    group.add(sp);
  }

  return {
    group,
    update: (t: number) => {
      points.rotation.y = t * 0.0025;
    },
    dispose: () => disposeObject3D(group),
  };
}

interface ArcItem {
  material: THREE.ShaderMaterial;
  baseOpacity: number;
}

export interface ArcNetworkHandle {
  group: THREE.Group;
  update: (time: number) => void;
  dispose: () => void;
}

function resolveAnchor(
  id: string,
  domainMap: Map<string, DomainRecord>,
  radius: number
): THREE.Vector3 | null {
  const dom = domainMap.get(id);
  if (dom) {
    if (id === 'the-shield') {
      return latLonToVec3(SHIELD_LATITUDE, dom.lon || -12, radius + 0.075);
    }
    if (dom.category === 'orbital') {
      return latLonToVec3(dom.lat || 28, dom.lon || 45, radius * 1.48);
    }
    return latLonToVec3(dom.lat, dom.lon, radius + 0.015);
  }
  if (id === 'the-shield') return latLonToVec3(SHIELD_LATITUDE, -12, radius + 0.075);
  return null;
}

function styleProps(style: FactionArc['style'], factionColor: string): {
  styleNum: number;
  color: THREE.Color;
  accent: THREE.Color;
  speed: number;
  freq: number;
  thickness: number;
} {
  switch (style) {
    case 'invasion':
      return {
        styleNum: 2,
        color: new THREE.Color('#c83e2e'),
        accent: new THREE.Color('#f5b45c'),
        speed: 0.72,
        freq: 3.5,
        thickness: 0.0105,
      };
    case 'rift':
      return {
        styleNum: 3,
        color: new THREE.Color('#22c58b'),
        accent: new THREE.Color('#f27a34'),
        speed: 0.95,
        freq: 4.5,
        thickness: 0.010,
      };
    case 'alliance':
      return {
        styleNum: 1,
        color: new THREE.Color(factionColor || '#e6c887'),
        accent: new THREE.Color('#f7edd2'),
        speed: 0.36,
        freq: 2.0,
        thickness: 0.0085,
      };
    case 'patrol':
    default:
      return {
        styleNum: 0,
        color: new THREE.Color(factionColor || '#38d399'),
        accent: new THREE.Color('#d2efe4'),
        speed: 0.42,
        freq: 2.5,
        thickness: 0.0075,
      };
  }
}

/**
 * Builds the 3D faction/alliance/invasion arc network across Battleworld
 * filtered dynamically by timelinePhase and activeFactions.
 */
export function buildArcNetwork(
  factions: FactionRecord[],
  domainMap: Map<string, DomainRecord>,
  timelinePhase: TimelinePhaseId,
  activeFactions: FactionId[],
  radius: number = GLOBE_RADIUS
): ArcNetworkHandle {
  const group = new THREE.Group();
  group.name = 'arc-network';
  const items: ArcItem[] = [];

  const filterSet = new Set(activeFactions);
  const filtering = filterSet.size > 0;
  const pinGeo = new THREE.OctahedronGeometry(0.022, 0);
  const seenPins = new Set<string>();

  for (const faction of factions) {
    if (filtering && !filterSet.has(faction.id)) continue;

    for (const arc of faction.arcs) {
      if (!arc.phases.includes(timelinePhase)) continue;
      // When no filter is active, keep viewport regal & readable (skip overly dense duplicates)
      const p1 = resolveAnchor(arc.fromDomainId, domainMap, radius);
      const p2 = resolveAnchor(arc.toDomainId, domainMap, radius);
      if (!p1 || !p2 || p1.distanceToSquared(p2) < 1e-4) continue;

      const dist = p1.distanceTo(p2);
      const mid = p1.clone().add(p2).multiplyScalar(0.5);
      // Graceful great-circle arc elevation proportional to chord length
      const archHeight = radius + 0.14 + Math.min(0.95, dist * 0.34);
      if (mid.lengthSq() < 0.01) {
        mid.set(0, 1, 0).multiplyScalar(archHeight);
      } else {
        mid.normalize().multiplyScalar(archHeight);
      }

      // 2-control-point smooth spherical curve
      const q1 = p1.clone().lerp(mid, 0.55).normalize().multiplyScalar(radius + (archHeight - radius) * 0.86);
      const q2 = p2.clone().lerp(mid, 0.55).normalize().multiplyScalar(radius + (archHeight - radius) * 0.86);
      const curve = new THREE.CatmullRomCurve3([p1, q1, mid, q2, p2]);

      const cfg = styleProps(arc.style, faction.colorHex);
      const tubeGeo = new THREE.TubeGeometry(curve, 44, cfg.thickness, 6, false);

      const mat = new THREE.ShaderMaterial({
        vertexShader: ARC_VERTEX_SHADER,
        fragmentShader: ARC_FRAGMENT_SHADER,
        uniforms: {
          uColor: { value: cfg.color },
          uAccent: { value: cfg.accent },
          uTime: { value: 0 },
          uSpeed: { value: cfg.speed },
          uFreq: { value: cfg.freq },
          uOpacity: { value: filtering ? 0.96 : 0.78 },
          uStyle: { value: cfg.styleNum },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });

      const mesh = new THREE.Mesh(tubeGeo, mat);
      group.add(mesh);
      items.push({ material: mat, baseOpacity: filtering ? 0.96 : 0.78 });

      // Tiny diamond anchor pins on endpoints
      for (const [id, pt] of [
        [arc.fromDomainId, p1],
        [arc.toDomainId, p2],
      ] as Array<[string, THREE.Vector3]>) {
        if (seenPins.has(id)) continue;
        seenPins.add(id);
        const pinMat = new THREE.MeshBasicMaterial({
          color: cfg.accent,
          transparent: true,
          opacity: 0.85,
        });
        const pin = new THREE.Mesh(pinGeo, pinMat);
        pin.position.copy(pt);
        pin.lookAt(pt.clone().multiplyScalar(2));
        group.add(pin);
      }
    }
  }

  return {
    group,
    update: (time: number) => {
      for (const item of items) {
        item.material.uniforms.uTime.value = time;
      }
    },
    dispose: () => {
      disposeObject3D(group);
      if (seenPins.size === 0) {
        pinGeo.dispose();
      }
    },
  };
}
