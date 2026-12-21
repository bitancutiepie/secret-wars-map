// Pure WebGL1/WebGL2-safe GLSL shaders for God Emperor Doom's Royal Atlas

export const BATTLEWORLD_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalDir;

  void main() {
    vUv = uv;
    vLocalDir = normalize(position);
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const BATTLEWORLD_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform sampler2D uAlbedo;
  uniform sampler2D uBump;
  uniform sampler2D uEmissive;
  uniform sampler2D uIdTex;
  uniform sampler2D uSeamTex;
  uniform sampler2D uDomainColorTex;
  uniform sampler2D uDomainStateTex;

  uniform vec3 uSunDir;
  uniform vec3 uDoomstadtDir;
  uniform vec3 uManhattanDir;
  uniform float uTime;
  uniform float uPhase; // 0.0 = incursion, 1.0 = reign, 2.0 = siege
  uniform float uFilterActive; // 0.0 = no faction filter, 1.0 = filtering active
  uniform float uShieldVisible;
  uniform vec2 uTexelSize;

  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalDir;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float noise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    // Domain ID lookup (NearestFilter DataTexture, exact 1..N stored in R)
    float rawId = texture2D(uIdTex, vUv).r * 255.0;
    float idSlot = (floor(rawId + 0.5) + 0.5) / 64.0;

    vec4 domainColorInfo = texture2D(uDomainColorTex, vec2(idSlot, 0.5));
    vec4 domainState = texture2D(uDomainStateTex, vec2(idSlot, 0.5));

    vec3 dColor = domainColorInfo.rgb;
    float isSouthDomain = domainColorInfo.a;
    float hoverAmt = domainState.r;
    float selectAmt = domainState.g;
    float filterMatch = domainState.b; // 0.0 = dim, 0.5 = neutral, 1.0 = match
    float isFlagship = domainState.a;

    // Seamless SDF & plate gradients
    vec4 seamInfo = texture2D(uSeamTex, vUv);
    float sharpSeam = seamInfo.r;       // 1 at suture seam
    float sdf = seamInfo.g;             // 0 at seam -> 1 interior
    float centerGlow = seamInfo.b;      // 1 near seat of power
    float southMask = seamInfo.a;

    // Base planetary textures (dark slate marble + gold veins)
    vec3 albedoSample = texture2D(uAlbedo, vUv).rgb;
    vec3 emissiveSample = texture2D(uEmissive, vUv).rgb;

    // Phase weights (smooth continuous blending if animated)
    float wIncursion = clamp(1.0 - abs(uPhase - 0.0), 0.0, 1.0);
    float wReign = clamp(1.0 - abs(uPhase - 1.0), 0.0, 1.0);
    float wSiege = clamp(1.0 - abs(uPhase - 2.0), 0.0, 1.0);

    // 4-tap central-difference bump perturbation (WebGL1/WebGL2 safe)
    float epsU = 1.0 / 1024.0;
    float epsV = 1.0 / 512.0;
    float bL = texture2D(uBump, vUv - vec2(epsU, 0.0)).r;
    float bR = texture2D(uBump, vUv + vec2(epsU, 0.0)).r;
    float bD = texture2D(uBump, vUv - vec2(0.0, epsV)).r;
    float bU = texture2D(uBump, vUv + vec2(0.0, epsV)).r;

    // Also carve subtle stitched bevel trench along domain suture borders
    float sL = texture2D(uSeamTex, vUv - vec2(uTexelSize.x, 0.0)).g;
    float sR = texture2D(uSeamTex, vUv + vec2(uTexelSize.x, 0.0)).g;
    float sD = texture2D(uSeamTex, vUv - vec2(0.0, uTexelSize.y)).g;
    float sU = texture2D(uSeamTex, vUv + vec2(0.0, uTexelSize.y)).g;

    float gradU = (bR - bL) * 2.8 + (sR - sL) * 1.15;
    float gradV = (bU - bD) * 2.8 + (sU - sD) * 1.15;

    vec3 N = normalize(vWorldNormal);
    vec3 refUp = abs(N.y) > 0.96 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
    vec3 T = normalize(cross(refUp, N));
    vec3 B = normalize(cross(N, T));
    vec3 perturbedN = normalize(N - T * gradU - B * gradV);

    // Blend slate marble with domain's curated heraldic tint (rich, never muddy or neon)
    float lum = dot(albedoSample, vec3(0.299, 0.587, 0.114));
    vec3 marbleDark = mix(vec3(0.045, 0.058, 0.072), albedoSample * 1.18, 0.85);
    float domainTintWeight = 0.28 + lum * 0.22 + isFlagship * 0.06;
    vec3 baseColor = mix(marbleDark, dColor * (0.52 + lum * 0.95), domainTintWeight);

    // Slight darkening inside Southern Wastes so civilized Battleworld pops crisply
    float southDarken = mix(1.0, 0.72, southMask * 0.7 + isSouthDomain * 0.3);
    baseColor *= southDarken;

    // Subtle border bevel shading (sunken forged channel between plates)
    float bevel = smoothstep(0.0, 0.22, sdf);
    baseColor *= mix(0.68, 1.04, bevel);

    // Smooth inner cell mask: fades strictly to 0 across >= 1.2 Voronoi texels so the
    // NearestFilter ID transition hides 100% inside the smooth anti-aliased SDF seam!
    float idInnerMask = smoothstep(0.06, 0.18, sdf);
    float effHover = hoverAmt * idInnerMask;
    float effSelect = selectAmt * idInnerMask;

    // Highlight active hover / selection / faction filter (regal, never blowing out white)
    float effFilterMatch = mix(0.5, filterMatch, idInnerMask);
    float dimFactor = mix(1.0, mix(0.36, 1.04, effFilterMatch), uFilterActive);
    vec3 activeTint = mix(
      baseColor,
      dColor * 1.12 + vec3(0.03, 0.08, 0.06),
      clamp(effHover * 0.16 + effSelect * 0.24, 0.0, 0.34)
    );
    baseColor = activeTint * mix(dimFactor, 1.0, clamp(effHover + effSelect, 0.0, 1.0));

    // Lighting: warm golden key from The Sun + cool emerald bounce + soft ambient
    vec3 L = normalize(uSunDir);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 H = normalize(L + V);

    float NdotL = dot(perturbedN, L);
    float diff = smoothstep(-0.22, 0.92, NdotL);
    float wrapDiff = clamp((NdotL + 0.55) / 1.55, 0.0, 1.0);

    vec3 keyColor = mix(vec3(1.05, 0.84, 0.62), vec3(1.12, 0.98, 0.78), wReign);
    keyColor = mix(keyColor, vec3(1.15, 0.74, 0.56), wSiege * 0.6);

    vec3 ambientCool = vec3(0.18, 0.24, 0.24);
    float hemi = clamp(perturbedN.y * 0.5 + 0.5, 0.0, 1.0);
    vec3 emeraldBounce = mix(vec3(0.05, 0.11, 0.09), vec3(0.10, 0.24, 0.18), hemi);
    float museumFill = clamp(dot(perturbedN, V), 0.0, 1.0) * 0.26;

    // Subtle specular sheen across carved marble plates
    float specPow = mix(22.0, 56.0, bevel);
    float spec = pow(max(dot(perturbedN, H), 0.0), specPow) * (0.14 + lum * 0.24) * (0.4 + diff * 0.6);
    vec3 specColor = mix(vec3(0.86, 0.72, 0.45), vec3(0.28, 0.86, 0.64), 0.28);

    vec3 lit = baseColor * (ambientCool + emeraldBounce + museumFill + keyColor * (wrapDiff * 0.88 + diff * 0.34)) + spec * specColor;

    // Engraved brass antique-gold latitude/longitude cartographic graticule
    float latDeg = asin(clamp(vLocalDir.y, -1.0, 1.0)) * 57.2957795;
    float lonDeg = atan(-vLocalDir.z, vLocalDir.x) * 57.2957795;
    float latGrid = abs(fract(latDeg / 30.0 + 0.5) - 0.5);
    float lonGrid = abs(fract(lonDeg / 30.0 + 0.5) - 0.5);
    float poleFade = smoothstep(82.0, 62.0, abs(latDeg));
    float gridLine = max(
      1.0 - smoothstep(0.008, 0.022, latGrid),
      (1.0 - smoothstep(0.006, 0.018, lonGrid)) * poleFade
    );
    vec3 brassGridColor = vec3(0.79, 0.64, 0.36);
    lit = mix(lit, lit + brassGridColor * 0.22, gridLine * 0.36 * dimFactor);

    // Emissive city constellations & subtle emerald/gold magma fissures (stronger on night side)
    float nightMask = smoothstep(0.32, -0.35, NdotL);
    float cityGlow = mix(0.32, 1.05, nightMask);
    vec3 cityTint = emissiveSample * cityGlow * dimFactor;
    lit += cityTint * vec3(0.95, 1.02, 0.88) * (0.48 + wReign * 0.14);

    // ---- STITCHED VORONOI SEAM BORDERS (Crisp Engraved Gold/Emerald Filigree) ----
    float coreSeam = 1.0 - smoothstep(0.0, 0.075, sdf);
    float thinSeam = 1.0 - smoothstep(0.0, 0.155, sdf);
    float haloSeam = 1.0 - smoothstep(0.0, 0.30, sdf);

    // Animated traveling energy wave along stitched borders
    float seamNoise = noise2(vec2(lonDeg * 0.18 + uTime * 0.25, latDeg * 0.18 - uTime * 0.18));
    float shimmer = 0.78 + 0.22 * sin(uTime * 1.3 + latDeg * 0.14 + lonDeg * 0.11);

    // Phase-specific border palettes
    vec3 goldFiligree = vec3(0.84, 0.68, 0.38);
    vec3 emeraldOrder = vec3(0.18, 0.78, 0.54);
    vec3 incursionAmber = vec3(0.96, 0.42, 0.16);
    vec3 siegeCrimson = vec3(0.88, 0.24, 0.18);

    // Base seam color morphs across timeline phases
    vec3 reignSeamCol = mix(goldFiligree, emeraldOrder, 0.28 + 0.22 * sin(uTime * 0.85 + centerGlow * 3.0));
    vec3 incSeamCol = mix(incursionAmber, vec3(0.92, 0.68, 0.32), seamNoise);
    float siegeWave = smoothstep(0.1, 0.9, sin((latDeg * 0.12 - uTime * 2.2) + seamNoise * 2.5) * 0.5 + 0.5);
    vec3 siegeSeamCol = mix(goldFiligree, siegeCrimson, 0.38 + 0.46 * siegeWave);

    vec3 seamColor = reignSeamCol * wReign + incSeamCol * wIncursion + siegeSeamCol * wSiege;

    // Gentle highlight confined strictly INSIDE the smooth SDF border (zero stair-steps!)
    float innerRim = smoothstep(0.06, 0.16, sdf) * (1.0 - smoothstep(0.16, 0.42, sdf));
    float innerWash = (1.0 - smoothstep(0.08, 0.52, sdf)) * idInnerMask;
    vec3 selGlowCol = mix(emeraldOrder, goldFiligree, selectAmt * 0.55);

    float seamPulse = 0.82 + 0.18 * shimmer;
    float incFlicker = wIncursion * (0.35 + 0.45 * smoothstep(0.25, 0.85, seamNoise));

    // Apply hairline antique-gold seam border (consistent width, silky anti-aliased)
    lit += seamColor * coreSeam * (0.52 + incFlicker * 0.32) * mix(dimFactor, 1.0, clamp(effHover + effSelect, 0.0, 1.0));
    lit += seamColor * thinSeam * 0.16 * seamPulse * dimFactor;
    lit += emeraldOrder * haloSeam * 0.045 * (wReign * 1.0 + wIncursion * 0.35 + wSiege * 0.5) * dimFactor;

    // Refined inner highlight bevel for hovered / selected domains (preserves marble & label contrast!)
    lit += selGlowCol * innerRim * (effHover * 0.28 + effSelect * 0.52);
    lit += selGlowCol * innerWash * (effHover * 0.06 + effSelect * 0.10);

    // Subtle selected domain seat pulse (restrained, regal radar ring)
    if (effSelect > 0.01) {
      float seatRing = 1.0 - smoothstep(0.0, 0.075, abs(centerGlow - fract(uTime * 0.34)));
      lit += mix(goldFiligree, emeraldOrder, 0.45) * (centerGlow * 0.08 + seatRing * 0.14) * effSelect;
    }

    // ---- PHASE SIGNATURE GEOGRAPHIC FX ----
    // 1. Incursion fractures rippling outward from Manhattan stitched core
    if (wIncursion > 0.01) {
      float manhattanDot = dot(vLocalDir, normalize(uManhattanDir));
      float riftDist = acos(clamp(manhattanDot, -1.0, 1.0));
      float ripple = smoothstep(0.02, 0.0, abs(fract(riftDist * 2.2 - uTime * 0.35) - 0.5) - 0.44);
      float riftMask = smoothstep(0.95, 0.12, riftDist);
      lit += vec3(1.0, 0.42, 0.18) * (ripple * 0.38 + smoothstep(0.28, 0.0, riftDist) * 0.22) * riftMask * wIncursion;
    }

    // 2. Reign imperial pulse radiating serenely from Doomstadt polar seat
    if (wReign > 0.01) {
      float doomDot = dot(vLocalDir, normalize(uDoomstadtDir));
      float doomDist = acos(clamp(doomDot, -1.0, 1.0));
      float crownGlow = smoothstep(0.55, 0.0, doomDist);
      float calmPulse = 0.72 + 0.28 * sin(uTime * 1.1 - doomDist * 4.0);
      lit += vec3(0.22, 0.85, 0.58) * crownGlow * 0.18 * calmPulse * wReign;
    }

    // 3. Siege breach glow along The Shield (-32 deg) & marching fire toward Doomstadt
    float shieldLine = 1.0 - smoothstep(0.0, 1.35, abs(latDeg + 32.0));
    if (uShieldVisible > 0.1) {
      vec3 shieldGlowCol = mix(emeraldOrder, vec3(0.98, 0.36, 0.18), wSiege * 0.82);
      // Localized breach arc near lon -20..25 during siege
      float breachArc = smoothstep(38.0, 0.0, abs(lonDeg + 12.0));
      float breachPulse = 0.65 + 0.35 * sin(uTime * 4.8 + lonDeg * 0.4);
      lit += shieldGlowCol * shieldLine * (0.28 * wReign + 0.48 * wIncursion + (0.42 + 0.95 * breachArc * breachPulse) * wSiege);
    }

    if (wSiege > 0.01) {
      float northwardWave = smoothstep(0.82, 1.0, sin((latDeg * 0.09 - uTime * 1.65) + seamNoise * 1.5));
      lit += siegeCrimson * sharpSeam * northwardWave * 0.55 * wSiege;
    }

    // Crisp Fresnel atmospheric rim hugging the globe edge
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.2);
    vec3 rimReign = mix(vec3(0.14, 0.74, 0.52), vec3(0.88, 0.72, 0.42), clamp(NdotL * 0.5 + 0.5, 0.0, 1.0));
    vec3 rimInc = mix(vec3(0.95, 0.38, 0.18), vec3(0.24, 0.72, 0.54), clamp(NdotL * 0.5 + 0.5, 0.0, 1.0));
    vec3 rimSiege = mix(vec3(0.88, 0.24, 0.18), vec3(0.18, 0.72, 0.50), smoothstep(-0.2, 0.8, N.y));
    vec3 rimColor = rimReign * wReign + rimInc * wIncursion + rimSiege * wSiege;
    lit += rimColor * fresnel * 0.68;

    // Soft highlight shoulder keeps gold & emerald hues saturated (never clipping #FFFFFF)
    lit = lit / (vec3(1.0) + max(lit - vec3(0.68), vec3(0.0)) * 0.92);

    gl_FragColor = vec4(lit, 1.0);
  }
