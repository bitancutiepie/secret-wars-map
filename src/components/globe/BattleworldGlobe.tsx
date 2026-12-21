import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type {
  AtlasAssets,
  DomainRecord,
  FactionId,
  FactionRecord,
  TimelinePhaseId,
} from '../../types/atlas';
import { clamp, GLOBE_RADIUS, latLonToVec3, SHIELD_LATITUDE, vec3ToLatLon } from './geoUtils';
import {
  buildArcNetwork,
  buildArmillaryRings,
  buildDoomstadtCrown,
  buildKnowhereMoon,
  buildShieldWall,
  buildStarfield,
  buildTheSun,
  type ArcNetworkHandle,
} from './landmarks';
import { createProceduralPlanetTextures } from './proceduralTextures';
import {
  ATMOSPHERE_FRAGMENT_SHADER,
  ATMOSPHERE_VERTEX_SHADER,
  BATTLEWORLD_FRAGMENT_SHADER,
  BATTLEWORLD_VERTEX_SHADER,
} from './shaders';
import {
  buildVoronoiAtlas,
  DOMAIN_TEX_SIZE,
  lookupDomainIdAtUV,
  VORONOI_HEIGHT,
  VORONOI_WIDTH,
} from './voronoiMap';

export interface BattleworldGlobeProps {
  domains: DomainRecord[];
  orbitalLandmarks: DomainRecord[];
  factions: FactionRecord[];
  assets: AtlasAssets;
  selectedDomainId: string | null;
  hoveredDomainId: string | null;
  timelinePhase: TimelinePhaseId;
  activeFactions: FactionId[];
  showArcs: boolean;
  showLabels: boolean;
  showRings: boolean;
  showShield: boolean;
  flyToTarget: { domainId: string; nonce: number } | null;
  cameraResetNonce: number;
  introComplete: boolean;
  onSelectDomain: (id: string | null) => void;
  onHoverDomain: (id: string | null) => void;
}

interface GlobeDebugApi {
  flyTo: (id: string) => void;
  setCameraLatLon: (lat: number, lon: number, dist?: number) => void;
  getState: () => {
    cameraLat: number;
    cameraLon: number;
    distance: number;
    timelinePhase: TimelinePhaseId;
    selectedDomainId: string | null;
    hoveredDomainId: string | null;
    domainCount: number;
    orbitalCount: number;
    loadedTextures: { albedo: boolean; bump: boolean; emissive: boolean };
  };
}

declare global {
  interface Window {
    __ATLAS_GLOBE__?: GlobeDebugApi;
  }
}

