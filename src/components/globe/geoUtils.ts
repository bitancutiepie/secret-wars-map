import * as THREE from 'three';

export const GLOBE_RADIUS = 1.8;
export const SHIELD_LATITUDE = -32;
export const DEG2RAD = Math.PI / 180;
export const RAD2DEG = 180 / Math.PI;

export function clamp(value: number, min: number, max: number): number {
  return value < min ? min : value > max ? max : value;
}

/**
 * Converts geographic latitude/longitude (degrees) into a 3D point matching
 * Three.js SphereGeometry(radius) exact UV & vertex convention:
 *   u = (lon + 180) / 360, v = (lat + 90) / 180
 *   phi = u * 2 * PI, theta = (1 - v) * PI
 */
export function latLonToVec3(
  lat: number,
  lon: number,
  radius: number = GLOBE_RADIUS,
  target: THREE.Vector3 = new THREE.Vector3()
): THREE.Vector3 {
  const u = (lon + 180) / 360;
  const v = (lat + 90) / 180;
  const phi = u * Math.PI * 2;
  const theta = (1 - v) * Math.PI;
  const sinTheta = Math.sin(theta);

  target.set(
    -radius * Math.cos(phi) * sinTheta,
    radius * Math.cos(theta),
    radius * Math.sin(phi) * sinTheta
  );
  return target;
}

export function latLonToUnitXYZ(lat: number, lon: number): [number, number, number] {
  const u = (lon + 180) / 360;
  const v = (lat + 90) / 180;
  const phi = u * Math.PI * 2;
  const theta = (1 - v) * Math.PI;
  const sinTheta = Math.sin(theta);
  return [
    -Math.cos(phi) * sinTheta,
    Math.cos(theta),
    Math.sin(phi) * sinTheta,
  ];
}

/**
 * Exact inverse of latLonToVec3.
 */
export function vec3ToLatLon(vec: THREE.Vector3): { lat: number; lon: number } {
  const len = vec.length();
  if (len < 1e-6) return { lat: 0, lon: 0 };
  const lat = Math.asin(clamp(vec.y / len, -1, 1)) * RAD2DEG;
  let phi = Math.atan2(vec.z, -vec.x);
  if (phi < 0) phi += Math.PI * 2;
  const u = phi / (Math.PI * 2);
  let lon = u * 360 - 180;
  if (lon > 180) lon -= 360;
  return { lat, lon };
}

/**
 * Builds a tangent basis (east, north, normal) anchored at a surface point.
 */
export function getSurfaceFrame(
  lat: number,
  lon: number
): { normal: THREE.Vector3; east: THREE.Vector3; north: THREE.Vector3; quaternion: THREE.Quaternion } {
  const normal = latLonToVec3(lat, lon, 1).normalize();
  const worldUp = Math.abs(normal.y) > 0.96 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(0, 1, 0);
  const east = new THREE.Vector3().crossVectors(worldUp, normal).normalize();
  const north = new THREE.Vector3().crossVectors(normal, east).normalize();
  const rot = new THREE.Matrix4().makeBasis(east, normal, north.clone().negate());
  const quaternion = new THREE.Quaternion().setFromRotationMatrix(rot);
  return { normal, east, north, quaternion };
}

/**
 * Great-circle angular distance (radians) between two lat/lon coordinates.
 */
export function angularDistanceRad(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const [x1, y1, z1] = latLonToUnitXYZ(lat1, lon1);
  const [x2, y2, z2] = latLonToUnitXYZ(lat2, lon2);
  return Math.acos(clamp(x1 * x2 + y1 * y2 + z1 * z2, -1, 1));
}