`;

export const ATMOSPHERE_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vWorldPos;

  void main() {
    vNormal = normalize(mat3(modelMatrix) * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

export const ATMOSPHERE_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform vec3 uSunDir;
  uniform float uPhase;

  varying vec3 vNormal;
  varying vec3 vWorldPos;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    // BackSide shell larger than the globe: dot(N, -V) is 0 at outer silhouette
    // edge (zero hard halo) and rises smoothly toward the occluded globe limb.
    float rim = max(dot(N, -V), 0.0);
    float intensity = pow(clamp(rim / 0.56, 0.0, 1.0), 2.8);

    float wInc = clamp(1.0 - abs(uPhase - 0.0), 0.0, 1.0);
    float wReign = clamp(1.0 - abs(uPhase - 1.0), 0.0, 1.0);
    float wSiege = clamp(1.0 - abs(uPhase - 2.0), 0.0, 1.0);

    float sunSide = smoothstep(-0.3, 0.8, dot(N, normalize(uSunDir)));

    vec3 reignCol = mix(vec3(0.11, 0.62, 0.44), vec3(0.86, 0.70, 0.39), sunSide * 0.62);
    vec3 incCol = mix(vec3(0.92, 0.36, 0.16), vec3(0.24, 0.76, 0.56), sunSide * 0.45);
    vec3 siegeCol = mix(vec3(0.78, 0.20, 0.16), vec3(0.88, 0.64, 0.32), sunSide * 0.48);

    vec3 col = reignCol * wReign + incCol * wInc + siegeCol * wSiege;
    gl_FragColor = vec4(col * intensity * 1.15, intensity * 0.68);
  }
`;