function phaseToNumber(phase: TimelinePhaseId): number {
  switch (phase) {
    case 'incursion':
      return 0;
    case 'siege':
      return 2;
    case 'reign':
    default:
      return 1;
  }
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

interface CameraAnim {
  startPos: THREE.Vector3;
  endPos: THREE.Vector3;
  startTarget: THREE.Vector3;
  endTarget: THREE.Vector3;
  elapsed: number;
  duration: number;
}

function checkWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

function padMapNumber(n: number): string {
  return n < 10 ? `0${n}` : String(n);
}

function getHeroView(domains: DomainRecord[]): { lat: number; lon: number; dist: number } {
  const manhattan = domains.find((d) => d.id === 'manhattan');
  const lat = manhattan ? clamp(manhattan.lat + 8, -10, 42) : 28;
  const lon = manhattan ? manhattan.lon + 6 : -6;
  return { lat, lon, dist: 5.5 };
}

export function BattleworldGlobe(props: BattleworldGlobeProps) {
  const {
    domains,
    orbitalLandmarks,
    factions,
    selectedDomainId,
    hoveredDomainId,
    timelinePhase,
    activeFactions,
    showLabels,
    flyToTarget,
    cameraResetNonce,
    introComplete,
    onSelectDomain,
    onHoverDomain,
  } = props;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const labelElsRef = useRef<Map<string, HTMLButtonElement>>(new Map());
  const [webglFailed, setWebglFailed] = useState(false);

  // Keep fresh props in a ref so the 60fps loop never recreates the WebGL scene
  const propsRef = useRef(props);
  propsRef.current = props;

  const allLandmarks = useMemo(() => [...domains, ...orbitalLandmarks], [domains, orbitalLandmarks]);
  const domainMap = useMemo(() => {
    const map = new Map<string, DomainRecord>();
    for (const d of allLandmarks) {
      map.set(d.id, d);
    }
    return map;
  }, [allLandmarks]);
  const domainMapRef = useRef(domainMap);
  domainMapRef.current = domainMap;

  // Imperative bridge refs between React effects and the Three.js scene
  const arcContainerRef = useRef<THREE.Group | null>(null);
  const arcHandleRef = useRef<ArcNetworkHandle | null>(null);
  const startFlyToRef = useRef<((domainId: string, duration?: number) => void) | null>(null);
  const resetCameraRef = useRef<((duration?: number) => void) | null>(null);
  const prevIntroRef = useRef<boolean>(introComplete);
  const prevResetNonceRef = useRef<number>(cameraResetNonce);
  const prevFlyNonceRef = useRef<number | null>(null);

  // Initialize Three.js WebGL scene once per domains array identity
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (!checkWebGLAvailable()) {
      setWebglFailed(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setClearColor('#05070a', 1);

    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'none';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);

    // Scene & Camera
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#05070a', 0.012);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 120);
    const hero = getHeroView(propsRef.current.domains);
    const startDist = propsRef.current.introComplete ? hero.dist : 7.85;
    camera.position.copy(latLonToVec3(hero.lat + (propsRef.current.introComplete ? 0 : 8), hero.lon - 28, startDist));

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.065;
    controls.enablePan = false;
    controls.minDistance = 2.65;
    controls.maxDistance = 10.2;
    controls.rotateSpeed = 0.62;
    controls.zoomSpeed = 0.82;
    controls.target.set(0, 0, 0);
    controls.update();

    // Lighting rig for physical metallic landmarks (Shield, Armillary, Knowhere, Crown)
    const ambientLight = new THREE.AmbientLight('#8fb8ab', 0.62);
    const hemiLight = new THREE.HemisphereLight('#d9e6df', '#123328', 0.52);
    const keyLight = new THREE.DirectionalLight('#f8d59b', 2.4);
    keyLight.position.set(4, 3, 4);
    const rimLight = new THREE.DirectionalLight('#2dd49a', 1.15);
    rimLight.position.set(-5, -1, -4);
    scene.add(ambientLight, hemiLight, keyLight, rimLight);

    // Cosmic Starfield & Nebula
    const starfield = buildStarfield();
    scene.add(starfield.group);

    // Procedural fallback planet textures ready on frame 0
    const procTextures = createProceduralPlanetTextures(512, 256);
    const loadedTexStatus = { albedo: false, bump: false, emissive: false };
    const externalTextures: THREE.Texture[] = [];

    // Spherical Power-Voronoi Partition Atlas
    const voronoi = buildVoronoiAtlas(propsRef.current.domains);

    // Per-domain dynamic state DataTexture (64x1 RGBA: R=hover, G=select, B=filter, A=flagship)
    const domainStateBytes = new Uint8Array(DOMAIN_TEX_SIZE * 4);
    const domainStateFloat = new Float32Array(DOMAIN_TEX_SIZE * 4);
    const flagshipSet = new Set<string>();
    for (const d of propsRef.current.domains) {
      if (d.isFlagship) flagshipSet.add(d.id);
    }
    for (let i = 0; i < voronoi.indexToDomainId.length; i++) {
      const slot = (i + 1) * 4;
      domainStateFloat[slot + 2] = 0.5;
      domainStateBytes[slot + 2] = 128;
      const flag = flagshipSet.has(voronoi.indexToDomainId[i]) ? 1 : 0;
      domainStateFloat[slot + 3] = flag;
      domainStateBytes[slot + 3] = flag * 255;
    }
    const domainStateTex = new THREE.DataTexture(domainStateBytes, DOMAIN_TEX_SIZE, 1, THREE.RGBAFormat);
    domainStateTex.magFilter = THREE.NearestFilter;
    domainStateTex.minFilter = THREE.NearestFilter;
    domainStateTex.wrapS = THREE.ClampToEdgeWrapping;
    domainStateTex.wrapT = THREE.ClampToEdgeWrapping;
    domainStateTex.generateMipmaps = false;
    domainStateTex.flipY = false;
    domainStateTex.needsUpdate = true;

    // Anchor vectors for phase-specific shader pulses
    const doomstadt = propsRef.current.domains.find((d) => d.id === 'doomstadt');
    const manhattan = propsRef.current.domains.find((d) => d.id === 'manhattan');
    const doomDir = doomstadt
      ? latLonToVec3(doomstadt.lat, doomstadt.lon, 1).normalize()
      : latLonToVec3(68, 0, 1).normalize();
    const manhattanDir = manhattan
      ? latLonToVec3(manhattan.lat, manhattan.lon, 1).normalize()
      : latLonToVec3(22, -12, 1).normalize();

    // Primary Battleworld Sphere
    const globeGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 96, 64);
    const globeMat = new THREE.ShaderMaterial({
      vertexShader: BATTLEWORLD_VERTEX_SHADER,
      fragmentShader: BATTLEWORLD_FRAGMENT_SHADER,
      uniforms: {
        uAlbedo: { value: procTextures.albedo },
        uBump: { value: procTextures.bump },
        uEmissive: { value: procTextures.emissive },
        uIdTex: { value: voronoi.idTexture },
        uSeamTex: { value: voronoi.seamTexture },
        uDomainColorTex: { value: voronoi.colorTexture },
        uDomainStateTex: { value: domainStateTex },
        uSunDir: { value: new THREE.Vector3(0.7, 0.4, 0.55).normalize() },
        uDoomstadtDir: { value: doomDir },
        uManhattanDir: { value: manhattanDir },
        uTime: { value: 0 },
        uPhase: { value: phaseToNumber(propsRef.current.timelinePhase) },
        uFilterActive: { value: 0 },
        uShieldVisible: { value: propsRef.current.showShield ? 1 : 0 },
        uTexelSize: { value: new THREE.Vector2(1 / VORONOI_WIDTH, 1 / VORONOI_HEIGHT) },
      },
    });
    const globeMesh = new THREE.Mesh(globeGeo, globeMat);
    globeMesh.name = 'battleworld-sphere';
    scene.add(globeMesh);

    // Outer Fresnel Atmosphere Rim Shell
    const atmoGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.155, 64, 48);
    const atmoMat = new THREE.ShaderMaterial({
      vertexShader: ATMOSPHERE_VERTEX_SHADER,
      fragmentShader: ATMOSPHERE_FRAGMENT_SHADER,
      uniforms: {
        uSunDir: { value: new THREE.Vector3(0.7, 0.4, 0.55).normalize() },
        uPhase: { value: phaseToNumber(propsRef.current.timelinePhase) },
      },
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
    scene.add(atmoMesh);

    // Signature 3D Showpiece Landmarks
    const shield = buildShieldWall(GLOBE_RADIUS);
    const knowhere = buildKnowhereMoon(GLOBE_RADIUS);
    const sun = buildTheSun(GLOBE_RADIUS);
    const doomCrown = buildDoomstadtCrown(doomstadt?.lat ?? 68, doomstadt?.lon ?? 0, GLOBE_RADIUS);
    const armillary = buildArmillaryRings(GLOBE_RADIUS);
    const arcContainer = new THREE.Group();
    arcContainer.name = 'arc-container';
    arcContainerRef.current = arcContainer;

    scene.add(shield.group, knowhere.group, sun.group, doomCrown.group, armillary.group, arcContainer);

    // Build initial arc network immediately
    const initialArcs = buildArcNetwork(
      propsRef.current.factions,
      domainMapRef.current,
      propsRef.current.timelinePhase,
      propsRef.current.activeFactions,
      GLOBE_RADIUS
    );
    arcContainer.add(initialArcs.group);
    arcHandleRef.current = initialArcs;

    // Async upgrade to high-res generated planetary maps from ATLAS_ASSETS
    const loader = new THREE.TextureLoader();
    const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    let disposed = false;

    const loadTex = (
      url: string | undefined,
      isColor: boolean,
      uniformKey: 'uAlbedo' | 'uBump' | 'uEmissive',
      statusKey: keyof typeof loadedTexStatus
    ) => {
      if (!url) return;
      loader.load(
        url,
        (tex) => {
          if (disposed) {
            tex.dispose();
            return;
          }
          tex.wrapS = THREE.RepeatWrapping;
          tex.wrapT = THREE.ClampToEdgeWrapping;
          tex.anisotropy = maxAniso;
          if (isColor) {
            tex.colorSpace = THREE.SRGBColorSpace;
          }
          tex.needsUpdate = true;
          externalTextures.push(tex);
          globeMat.uniforms[uniformKey].value = tex;
          loadedTexStatus[statusKey] = true;
        },
        undefined,
        () => {
          // Graceful fallback: procedural canvas texture remains active
        }
      );
    };

    const texPaths = propsRef.current.assets.textures;
    loadTex(texPaths.albedo, true, 'uAlbedo', 'albedo');
    loadTex(texPaths.bump, false, 'uBump', 'bump');
    loadTex(texPaths.emissive, true, 'uEmissive', 'emissive');

    // Camera fly-to & drag interruption
    let camAnim: CameraAnim | null = null;
    let userDragging = false;
    let introOrbitActive = !propsRef.current.introComplete;

    const startCameraAnim = (endPos: THREE.Vector3, endTarget: THREE.Vector3, duration = 1.15) => {
      introOrbitActive = false;
      camAnim = {
        startPos: camera.position.clone(),
        endPos: endPos.clone(),
        startTarget: controls.target.clone(),
        endTarget: endTarget.clone(),
        elapsed: 0,
        duration,
      };
    };

    const flyToDomainId = (domainId: string, duration = 1.15) => {
      const dom = domainMapRef.current.get(domainId);
      if (domainId === 'the-sun') {
        const sunPos = sun.sunWorldPosition.clone();
        const dir = sunPos.clone().normalize();
        // Frame both The Sun and a sliver of sunlit Battleworld
        const camPos = sunPos.clone().addScaledVector(dir, 1.9).add(new THREE.Vector3(-0.8, 0.45, 0.8));
        startCameraAnim(camPos, sunPos.clone().multiplyScalar(0.58), duration);
        return;
      }
      if (domainId === 'knowhere') {
        const kObj = knowhere.group.getObjectByName('knowhere');
        if (kObj) {
          const kp = new THREE.Vector3();
          kObj.getWorldPosition(kp);
          const dir = kp.clone().normalize();
          const camPos = kp.clone().addScaledVector(dir, 1.55).add(new THREE.Vector3(0.4, 0.35, 0.4));
          startCameraAnim(camPos, kp.clone().multiplyScalar(0.62), duration);
          return;
        }
      }
      if (domainId === 'the-shield') {
        const targetPos = latLonToVec3(SHIELD_LATITUDE + 6, dom?.lon ?? -12, 4.75);
        startCameraAnim(targetPos, new THREE.Vector3(0, -0.35, 0), duration);
        return;
      }
      if (dom) {
        const dist = dom.isFlagship ? 3.85 : 4.05;
        startCameraAnim(latLonToVec3(dom.lat, dom.lon, dist), new THREE.Vector3(0, 0, 0), duration);
      }
    };

    startFlyToRef.current = flyToDomainId;
    resetCameraRef.current = (duration = 1.15) => {
      const h = getHeroView(propsRef.current.domains);
      startCameraAnim(latLonToVec3(h.lat, h.lon, h.dist), new THREE.Vector3(0, 0, 0), duration);
    };

    const onControlStart = () => {
      userDragging = true;
      camAnim = null;
      introOrbitActive = false;
    };
    const onControlEnd = () => {
      userDragging = false;
    };
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('end', onControlEnd);

    // Expose read-only / camera-positioning debug API for deterministic QA screenshots
    window.__ATLAS_GLOBE__ = {
      flyTo: (id: string) => {
        propsRef.current.onSelectDomain(id);
        flyToDomainId(id, 0.65);
      },
      setCameraLatLon: (lat: number, lon: number, dist = 5.5) => {
        camAnim = null;
        introOrbitActive = false;
        controls.target.set(0, 0, 0);
        camera.position.copy(latLonToVec3(lat, lon, dist));
        controls.update();
      },
      getState: () => {
        const ll = vec3ToLatLon(camera.position);
        return {
          cameraLat: Number(ll.lat.toFixed(2)),
          cameraLon: Number(ll.lon.toFixed(2)),
          distance: Number(camera.position.length().toFixed(2)),
          timelinePhase: propsRef.current.timelinePhase,
          selectedDomainId: propsRef.current.selectedDomainId,
          hoveredDomainId: propsRef.current.hoveredDomainId,
          domainCount: propsRef.current.domains.length,
          orbitalCount: propsRef.current.orbitalLandmarks.length,
          loadedTextures: { ...loadedTexStatus },
        };
      },
    };

    // Raycasting for domains & landmarks
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let pointerDownX = 0;
    let pointerDownY = 0;
    let pointerMoved = false;
    let localHoveredId: string | null = null;

    const getPickedDomainId = (clientX: number, clientY: number): string | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return null;
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);

      // 1. Check small orbital / elevated landmarks first so they remain easy to click
      const landmarkTargets: THREE.Object3D[] = [
        ...sun.pickables,
        ...knowhere.pickables,
        ...doomCrown.pickables,
      ];
      if (propsRef.current.showShield) {
        landmarkTargets.push(...shield.pickables);
      }

      const lHits = raycaster.intersectObjects(landmarkTargets, false);
      const gHits = raycaster.intersectObject(globeMesh, false);
      const globeDist = gHits.length > 0 ? gHits[0].distance : Infinity;

      for (const hit of lHits) {
        // Ignore landmark hits occluded behind the far side of Battleworld
        if (hit.distance > globeDist + 0.14) continue;
        const hitId = hit.object.userData.domainId as string | undefined;
        if (hitId) return hitId;
      }

      // 2. O(1) exact Voronoi pixel lookup on Battleworld sphere
      if (gHits.length > 0 && gHits[0].uv) {
        return lookupDomainIdAtUV(voronoi, gHits[0].uv.x, gHits[0].uv.y);
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
      pointerMoved = false;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY) > 6) {
        pointerMoved = true;
      }
      if (!propsRef.current.introComplete || userDragging) {
        renderer.domElement.style.cursor = userDragging ? 'grabbing' : 'grab';
        return;
      }
      const picked = getPickedDomainId(e.clientX, e.clientY);
      if (picked !== localHoveredId) {
        localHoveredId = picked;
        propsRef.current.onHoverDomain(picked);
      }
      renderer.domElement.style.cursor = picked ? 'pointer' : 'grab';
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!propsRef.current.introComplete || pointerMoved) return;
      const picked = getPickedDomainId(e.clientX, e.clientY);
      propsRef.current.onSelectDomain(picked);
    };

    const onPointerLeave = () => {
      if (localHoveredId !== null) {
        localHoveredId = null;
        propsRef.current.onHoverDomain(null);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);

    // ResizeObserver for responsive canvas
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(1, entry.contentRect.width);
        const h = Math.max(1, entry.contentRect.height);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      }
    });
    resizeObserver.observe(container);

    // Reusable vectors for zero-GC animation loop
    const projVec = new THREE.Vector3();
    const worldPos = new THREE.Vector3();
    const normalVec = new THREE.Vector3();
    const camDirVec = new THREE.Vector3();
    const sunDirVec = new THREE.Vector3();
    const toTarget = new THREE.Vector3();

    let currentPhaseNum = phaseToNumber(propsRef.current.timelinePhase);
    let currentFilterActive = 0;
    let currentShieldVis = propsRef.current.showShield ? 1 : 0;
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, clock.getDelta());
      const elapsed = clock.elapsedTime;
      const p = propsRef.current;

      // Sync visibility toggles
      armillary.group.visible = p.showRings;
      shield.group.visible = p.showShield;
      arcContainer.visible = p.showArcs;

      // Intro gentle orbit until user enters the atlas
      if (!p.introComplete && introOrbitActive) {
        const introAngle = hero.lon - 28 + elapsed * 4.5;
        camera.position.copy(latLonToVec3(hero.lat + 8 + Math.sin(elapsed * 0.25) * 3, introAngle, 7.85));
        camera.lookAt(0, 0, 0);
      } else if (camAnim) {
        camAnim.elapsed += dt;
        const t = clamp(camAnim.elapsed / camAnim.duration, 0, 1);
        const e = easeOutCubic(t);

        // Spherical interpolation for camera around target keeps altitude smooth
        const rStart = camAnim.startPos.distanceTo(camAnim.startTarget);
        const rEnd = camAnim.endPos.distanceTo(camAnim.endTarget);
        const vStart = camAnim.startPos.clone().sub(camAnim.startTarget).normalize();
        const vEnd = camAnim.endPos.clone().sub(camAnim.endTarget).normalize();
        const dot = clamp(vStart.dot(vEnd), -1, 1);
        const omega = Math.acos(dot);
        let dir: THREE.Vector3;
        if (omega > 1e-4) {
          const sinO = Math.sin(omega);
          dir = vStart
            .multiplyScalar(Math.sin((1 - e) * omega) / sinO)
            .add(vEnd.multiplyScalar(Math.sin(e * omega) / sinO))
            .normalize();
        } else {
          dir = vEnd;
        }
        controls.target.lerpVectors(camAnim.startTarget, camAnim.endTarget, e);
        const radiusNow = rStart + (rEnd - rStart) * e;
        camera.position.copy(controls.target).addScaledVector(dir, radiusNow);

        if (t >= 1) camAnim = null;
      }

      controls.update();

      // Smooth phase & filter transitions
      const targetPhase = phaseToNumber(p.timelinePhase);
      currentPhaseNum += (targetPhase - currentPhaseNum) * Math.min(1, dt * 3.8);
      const isFiltering = p.activeFactions.length > 0 ? 1 : 0;
      currentFilterActive += (isFiltering - currentFilterActive) * Math.min(1, dt * 5.0);
      const targetShield = p.showShield ? 1 : 0;
      currentShieldVis += (targetShield - currentShieldVis) * Math.min(1, dt * 6.0);

      // Update landmarks first so Sun world position drives key lighting
      sun.update(elapsed, currentPhaseNum, p.selectedDomainId, p.hoveredDomainId);
      sunDirVec.copy(sun.sunWorldPosition).normalize();
      keyLight.position.copy(sunDirVec).multiplyScalar(8);

      shield.update(elapsed, currentPhaseNum, p.selectedDomainId, p.hoveredDomainId);
      knowhere.update(elapsed, currentPhaseNum, p.selectedDomainId, p.hoveredDomainId);
      doomCrown.update(elapsed, currentPhaseNum, p.selectedDomainId, p.hoveredDomainId);
      armillary.update(elapsed, currentPhaseNum, p.selectedDomainId, p.hoveredDomainId);
      starfield.update(elapsed);
      arcHandleRef.current?.update(elapsed);

      // Update shader uniforms
      globeMat.uniforms.uSunDir.value.copy(sunDirVec);
      globeMat.uniforms.uTime.value = elapsed;
      globeMat.uniforms.uPhase.value = currentPhaseNum;
      globeMat.uniforms.uFilterActive.value = currentFilterActive;
      globeMat.uniforms.uShieldVisible.value = currentShieldVis;

      atmoMat.uniforms.uSunDir.value.copy(sunDirVec);
      atmoMat.uniforms.uPhase.value = currentPhaseNum;

      // Update per-domain hover/select/filter DataTexture smoothly
      let texDirty = false;
      const filterSet = p.activeFactions.length > 0 ? new Set(p.activeFactions) : null;
      const lerpRate = Math.min(1, dt * 9.0);
      for (let i = 0; i < p.domains.length && i < DOMAIN_TEX_SIZE - 1; i++) {
        const d = p.domains[i];
        const slot = (i + 1) * 4;
        const targetHov = p.hoveredDomainId === d.id ? 1 : 0;
        const targetSel = p.selectedDomainId === d.id ? 1 : 0;
        const targetMatch = filterSet
          ? d.factions.some((f) => filterSet.has(f))
            ? 1
            : 0
          : 0.5;

        const nextH = domainStateFloat[slot] + (targetHov - domainStateFloat[slot]) * lerpRate;
        const nextS = domainStateFloat[slot + 1] + (targetSel - domainStateFloat[slot + 1]) * lerpRate;
        const nextF = domainStateFloat[slot + 2] + (targetMatch - domainStateFloat[slot + 2]) * lerpRate;

        if (
          Math.abs(nextH - domainStateFloat[slot]) > 0.002 ||
          Math.abs(nextS - domainStateFloat[slot + 1]) > 0.002 ||
          Math.abs(nextF - domainStateFloat[slot + 2]) > 0.002
        ) {
          domainStateFloat[slot] = nextH;
          domainStateFloat[slot + 1] = nextS;
          domainStateFloat[slot + 2] = nextF;
          domainStateBytes[slot] = Math.round(clamp(nextH, 0, 1) * 255);
          domainStateBytes[slot + 1] = Math.round(clamp(nextS, 0, 1) * 255);
          domainStateBytes[slot + 2] = Math.round(clamp(nextF, 0, 1) * 255);
          texDirty = true;
        }
      }
      if (texDirty) {
        domainStateTex.needsUpdate = true;
      }

      // Render 3D scene
      renderer.render(scene, camera);

      // Update projected HTML labels directly via DOM refs (zero React re-renders!)
      const canvasW = container.clientWidth || window.innerWidth;
      const canvasH = container.clientHeight || window.innerHeight;
      const camDist = camera.position.length();
      const showLabelsNow = p.showLabels && p.introComplete;

      if (!showLabelsNow) {
        labelElsRef.current.forEach((el) => {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
        });
      } else {
        interface Candidate {
          el: HTMLButtonElement;
          id: string;
          x: number;
          y: number;
          w: number;
          h: number;
          priority: number;
          opacity: number;
          zIndex: number;
        }
        const candidates: Candidate[] = [];
        const filterActive = p.activeFactions.length > 0;
        const activeFactionSet = filterActive ? new Set(p.activeFactions) : null;

        const knowhereObj = knowhere.group.getObjectByName('knowhere');

        for (const [id, el] of labelElsRef.current.entries()) {
          const dom = domainMapRef.current.get(id);
          if (!dom) {
            el.style.opacity = '0';
            el.style.pointerEvents = 'none';
            continue;
          }

          if (id === 'the-shield' && !p.showShield) {
            el.style.opacity = '0';
            el.style.pointerEvents = 'none';
            continue;
          }

          let visibleCheck = false;
          let dotFacing = 1;

          if (id === 'the-sun') {
            worldPos.copy(sun.sunWorldPosition).add(new THREE.Vector3(0, 0.36, 0));
            visibleCheck = true;
          } else if (id === 'knowhere' && knowhereObj) {
            knowhereObj.getWorldPosition(worldPos);
            worldPos.y += 0.25;
            visibleCheck = true;
          } else if (id === 'the-shield') {
            latLonToVec3(SHIELD_LATITUDE, -12, GLOBE_RADIUS + 0.14, worldPos);
            normalVec.copy(worldPos).normalize();
            camDirVec.copy(camera.position).sub(worldPos).normalize();
            dotFacing = normalVec.dot(camDirVec);
            visibleCheck = dotFacing > 0.14;
          } else {
            latLonToVec3(dom.lat, dom.lon, GLOBE_RADIUS + (id === 'doomstadt' ? 0.36 : 0.05), worldPos);
            normalVec.copy(worldPos).normalize();
            camDirVec.copy(camera.position).sub(worldPos).normalize();
            dotFacing = normalVec.dot(camDirVec);
            visibleCheck = dotFacing > 0.18;
          }

          // For orbital landmarks, hide if behind Battleworld sphere
          if ((id === 'knowhere' || id === 'the-sun') && visibleCheck) {
            toTarget.copy(worldPos).sub(camera.position);
            const segLen = toTarget.length();
            toTarget.divideScalar(segLen);
            const tProj = -camera.position.dot(toTarget);
            if (tProj > 0 && tProj < segLen) {
              const closestSq = camera.position.lengthSq() - tProj * tProj;
              if (closestSq < (GLOBE_RADIUS * 0.98) ** 2) {
                visibleCheck = false;
              }
            }
          }

          const isSelected = p.selectedDomainId === id;
          const isHovered = p.hoveredDomainId === id;
          const matchesFilter = activeFactionSet
            ? dom.factions.some((f) => activeFactionSet.has(f))
            : false;

          // Keep non-flagship domains out when zoomed far out unless selected/hovered/filtered
          const isMajor =
            dom.isFlagship ||
            id === 'doomstadt' ||
            id === 'manhattan' ||
            id === 'the-deadlands' ||
            id === 'the-shield' ||
            id === 'knowhere' ||
            id === 'the-sun';

          if (
            !visibleCheck ||
            (!isMajor && !isSelected && !isHovered && !matchesFilter && camDist > 4.95)
          ) {
            el.style.opacity = '0';
            el.style.pointerEvents = 'none';
            continue;
          }

          projVec.copy(worldPos).project(camera);
          if (projVec.z < -1 || projVec.z > 1) {
            el.style.opacity = '0';
            el.style.pointerEvents = 'none';
            continue;
          }

          const sx = (projVec.x * 0.5 + 0.5) * canvasW;
          const sy = (-projVec.y * 0.5 + 0.5) * canvasH;

          // Margin cull to avoid clipping top navbar / bottom timeline scrubber
          const topPad = 82;
          const bottomPad = 88;
          if (sx < 40 || sx > canvasW - 40 || sy < topPad || sy > canvasH - bottomPad) {
            el.style.opacity = '0';
            el.style.pointerEvents = 'none';
            continue;
          }

          const priority = isSelected
            ? 100
            : isHovered
            ? 90
            : id === 'doomstadt' || id === 'manhattan'
            ? 75
            : matchesFilter
            ? 65
            : id === 'the-shield' || id === 'the-sun' || id === 'knowhere'
            ? 58
            : dom.isFlagship
            ? 45
            : 20;

          const baseFade =
            id === 'knowhere' || id === 'the-sun'
              ? 0.92
              : clamp((dotFacing - 0.16) / 0.36, 0.25, 1.0);
          const filterDim = filterActive && !matchesFilter && !isSelected && !isHovered ? 0.35 : 1.0;

          const estW = Math.min(185, 42 + dom.name.length * 6.8);
          const estH = 26;

          candidates.push({
            el,
            id,
            x: sx,
            y: sy,
            w: estW,
            h: estH,
            priority,
            opacity: isSelected || isHovered ? 1.0 : baseFade * filterDim,
            zIndex: isSelected ? 12 : isHovered ? 11 : Math.max(1, Math.min(10, Math.round(priority / 10))),
          });
        }

        // Greedy screen-space collision rejection sorted by priority
        candidates.sort((a, b) => b.priority - a.priority);
        const placed: Array<{ l: number; r: number; t: number; b: number }> = [];
        const padX = 8;
        const padY = 5;

        for (const c of candidates) {
          const l = c.x - c.w * 0.5 - padX;
          const r = c.x + c.w * 0.5 + padX;
          const t = c.y - c.h * 0.5 - padY;
          const b = c.y + c.h * 0.5 + padY;

          const alwaysShow = c.priority >= 90;
          let collides = false;
          if (!alwaysShow) {
            for (const box of placed) {
              if (l < box.r && r > box.l && t < box.b && b > box.t) {
                collides = true;
                break;
              }
            }
          }

          if (collides) {
            c.el.style.opacity = '0';
            c.el.style.pointerEvents = 'none';
          } else {
            placed.push({ l, r, t, b });
            c.el.style.transform = `translate3d(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
            c.el.style.opacity = c.opacity.toFixed(2);
            c.el.style.zIndex = String(c.zIndex);
            c.el.style.pointerEvents = 'auto';
          }
        }
      }
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('end', onControlEnd);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      delete window.__ATLAS_GLOBE__;

      controls.dispose();
      arcHandleRef.current?.dispose();
      arcHandleRef.current = null;
      arcContainerRef.current = null;
      startFlyToRef.current = null;
      resetCameraRef.current = null;

      shield.dispose();
      knowhere.dispose();
      sun.dispose();
      doomCrown.dispose();
      armillary.dispose();
      starfield.dispose();
      voronoi.dispose();
      procTextures.dispose();
      domainStateTex.dispose();
      for (const tex of externalTextures) tex.dispose();

      globeGeo.dispose();
      globeMat.dispose();
      atmoGeo.dispose();
      atmoMat.dispose();
      renderer.dispose();
    };
    // Scene initializes once per domains dataset; dynamic props update via refs & targeted effects
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [domains]);

  // Rebuild animated 3D faction arcs whenever phase or active faction filter changes
  useEffect(() => {
    const container = arcContainerRef.current;
    if (!container) return;

    if (arcHandleRef.current) {
      container.remove(arcHandleRef.current.group);
      arcHandleRef.current.dispose();
      arcHandleRef.current = null;
    }

    const nextArcs = buildArcNetwork(
      factions,
      domainMap,
      timelinePhase,
      activeFactions,
      GLOBE_RADIUS
    );
    container.add(nextArcs.group);
    arcHandleRef.current = nextArcs;
  }, [factions, domainMap, timelinePhase, activeFactions]);

  // Cinematic pull-in from wide armillary view once intro finishes
  useEffect(() => {
    if (!prevIntroRef.current && introComplete) {
      resetCameraRef.current?.(1.45);
    }
    prevIntroRef.current = introComplete;
  }, [introComplete]);

  // Camera reset trigger
  useEffect(() => {
    if (cameraResetNonce !== prevResetNonceRef.current) {
      prevResetNonceRef.current = cameraResetNonce;
      resetCameraRef.current?.(1.1);
    }
  }, [cameraResetNonce]);

  // Fly-to domain trigger
  useEffect(() => {
    if (flyToTarget && flyToTarget.nonce !== prevFlyNonceRef.current) {
      prevFlyNonceRef.current = flyToTarget.nonce;
      startFlyToRef.current?.(flyToTarget.domainId, 1.15);
    }
  }, [flyToTarget]);

  const setLabelRef = useCallback((id: string, el: HTMLButtonElement | null) => {
    if (el) {
      labelElsRef.current.set(id, el);
    } else {
      labelElsRef.current.delete(id);
    }
  }, []);

  if (webglFailed) {
    return (
      <div className="isolate z-0 flex h-full w-full items-center justify-center bg-[#05070a] px-6 text-center text-[#f3ede0]">
        <div className="max-w-md border border-[#c9a45c]/30 bg-[#0b0e12]/90 p-8 shadow-2xl">
          <div className="mx-auto mb-4 h-10 w-10 rounded-full border border-[#c9a45c]/50 bg-[#1f9d6d]/15" />
          <h2 className="font-display text-xl tracking-[0.18em] text-[#e6c887]">
            BATTLEWORLD ATLAS
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#b4a992]">
            WebGL rendering is unavailable in this browser context. You may still explore every
            domain, character, MCU bridge entry, and reading checklist using the Search, MCU Bridge,
            and Reading Order drawers above.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative isolate z-0 h-full w-full select-none overflow-hidden bg-[#05070a]">
      <div ref={containerRef} className="h-full w-full" />

      {/* Projected Anti-Clutter Museum Cartography Labels */}
      <div className="pointer-events-none absolute inset-0 isolate z-0 overflow-hidden" aria-hidden={!showLabels}>
        {allLandmarks.map((dom) => {
          const isSelected = selectedDomainId === dom.id;
          const isHovered = hoveredDomainId === dom.id;
          const isOrbital = dom.category === 'orbital';
          const isThreat = Boolean(dom.isSouthernThreat);

          return (
            <button
              key={dom.id}
              ref={(el) => setLabelRef(dom.id, el)}
              type="button"
              onClick={() => onSelectDomain(dom.id)}
              onMouseEnter={() => onHoverDomain(dom.id)}
              onMouseLeave={() => onHoverDomain(null)}
              style={{
                opacity: 0,
                pointerEvents: 'none',
                willChange: 'transform, opacity',
              }}
              className={[
                'group absolute left-0 top-0 flex items-center gap-1.5 whitespace-nowrap rounded-sm border px-1.5 py-0.5 text-left transition-colors duration-150',
                'backdrop-blur-[2px]',
                isSelected
                  ? 'border-[#e6c887] bg-[#0b1512]/92 text-[#f7f1e3] shadow-[0_0_16px_rgba(230,200,135,0.28)]'
                  : isHovered
                  ? 'border-[#38d399]/80 bg-[#0b1214]/90 text-[#f3ede0]'
                  : isThreat
                  ? 'border-[#c85a3a]/40 bg-[#120b0c]/72 text-[#ebd9cd]'
                  : isOrbital
                  ? 'border-[#c9a45c]/50 bg-[#0d1116]/78 text-[#e6c887]'
                  : 'border-[#c9a45c]/28 bg-[#080c10]/68 text-[#e9e2d2]',
              ].join(' ')}
            >
              <span
                className={[
                  'h-1.5 w-1.5 shrink-0 rounded-full',
                  isSelected
                    ? 'bg-[#e6c887]'
                    : isThreat
                    ? 'bg-[#e05d44]'
                    : isOrbital
                    ? 'bg-[#e6c887]'
                    : 'bg-[#2ec48d]',
                ].join(' ')}
              />
              {dom.mapNumber > 0 && (
                <span className="font-mono text-[9px] tracking-wider text-[#c9a45c]/90">
                  {padMapNumber(dom.mapNumber)}
                </span>
              )}
              <span className="font-display text-[10px] font-medium tracking-[0.09em] uppercase">
                {dom.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
