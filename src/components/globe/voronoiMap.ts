import * as THREE from 'three';
import type { DomainRecord } from '../../types/atlas';
import { clamp, latLonToUnitXYZ, SHIELD_LATITUDE } from './geoUtils';

export const VORONOI_WIDTH = 1536;
export const VORONOI_HEIGHT = 768;
export const DOMAIN_TEX_SIZE = 64;

export interface VoronoiAtlas {
  /** Nearest-filtered ID texture: R = domainIndex + 1 (0..255). flipY = false. */
  idTexture: THREE.DataTexture;
  /** Linear-filtered seam & interior distance texture:
   *  R = thin seam closeness (0..1)
   *  G = wider seam distance field (0..1, 0 = on seam, 1 = deep interior)
   *  B = domain radial closeness to center (0..1, 1 = center)
   *  A = southern waste mask (1 = south of Shield, 0 = north)
   */
  seamTexture: THREE.DataTexture;
  /** 64x1 RGBA DataTexture holding each domain's base RGB color & southern flag. */
  colorTexture: THREE.DataTexture;
  /** CPU lookup grid matching (x + y * width) with v=0 bottom (-90 lat) -> domainIndex */
  domainGrid: Uint8Array;
  domainIdToIndex: Map<string, number>;
  indexToDomainId: string[];
  dispose: () => void;
}

/**
 * Computes an exact convex spherical Power-Voronoi partition of Battleworld
 * across all domains, enforcing a crisp continental boundary along The Shield
 * latitude (-32 deg) separating civilized realms from southern threats.
 *
 * Textures use flipY = false so pixel row y=0 corresponds to v=0 (lat = -90),
 * matching Three.js SphereGeometry exact UV orientation.
 */