export const SUN_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPos;
  varying vec3 vWorldPos;

  void main() {
    vPos = normalize(position);
    vNormal = normalize(mat3(modelMatrix) * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

export const SUN_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform float uPhase;

  varying vec3 vNormal;
  varying vec3 vPos;
  varying vec3 vWorldPos;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise3(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(
        mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
        mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x),
        f.y
      ),
      mix(
        mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
        mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x),
        f.y
      ),
      f.z
    );
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.52;
    for (int i = 0; i < 4; i++) {
      v += a * noise3(p);
      p = p * 2.15 + vec3(1.7, 9.2, 3.4);
      a *= 0.48;
    }
    return v;
  }

  void main() {
    float speed = mix(0.45, 0.25, clamp(uPhase, 0.0, 1.0));
    float n = fbm(vPos * 3.8 + vec3(uTime * speed, -uTime * speed * 0.7, uTime * speed * 0.45));
    float n2 = fbm(vPos * 7.2 - vec3(uTime * 0.5, uTime * 0.32, 0.0));
    float plasma = clamp(n * 0.7 + n2 * 0.45, 0.0, 1.0);

    vec3 V = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - max(dot(normalize(vNormal), V), 0.0), 2.1);

    vec3 deepAmber = vec3(0.86, 0.28, 0.06);
    vec3 goldFlare = vec3(1.0, 0.72, 0.24);
    vec3 whiteCore = vec3(1.0, 0.96, 0.80);

    vec3 col = mix(deepAmber, goldFlare, smoothstep(0.22, 0.68, plasma));
    col = mix(col, whiteCore, smoothstep(0.68, 0.95, plasma));
    col += vec3(1.0, 0.52, 0.16) * fresnel * 0.85;

    gl_FragColor = vec4(col * 1.35, 1.0);
  }
