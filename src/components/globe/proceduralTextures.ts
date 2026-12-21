import * as THREE from 'three';

function hash2D(x: number, y: number): number {
  const h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return h - Math.floor(h);
}

/**
 * Periodic value noise wrapping seamlessly horizontally for equirectangular maps.
 */
function periodicNoise(u: number, v: number, freqX: number, freqY: number): number {
  const x = u * freqX;
  const y = v * freqY;
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);

  const x0 = ((ix % freqX) + freqX) % freqX;
  const x1 = (x0 + 1) % freqX;

  const n00 = hash2D(x0, iy);
  const n10 = hash2D(x1, iy);
  const n01 = hash2D(x0, iy + 1);
  const n11 = hash2D(x1, iy + 1);

  const nx0 = n00 + (n10 - n00) * sx;
  const nx1 = n01 + (n11 - n01) * sx;
  return nx0 + (nx1 - nx0) * sy;
}

function fbmPeriodic(u: number, v: number, baseFreqX: number, baseFreqY: number): number {
  let sum = 0;
  let amp = 0.5;
  let fx = baseFreqX;
  let fy = baseFreqY;
  for (let i = 0; i < 4; i++) {
    sum += periodicNoise(u, v, fx, fy) * amp;
    fx *= 2;
    fy *= 2;
    amp *= 0.5;
  }
  return sum;
}

export interface ProceduralTextureSet {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
  emissive: THREE.CanvasTexture;
  dispose: () => void;
}

/**
 * Creates museum-grade dark slate marble + antique gold vein fallback textures
 * rendered immediately on frame 0 before (or if) raster PNG assets load.
 */
export function createProceduralPlanetTextures(width = 512, height = 256): ProceduralTextureSet {
  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = width;
  albedoCanvas.height = height;
  const albedoCtx = albedoCanvas.getContext('2d')!;
  const albedoImg = albedoCtx.createImageData(width, height);

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bumpCtx = bumpCanvas.getContext('2d')!;
  const bumpImg = bumpCtx.createImageData(width, height);

  const emissiveCanvas = document.createElement('canvas');
  emissiveCanvas.width = width;
  emissiveCanvas.height = height;
  const emissiveCtx = emissiveCanvas.getContext('2d')!;
  const emissiveImg = emissiveCtx.createImageData(width, height);

  for (let y = 0; y < height; y++) {
    const v = (y + 0.5) / height;
    const lat = 90 - v * 180;
    const isSouth = lat < -32;
    const polarFactor = Math.max(0, (Math.abs(lat) - 62) / 28);

    for (let x = 0; x < width; x++) {
      const u = (x + 0.5) / width;
      const n1 = fbmPeriodic(u, v, 8, 4);
      const n2 = fbmPeriodic(u + 0.37, v + 0.19, 16, 8);
      const ridge = 1.0 - Math.abs(n1 * 2.0 - 1.0);
      const fine = periodicNoise(u, v, 48, 24);
      const vein = Math.pow(Math.max(0, ridge - 0.68) / 0.32, 2.2);

      // Slate-marble elevation
      const land = Math.max(0, Math.min(1, (n1 * 0.72 + n2 * 0.28 - 0.22) * 1.45));
      const heightVal = Math.max(0, Math.min(1, land * 0.75 + ridge * 0.18 + fine * 0.07));

      // Dark slate marble continents + deep obsidian ocean trenches
      let r = 13 + land * 22 + fine * 6 + vein * 36;
      let g = 19 + land * 26 + fine * 7 + vein * 30;
      let b = 24 + land * 28 + fine * 8 + vein * 14;

      // Subtle cool mineral strata near Doomstadt polar crown
      if (lat > 58) {
        r += polarFactor * 16;
        g += polarFactor * 24;
        b += polarFactor * 18;
      }

      // Faint scorched mineral hue below The Shield
      if (isSouth) {
        r = r * 0.85 + 14;
        g = g * 0.82 + 8;
        b = b * 0.78 + 6;
      }

      const idx = (y * width + x) * 4;
      albedoImg.data[idx] = Math.min(255, Math.round(r));
      albedoImg.data[idx + 1] = Math.min(255, Math.round(g));
      albedoImg.data[idx + 2] = Math.min(255, Math.round(b));
      albedoImg.data[idx + 3] = 255;

      const bv = Math.round(heightVal * 255);
      bumpImg.data[idx] = bv;
      bumpImg.data[idx + 1] = bv;
      bumpImg.data[idx + 2] = bv;
      bumpImg.data[idx + 3] = 255;

      // Delicate emerald/gold fissure veins & faint city-cluster stars
      const citySpark = land > 0.48 && fine > 0.87 && n2 > 0.56 ? (fine - 0.87) / 0.13 : 0;
      const eR = vein * 115 + citySpark * 225;
      const eG = vein * 145 + citySpark * 195;
      const eB = vein * 72 + citySpark * 115;

      emissiveImg.data[idx] = Math.min(255, Math.round(eR));
      emissiveImg.data[idx + 1] = Math.min(255, Math.round(eG));
      emissiveImg.data[idx + 2] = Math.min(255, Math.round(eB));
      emissiveImg.data[idx + 3] = 255;
    }
  }

  albedoCtx.putImageData(albedoImg, 0, 0);
  bumpCtx.putImageData(bumpImg, 0, 0);
  emissiveCtx.putImageData(emissiveImg, 0, 0);

  const configure = (canvas: HTMLCanvasElement, isColor: boolean): THREE.CanvasTexture => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = 4;
    if (isColor) {
      tex.colorSpace = THREE.SRGBColorSpace;
    }
    tex.needsUpdate = true;
    return tex;
  };

  const albedo = configure(albedoCanvas, true);
  const bump = configure(bumpCanvas, false);
  const emissive = configure(emissiveCanvas, true);

  return {
    albedo,
    bump,
    emissive,
    dispose: () => {
      albedo.dispose();
      bump.dispose();
      emissive.dispose();
    },
  };
}

/**
 * Generates a soft radial glow texture for sun corona, polar beacon, and crisp stars.
 */
export function createRadialGlowTexture(
  stops: Array<[number, string]>,
  size = 128
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  for (const [offset, color] of stops) {
    grad.addColorStop(offset, color);
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Subtle engraved dashed line / star cross flare for Knowhere & Doomstadt beacon.
 */
export function createFlareStarTexture(size = 128): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const half = size / 2;

  const core = ctx.createRadialGradient(half, half, 0, half, half, half * 0.45);
  core.addColorStop(0, 'rgba(255, 248, 224, 1)');
  core.addColorStop(0.28, 'rgba(232, 198, 128, 0.55)');
  core.addColorStop(1, 'rgba(232, 198, 128, 0)');
  ctx.fillStyle = core;
  ctx.fillRect(0, 0, size, size);

  // Delicate 4-point compass spike rays
  ctx.save();
  ctx.translate(half, half);
  for (let i = 0; i < 4; i++) {
    const spike = ctx.createLinearGradient(0, 0, half, 0);
    spike.addColorStop(0, 'rgba(255, 246, 214, 0.72)');
    spike.addColorStop(0.4, 'rgba(224, 190, 118, 0.25)');
    spike.addColorStop(1, 'rgba(224, 190, 118, 0)');
    ctx.fillStyle = spike;
    ctx.beginPath();
    ctx.moveTo(0, -1.6);
    ctx.lineTo(half * 0.96, 0);
    ctx.lineTo(0, 1.6);
    ctx.closePath();
    ctx.fill();
    ctx.rotate(Math.PI / 2);
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