export function buildVoronoiAtlas(domains: DomainRecord[]): VoronoiAtlas {
  const count = Math.min(domains.length, DOMAIN_TEX_SIZE - 1);
  const width = VORONOI_WIDTH;
  const height = VORONOI_HEIGHT;
  const totalPixels = width * height;

  const domainIdToIndex = new Map<string, number>();
  const indexToDomainId: string[] = [];

  const sx = new Float32Array(count);
  const sy = new Float32Array(count);
  const sz = new Float32Array(count);
  const bias = new Float32Array(count);
  const isSouthSite = new Uint8Array(count);

  const colorData = new Uint8Array(DOMAIN_TEX_SIZE * 4);
  const tmpColor = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const d = domains[i];
    domainIdToIndex.set(d.id, i);
    indexToDomainId.push(d.id);

    const [x, y, z] = latLonToUnitXYZ(d.lat, d.lon);
    sx[i] = x;
    sy[i] = y;
    sz[i] = z;

    // Additive Laguerre power bias keeps all cells strictly convex & connected
    const rw = clamp(d.radiusWeight || 1, 0.55, 2.2);
    bias[i] = (rw - 1.0) * 0.042;
    const south = d.isSouthernThreat ? 1 : 0;
    isSouthSite[i] = south;

    tmpColor.set(d.colorHex || '#2e5d4c');
    const cOff = (i + 1) * 4; // slot 0 reserved for fallback
    colorData[cOff] = Math.round(tmpColor.r * 255);
    colorData[cOff + 1] = Math.round(tmpColor.g * 255);
    colorData[cOff + 2] = Math.round(tmpColor.b * 255);
    colorData[cOff + 3] = south ? 255 : 0;
  }

  // Fallback slot 0
  colorData[0] = 28;
  colorData[1] = 36;
  colorData[2] = 44;
  colorData[3] = 0;

  const hasSouthDomains = isSouthSite.some((v) => v === 1);
  const hasNorthDomains = isSouthSite.some((v) => v === 0);

  const southList: number[] = [];
  const northList: number[] = [];
  for (let i = 0; i < count; i++) {
    if (isSouthSite[i] === 1) southList.push(i);
    else northList.push(i);
  }

  const domainGrid = new Uint8Array(totalPixels);
  const idData = new Uint8Array(totalPixels * 4);
  const seamData = new Uint8Array(totalPixels * 4);

  const shieldLatRad = (SHIELD_LATITUDE * Math.PI) / 180;
  const maxSeamRad = 0.068; // ~3.9 deg distance field span for razor-smooth shader seams

  for (let y = 0; y < height; y++) {
    const v = (y + 0.5) / height;
    const lat = v * 180 - 90;
    const latRad = (lat * Math.PI) / 180;
    const theta = (1 - v) * Math.PI;
    const sinTheta = Math.sin(theta);
    const py = Math.cos(theta);

    const pixelIsSouth = lat < SHIELD_LATITUDE;
    const activeList =
      hasSouthDomains && hasNorthDomains ? (pixelIsSouth ? southList : northList) : null;
    const activeLen = activeList ? activeList.length : count;

    const shieldDistRad = Math.abs(latRad - shieldLatRad);

    for (let x = 0; x < width; x++) {
      const u = (x + 0.5) / width;
      const phi = u * Math.PI * 2;
      const px = -Math.cos(phi) * sinTheta;
      const pz = Math.sin(phi) * sinTheta;

      let bestIdx = 0;
      let secondIdx = 0;
      let bestScore = Infinity;
      let secondScore = Infinity;
      let bestDot = -1;

      if (activeList) {
        for (let k = 0; k < activeLen; k++) {
          const i = activeList[k];
          const dot = px * sx[i] + py * sy[i] + pz * sz[i];
          const score = 1.0 - dot - bias[i];
          if (score < bestScore) {
            secondScore = bestScore;
            secondIdx = bestIdx;
            bestScore = score;
            bestIdx = i;
            bestDot = dot;
          } else if (score < secondScore) {
            secondScore = score;
            secondIdx = i;
          }
        }
      } else {
        for (let i = 0; i < count; i++) {
          const dot = px * sx[i] + py * sy[i] + pz * sz[i];
          const score = 1.0 - dot - bias[i];
          if (score < bestScore) {
            secondScore = bestScore;
            secondIdx = bestIdx;
            bestScore = score;
            bestIdx = i;
            bestDot = dot;
          } else if (score < secondScore) {
            secondScore = score;
            secondIdx = i;
          }
        }
      }

      // Exact geodesic-plane distance in radians from p to the dividing bisector between bestIdx & secondIdx
      let distToSeam = 1.0;
      if (activeLen > 1 && secondIdx !== bestIdx) {
        const dx = sx[secondIdx] - sx[bestIdx];
        const dy = sy[secondIdx] - sy[bestIdx];
        const dz = sz[secondIdx] - sz[bestIdx];
        const dLen = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dLen > 1e-6) {
          // score(best) <= score(second)  <=>  p·(second - best) <= bias(best) - bias(second)
          // With diff = bias(second) - bias(best), signed distance inside cell is (-diff - dotDiff) / dLen >= 0
          const diff = bias[secondIdx] - bias[bestIdx];
          const dotDiff = px * dx + py * dy + pz * dz;
          distToSeam = Math.max(0, (-diff - dotDiff) / dLen);
        }
      }

      // Treat The Shield wall latitude as a hard continental seam too!
      if (hasSouthDomains && hasNorthDomains) {
        distToSeam = Math.min(distToSeam, shieldDistRad);
      }

      const normDist = clamp(distToSeam / maxSeamRad, 0, 1);
      const centerCloseness = clamp((bestDot - 0.80) / 0.20, 0, 1);

      const pIdx = y * width + x;
      domainGrid[pIdx] = bestIdx;

      const off = pIdx * 4;
      idData[off] = bestIdx + 1;
      idData[off + 1] = 0;
      idData[off + 2] = 0;
      idData[off + 3] = 255;

      // R: sharp seam glow (1 at seam, 0 away), G: smooth SDF (0 at seam, 1 interior),
      // B: radial closeness to domain seat, A: southern wastes mask
      const sharpSeam = Math.pow(1.0 - clamp(distToSeam / 0.011, 0, 1), 1.6);
      seamData[off] = Math.round(sharpSeam * 255);
      seamData[off + 1] = Math.round(normDist * 255);
      seamData[off + 2] = Math.round(centerCloseness * 255);
      seamData[off + 3] = pixelIsSouth ? 255 : 0;
    }
  }

  const idTexture = new THREE.DataTexture(idData, width, height, THREE.RGBAFormat);
  idTexture.magFilter = THREE.NearestFilter;
  idTexture.minFilter = THREE.NearestFilter;
  idTexture.wrapS = THREE.RepeatWrapping;
  idTexture.wrapT = THREE.ClampToEdgeWrapping;
  idTexture.generateMipmaps = false;
  idTexture.flipY = false;
  idTexture.needsUpdate = true;

  const seamTexture = new THREE.DataTexture(seamData, width, height, THREE.RGBAFormat);
  seamTexture.magFilter = THREE.LinearFilter;
  seamTexture.minFilter = THREE.LinearFilter;
  seamTexture.wrapS = THREE.RepeatWrapping;
  seamTexture.wrapT = THREE.ClampToEdgeWrapping;
  seamTexture.generateMipmaps = false;
  seamTexture.flipY = false;
  seamTexture.needsUpdate = true;

  const colorTexture = new THREE.DataTexture(colorData, DOMAIN_TEX_SIZE, 1, THREE.RGBAFormat);
  colorTexture.magFilter = THREE.NearestFilter;
  colorTexture.minFilter = THREE.NearestFilter;
  colorTexture.wrapS = THREE.ClampToEdgeWrapping;
  colorTexture.wrapT = THREE.ClampToEdgeWrapping;
  colorTexture.generateMipmaps = false;
  colorTexture.flipY = false;
  colorTexture.needsUpdate = true;

  return {
    idTexture,
    seamTexture,
    colorTexture,
    domainGrid,
    domainIdToIndex,
    indexToDomainId,
    dispose: () => {
      idTexture.dispose();
      seamTexture.dispose();
      colorTexture.dispose();
    },
  };
}

/**
 * O(1) exact domain ID lookup from a SphereGeometry raycast UV coordinate.
 */
export function lookupDomainIdAtUV(atlas: VoronoiAtlas, u: number, v: number): string | null {
  const wrappedU = ((u % 1) + 1) % 1;
  const clampedV = clamp(v, 0, 0.999999);
  const px = Math.min(VORONOI_WIDTH - 1, Math.floor(wrappedU * VORONOI_WIDTH));
  const py = Math.min(VORONOI_HEIGHT - 1, Math.floor(clampedV * VORONOI_HEIGHT));
  const idx = atlas.domainGrid[py * VORONOI_WIDTH + px];
  return atlas.indexToDomainId[idx] ?? null;
}