`;

export const SHIELD_BAND_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying float vLon;

  void main() {
    vUv = uv;
    vLon = atan(-position.z, position.x) * 57.2957795;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const SHIELD_BAND_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform float uPhase;
  uniform float uHighlight;

  varying vec2 vUv;
  varying float vLon;

  void main() {
    float wSiege = clamp(1.0 - abs(uPhase - 2.0), 0.0, 1.0);
    float wInc = clamp(1.0 - abs(uPhase - 0.0), 0.0, 1.0);

    float verticalFade = sin(vUv.y * 3.14159);
    float hexWave = 0.72 + 0.28 * sin(vLon * 1.2 + uTime * 2.2) * cos(vUv.y * 14.0 - uTime * 1.4);

    vec3 emeraldCol = vec3(0.18, 0.84, 0.58);
    vec3 goldCol = vec3(0.90, 0.74, 0.42);
    vec3 breachCol = vec3(0.98, 0.28, 0.16);

    float breach = smoothstep(32.0, 0.0, abs(vLon + 12.0)) * wSiege;
    float crack = smoothstep(0.75, 0.96, sin(vLon * 2.4 + uTime * 6.5) * cos(vUv.y * 22.0));

    vec3 baseCol = mix(emeraldCol, goldCol, 0.25 + 0.35 * sin(vLon * 0.12 - uTime * 0.6));
    baseCol = mix(baseCol, breachCol, breach * (0.65 + 0.35 * crack) + wInc * 0.18);
    baseCol += goldCol * uHighlight * 0.45;

    float alpha = verticalFade * (0.36 + 0.28 * hexWave + breach * 0.38 + uHighlight * 0.3);
    gl_FragColor = vec4(baseCol * (1.1 + breach * 0.9 + uHighlight * 0.6), clamp(alpha, 0.0, 0.92));
  }
`;

export const ARC_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const ARC_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform vec3 uColor;
  uniform vec3 uAccent;
  uniform float uTime;
  uniform float uSpeed;
  uniform float uFreq;
  uniform float uOpacity;
  uniform float uStyle; // 0 = patrol, 1 = alliance, 2 = invasion, 3 = rift

  varying vec2 vUv;

  void main() {
    float t = vUv.x;
    float endFade = smoothstep(0.0, 0.12, t) * smoothstep(1.0, 0.88, t);

    // Animated traveling luminous packets along arc
    float flow = fract(t * uFreq - uTime * uSpeed);
    float pulse = pow(smoothstep(0.0, 0.25, flow) * smoothstep(0.88, 0.25, flow), 1.8);

    // Rift arcs get subtle electric crackle variation
    float crackle = 1.0;
    if (uStyle > 2.5) {
      crackle = 0.68 + 0.52 * smoothstep(0.35, 0.9, sin(t * 58.0 - uTime * 9.0) * cos(t * 31.0 + uTime * 5.2));
    }

    vec3 col = mix(uColor, uAccent, pulse * 0.85);
    float alpha = endFade * uOpacity * (0.28 + pulse * 0.88) * crackle;

    gl_FragColor = vec4(col * (1.1 + pulse * 0.65), clamp(alpha, 0.0, 0.95));
  }
`;
