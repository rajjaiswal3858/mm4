// @ts-nocheck
/* eslint-disable */
// ImageCircleScatter engine — WebGL2 particle "scatter/gather" slideshow driven by scroll progress.
// Ported verbatim from the original compiled Vue composable (places page). The original closure is kept
// intact (minified identifiers included) for exact behavioural fidelity; Vue reactivity primitives are
// replaced by the tiny shims in createScatterEngine() below (ref → {value}, onMounted/onUnmounted/watch).

const qa = { slides: void 0, src: () => [] },
  Za = {
    grid: () => ({ cols: 1080, rows: 0 }),
    dotSizePx: 1,
    maxParticleCount: 5e5,
    background: "transparent",
    height: void 0,
  },
  eo = {
    continuous: !1,
    debug: !1,
    transitionDisappearDurationMs: 3600,
    transitionAppearDelayMs: 0,
    appearTriggerProgress: 1,
    firstSlideScrollPhaseRatio: 0.5,
    firstSlideAutoDurationMs: 1200,
    firstSlideScrollToAutoEasing: "easeInOutExpo",
    firstSlideAutoToScrollDurationMs: 1200,
    firstSlideAutoToScrollEasing: "easeInOutExpo",
    firstSlideIdleScatterProgress: 0.5,
    firstSlideScrollDelayRatio: 0.05,
    firstSlideInfluenceStretch: 0.2,
    firstSlideGatherAmountAtThreshold: 0.55,
    firstSlideDurationRatio: 2,
    firstSlideScatterDistance: 20,
    firstSlideGatherStagger: 0.1,
    firstSlideAffectedParticlesRatio: 2,
    easing: "easeOutCubic",
  },
  to = {
    randomness: 1.9,
    scatterDistance: 13,
    gatherCloudRadius: 0.8,
    particleBaseScale: 1.5,
    scatterGrowCoef: 0,
    gatherGrowCoef: -0.05,
    maxParticleScale: 50,
    parallaxStrength: 0.12,
    parallaxScale: 1.2,
    hoverSpeed: 0.5,
    hoverAmplitude: 0.5,
    firstSlideHoverAmplitude: 5,
  },
  ao = {
    cursorRadius: 0.3,
    cursorLerp: 0.168,
    particleTension: 7.8,
    cursorScatterStrength: 0.12,
    cursorTrailLength: 16,
    cursorTrailDecay: 0,
    cursorMixStrength: 0.12,
    cursorSpeedDeadzonePx: 18,
    cursorSpeedMaxPx: 800,
    cursorSpeedPower: 1.15,
    cursorStrengthFloor: 0.008,
    effectInfluenceStrength: 0.5,
    effectHighlightStrength: 0.2,
  },
  oo = {
    maxActiveLayers: 4,
    blendSigma: 0.16,
    manualBlendRiseMs: 85,
    manualBlendFallMs: 420,
    statefulDebug: !1,
  },
  ro = { ...qa, ...Za, ...eo, ...to, ...ao, ...oo },
  M = (t) => Math.min(1, Math.max(0, t)),
  Yt = 0.75,
  ut = {
    linear: (t) => t,
    easeInSine: (t) => 1 - Math.cos((t * Math.PI) / 2),
    easeOutSine: (t) => Math.sin((t * Math.PI) / 2),
    easeInOutSine: (t) => -(Math.cos(Math.PI * t) - 1) / 2,
    easeInQuad: (t) => t * t,
    easeOutQuad: (t) => 1 - Math.pow(1 - t, 2),
    easeInOutQuad: (t) =>
      t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2,
    easeInCubic: (t) => t * t * t,
    easeOutCubic: (t) => 1 - Math.pow(1 - t, 3),
    easeInOutCubic: (t) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
    easeInQuart: (t) => t * t * t * t,
    easeOutQuart: (t) => 1 - Math.pow(1 - t, 4),
    easeInOutQuart: (t) =>
      t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2,
    easeInQuint: (t) => t * t * t * t * t,
    easeOutQuint: (t) => 1 - Math.pow(1 - t, 5),
    easeInOutQuint: (t) =>
      t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2,
    easeInExpo: (t) => (t === 0 ? 0 : Math.pow(2, 10 * t - 10)),
    easeOutExpo: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
    easeInOutExpo: (t) =>
      t === 0
        ? 0
        : t === 1
          ? 1
          : t < 0.5
            ? Math.pow(2, 20 * t - 10) / 2
            : (2 - Math.pow(2, -20 * t + 10)) / 2,
  },
  no = {
    slides: void 0,
    src: void 0,
    progress: void 0,
    grid: () => ({ cols: 1080, rows: 0 }),
    dotSizePx: 1,
    maxParticleCount: 25e4,
    background: "transparent",
    height: void 0,
    continuous: !1,
    debug: !1,
    transitionTotalDurationMs: 900,
    transitionDisappearDurationMs: 900,
    transitionAppearDelayMs: 0,
    appearTriggerProgress: 0.55,
    firstSlideScrollPhaseRatio: 0.5,
    firstSlideAutoDurationMs: 4550,
    firstSlideScrollToAutoEasing: void 0,
    firstSlideAutoToScrollDurationMs: 0,
    firstSlideAutoToScrollEasing: void 0,
    firstSlideIdleScatterProgress: 11.5,
    firstSlideScrollDelayRatio: 0.15,
    firstSlideInfluenceStretch: 0.2,
    firstSlideGatherAmountAtThreshold: 0.2,
    firstSlideDurationRatio: 2,
    firstSlideScatterDistance: 60,
    firstSlideAffectedParticlesRatio: 11,
    easing: "easeInOutCubic",
    randomness: 1.9,
    scatterDistance: 13,
    particleBaseScale: 1.4142,
    maxParticleScale: 50,
    parallaxStrength: 0.12,
    parallaxScale: 1.2,
    hoverSpeed: 0.5,
    hoverAmplitude: 6,
    firstSlideHoverAmplitude: 6,
    blendSigma: 0.16,
    cursorRadius: 0.2,
    cursorLerp: 0.08,
    particleTension: 1,
    cursorScatterStrength: 0.6,
    cursorTrailLength: 8,
    cursorTrailDecay: 0.986,
    cursorMixStrength: 0.03,
    effectInfluenceStrength: 0.6,
    effectHighlightStrength: 0.22,
    maxActiveLayers: 4,
    manualBlendRiseMs: 85,
    manualBlendFallMs: 420,
    statefulDebug: !1,
  },
  io = { default: 10, sticky: 6, aggressive: 16, soft: 4 },
  so = {
    default: { before: 0.12, after: 0.12, weightBias: 1 },
    firstLike: { before: 0.18, after: 0.1, weightBias: 1.2 },
    calm: { before: 0.16, after: 0.16, weightBias: 0.9 },
    custom: { before: 0.12, after: 0.12, weightBias: 1 },
  },
  lo = {
    none: { inMs: 0, holdMs: 0, outMs: 0 },
    revealHold: { inMs: 520, holdMs: 380, outMs: 760 },
    pulse: { inMs: 420, holdMs: 180, outMs: 420 },
    custom: { inMs: 520, holdMs: 380, outMs: 760 },
  },
  co = 0.35,
  uo = 250,
  fo = 1.15,
  At = 0.01,
  mo = 0.01,
  go = `#version 300 es
precision highp float;
precision mediump int;
layout(location = 0) in vec2 a_corner;
uniform vec2  u_grid;
uniform float u_phase;
uniform vec2  u_resolution;
uniform float u_randomness;
uniform float u_scatterDistance;
uniform float u_particleBaseScale;
uniform vec2  u_coverScale;
uniform float u_parallaxOffset;
uniform float u_parallaxStrength;
uniform float u_parallaxScale;
uniform float u_hoverSpeed;
uniform float u_hoverAmplitude;
uniform float u_affectRatio;
uniform float u_cursorRadius;
uniform float u_cursorScatterStrength;
uniform float u_particleTension;
uniform float u_cursorMixStrength;
uniform float u_time;
uniform sampler2D u_forceTex;
uniform float u_effectInfluenceStrength;
out vec2 v_local;
out vec2 v_sampleUV;
out float v_scale;
out float v_effectHighlight;
float hash(float n) { return fract(sin(n) * 43758.5453123); }
float hash2(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float rayExitDistance(vec2 posClip, vec2 dirClip) {
  float big = 1e6;
  float tx = big;
  float ty = big;
  if (abs(dirClip.x) > 0.00001) {
    float bx = dirClip.x > 0.0 ? 1.16 : -1.16;
    tx = (bx - posClip.x) / dirClip.x;
    if (tx < 0.0) tx = big;
  }
  if (abs(dirClip.y) > 0.00001) {
    float by = dirClip.y > 0.0 ? 1.16 : -1.16;
    ty = (by - posClip.y) / dirClip.y;
    if (ty < 0.0) ty = big;
  }
  if (tx == big && ty == big) return 0.0;
  if (tx == big) return ty;
  if (ty == big) return tx;
  return min(tx, ty);
}
void main() {
  float cols = u_grid.x;
  float rows = u_grid.y;
  int instanceID = gl_InstanceID;
  float cellX = float(instanceID % int(cols));
  float cellY = float(instanceID / int(cols));
  vec2 cell = vec2(cellX, cellY);
  vec2 clipSpaceSize = vec2(2.0) / u_grid;
  vec2 cellCenterClip = (cell / u_grid) * 2.0 - 1.0 + (clipSpaceSize * 0.5);
  cellCenterClip.y *= -1.0;
  float rowForUV = rows - 1.0 - cellY;
  vec2 sampleUV = (vec2(cellX, rowForUV) + 0.5) / u_grid;

  float p = clamp(u_phase, 0.0, 1.0);
  p = smoothstep(0.0, 1.0, p);
  float h = hash2(cell * vec2(0.7548777, 1.5698403) + vec2(11.13, 17.41));
  float affectRatio = clamp(u_affectRatio, 0.0, 1.0);
  float affectMask = step(hash2(cell + vec2(31.7, 79.3)), affectRatio);
  p *= affectMask;

  float randomAmp = clamp(u_randomness, 0.0, 3.0);
  vec2 microJitter = vec2(hash2(cell + vec2(1.3, 5.7)) - 0.5, hash2(cell + vec2(8.9, 2.1)) - 0.5);
  vec2 clipJitter = microJitter * clipSpaceSize * randomAmp * mix(0.01, 0.75, p);

  vec2 hover = vec2(
    sin(u_time * u_hoverSpeed + hash2(cell + vec2(11.1, 3.7)) * 6.28),
    cos(u_time * u_hoverSpeed * 0.8 + hash2(cell + vec2(22.2, 9.1)) * 6.28)
  );
  vec2 hoverOffset = hover * clipSpaceSize * u_hoverAmplitude * p;
  cellCenterClip += clipJitter + hoverOffset;

  float ps = max(1.0, u_parallaxScale);
  vec2 uv = (sampleUV - 0.5) / ps + 0.5;
  uv = (uv - 0.5) * u_coverScale + 0.5;
  uv += vec2(0.0, -u_parallaxOffset * u_parallaxStrength);
  v_sampleUV = uv;

  vec2 offset = vec2(0.0);
  float randomAngle = hash2(cell * vec2(1.11, 3.73) + vec2(19.17, 4.11)) * 6.2831853;
  float screenAspect = u_resolution.x / u_resolution.y;

  vec2 radialDir = length(cellCenterClip) > 0.0001
    ? normalize(cellCenterClip)
    : vec2(cos(randomAngle), sin(randomAngle));
  vec2 dir = normalize(mix(vec2(cos(randomAngle), sin(randomAngle)), radialDir, 0.65));
  float chaos = clamp(randomAmp / 1.2, 0.0, 2.2);
  float angJ = (hash2(cell + vec2(47.7, 9.3)) - 0.5) * (1.2 * chaos);
  angJ += (hash2(cell * vec2(2.13, 0.97) + vec2(5.1, 13.3)) - 0.5) * (0.55 * chaos);
  float ca = cos(angJ);
  float sa = sin(angJ);
  mat2 rot = mat2(ca, -sa, sa, ca);




  
  vec2 dir2 = normalize(rot * dir);



  float scatterSpeed = mix(0.76, 1.36, hash2(cell + vec2(9.13, 2.71)));
  float scatterP = smoothstep(0.0, 1.0, pow(p, scatterSpeed));
  vec2 dirClip = vec2(dir2.x, dir2.y * screenAspect);
  float exitDist = rayExitDistance(cellCenterClip, dirClip);
  float distMul = mix(1.5, 2.5, hash2(cell + vec2(5.31, 7.77)));
  float overshoot = mix(0.1, 0.5, hash2(cell + vec2(2.03, 0.33)));
  overshoot += clamp(u_scatterDistance, 0.5, 80.0) * 0.08;
  float scatterDist = (exitDist + overshoot) * distMul;
  vec2 jitter = vec2(
    hash2(cell + vec2(1.00, 13.07)) - 0.5,
    hash2(cell + vec2(1.73, 17.91)) - 0.5
  );
  float jitterMul = mix(0.1, 1.15, hash2(cell + vec2(6.17, 4.49)));
  jitter *= jitterMul;
  vec2 ortho = vec2(-dir2.y, dir2.x);
  float wanderAmp = exitDist * mix(0.02, 0.22, hash2(cell + vec2(3.37, 8.33)));
  float wanderSign = hash2(cell + vec2(1.41, 5.55)) > 0.5 ? 1.0 : -1.0;
  float wanderT = scatterP * (1.0 - scatterP) * 4.0;
  vec2 wander = ortho * wanderAmp * wanderSign * wanderT * scatterP;
  offset = (dir2 * scatterDist + jitter) * scatterP + wander;

  float cursorRadius = max(0.001, u_cursorRadius);
  float tension = clamp(u_particleTension, 0.0, 3.0);
  float mixStrength = clamp(u_cursorMixStrength, 0.0, 2.5);
  float effectStrength = max(0.0, u_effectInfluenceStrength);
  vec2 forceUV = cellCenterClip * 0.5 + 0.5;
  vec2 field = texture(u_forceTex, forceUV).xy * 2.0 - 1.0;
  field.y /= screenAspect;
  float fieldMag = length(field);
  float nA = hash2(cell + vec2(h * 11.1 + u_time * 0.23, 2.17));
  float nB = hash2(cell + vec2(h * 19.7 + u_time * 0.17, 7.91));
  vec2 tangentField = vec2(-field.y, field.x);
  float swirlSign = nA > 0.5 ? 1.0 : -1.0;
  float radialScale = u_cursorScatterStrength * effectStrength * (0.45 + 0.85 * tension);
  float tangentScale = u_cursorScatterStrength * effectStrength * (0.18 + 0.85 * mixStrength) * (0.55 + 0.45 * nB);
  vec2 force = field * radialScale;
  if (fieldMag > 0.00001) {
    force += (tangentField / fieldMag) * swirlSign * fieldMag * tangentScale;
  }
  float forceMag = length(force);
  if (forceMag > 0.00001) {
    float compressedMag = forceMag / (1.0 + forceMag * 2.6);
    force *= compressedMag / forceMag;
  }
  float localDamp = smoothstep(0.0, cursorRadius * 1.6, fieldMag);
  offset += force * localDamp;

  vec2 offsetClip = vec2(offset.x, offset.y * screenAspect);
  float travelDist = length(offset);
  float scale = 1.0 + travelDist * 0.15;
  if (scale < 0.0) scale = 0.0;
  v_scale = scale;

  float movementHighlight = clamp(travelDist * (0.55 + effectStrength * 0.85), 0.0, 1.0);
  float forceHighlight = clamp(fieldMag * (0.9 + effectStrength * 1.35), 0.0, 1.0);
  v_effectHighlight = max(movementHighlight, forceHighlight);

  float finalScale = u_particleBaseScale * scale;
  float baseAngle = 0.0;
  mat2 baseRot = mat2(cos(baseAngle), -sin(baseAngle), sin(baseAngle), cos(baseAngle));
  vec2 rotatedCorner = baseRot * a_corner;
  float zDepth = 0.9 - clamp(travelDist * 1.5, 0.0, 1.0);
  zDepth -= clamp(fieldMag * 1.5, 0.0, 0.8);


  gl_Position = vec4(cellCenterClip + offsetClip + (rotatedCorner * clipSpaceSize * 0.5 * finalScale), zDepth, 1.0);
  v_local = rotatedCorner;
}
`,
  ho = `#version 300 es
precision highp float;
precision mediump int;
uniform sampler2D u_tex;
uniform vec2  u_grid;
uniform float u_maxParticleScale;
uniform float u_particleBaseScale;
uniform vec2  u_coverScale;
uniform float u_parallaxScale;
uniform float u_effectHighlightStrength;
in vec2  v_local;
in vec2  v_sampleUV;
in float v_scale;
in float v_effectHighlight;
out vec4 outColor;
void main() {
  if (v_scale > u_maxParticleScale) discard;
  if (v_scale < 0.001) discard;
  float ps = max(1.0, u_parallaxScale);
  float uvScale = (u_particleBaseScale * max(v_scale, 0.0)) / ps;
  vec2 uvOffset = v_local * (0.5 / u_grid) * uvScale * u_coverScale;
  vec2 uv = v_sampleUV + uvOffset;
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) discard;

  vec4 texColor = texture(u_tex, uv, -0.5);
  if (texColor.a < 0.05) discard;
  float highlight = clamp(v_effectHighlight * max(0.0, u_effectHighlightStrength), 0.0, 1.0);
  vec3 litRgb = mix(texColor.rgb, vec3(1.0), highlight * 0.52);
  outColor = vec4(litRgb, texColor.a);
}
`,
  po = `#version 300 es
precision mediump float;
layout(location = 0) in vec2 a_corner;
out vec2 v_uv;
void main() {
  v_uv = a_corner * 0.5 + 0.5;
  gl_Position = vec4(a_corner, 0.0, 1.0);
}
`,
  vo = `#version 300 es
precision mediump float;
in vec2 v_uv;
out vec4 outColor;
uniform sampler2D u_prevTex;
uniform vec2  u_segmentA;
uniform vec2  u_segmentB;
uniform float u_radius;
uniform float u_aspect;
uniform float u_strength;
uniform float u_decay;
uniform float u_tension;
uniform float u_mixStrength;
uniform float u_time;
float hash2(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}
void main() {
  vec2 prevField = texture(u_prevTex, v_uv).xy * 2.0 - 1.0;
  vec2 field = prevField * u_decay;
  float injectGate = step(0.000001, u_strength);
  vec2 p = v_uv * 2.0 - 1.0;
  vec2 a = u_segmentA;
  vec2 b = u_segmentB;
  float aspect = max(0.0001, u_aspect);
  vec2 pM = vec2(p.x * aspect, p.y);
  vec2 aM = vec2(a.x * aspect, a.y);
  vec2 bM = vec2(b.x * aspect, b.y);
  vec2 segM = bM - aM;
  float segLen = length(segM);
  if (injectGate > 0.0 && segLen > 0.0000001) {
    vec2 dirM = segM / max(segLen, 0.0001);
    vec2 tanM = vec2(-dirM.y, dirM.x);
    float t = clamp(dot(pM - aM, segM) / max(dot(segM, segM), 0.0001), 0.0, 1.0);
    vec2 cM = mix(aM, bM, t);
    vec2 dM = pM - cM;
    float dist = length(dM);
    float radius = max(0.001, u_radius);
    float nd = dist / radius;
    float influence = exp(-nd * nd * 2.4);
    float edgeBand = exp(-pow(nd - 0.62, 2.0) * 18.0);
    vec2 radialM = dist > 0.0001 ? (dM / dist) : tanM;
    vec2 radial = normalize(vec2(radialM.x / aspect, radialM.y));
    vec2 dir = normalize(vec2(dirM.x / aspect, dirM.y));
    vec2 tanDir = normalize(vec2(tanM.x / aspect, tanM.y));
    float noise = hash2(p * 53.0 + vec2(u_time * 0.37, u_time * 0.53)) * 2.0 - 1.0;
    float swirlSign = hash2(p * 31.7 + vec2(u_time * 0.11, 7.3)) > 0.5 ? 1.0 : -1.0;
    vec2 swirlDir = swirlSign * tanDir;
    float radialGain = u_strength * (0.45 + 0.95 * u_tension);
    float tangentGain = u_strength * (0.2 + 0.95 * u_mixStrength);
    float flowGain = u_strength * (0.25 + 0.75 * u_mixStrength);
    vec2 inject =
      radial * radialGain * influence +
      swirlDir * tangentGain * edgeBand * noise +
      dir * flowGain * influence * (0.85 + 0.15 * noise);
    vec2 newField = field + inject;
    float currentMag = length(field);
    float forceMag = length(inject);
    float limit = max(currentMag, forceMag);
    if (length(newField) > limit) {
      newField = normalize(newField) * limit;
    }
    field = newField;
  }
  float mag = length(field);
  float maxMag = 1.6;
  if (mag > maxMag) field *= maxMag / mag;
  outColor = vec4(field * 0.5 + 0.5, 0.0, 1.0);
}
`,
  So = `#version 300 es
precision mediump float;
layout(location = 0) in vec2 a_corner;
out vec2 v_uv;
void main() {
  v_uv = a_corner * 0.5 + 0.5;
  gl_Position = vec4(a_corner, 0.0, 1.0);
}
`,
  _o = `#version 300 es
precision mediump float;
in vec2 v_uv;
out vec4 outColor;
uniform sampler2D u_tex;
uniform vec2  u_coverScale;
uniform float u_parallaxOffset;
uniform float u_parallaxStrength;
uniform float u_parallaxScale;
void main() {
  float ps = max(1.0, u_parallaxScale);
  vec2 uv = (v_uv - 0.5) / ps + 0.5;
  uv = (uv - 0.5) * u_coverScale + 0.5;
  uv += vec2(0.0, -u_parallaxOffset * u_parallaxStrength);
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
    outColor = vec4(0.0);
    return;
  }
  outColor = texture(u_tex, uv, -0.5);
}
`,
  xo = `#version 300 es
precision mediump float;
layout(location = 0) in vec2 a_corner;
out vec2 v_uv;
void main() {
  v_uv = a_corner * 0.5 + 0.5;
  gl_Position = vec4(a_corner, 0.0, 1.0);
}
`,
  Mo = `#version 300 es
precision mediump float;
in vec2 v_uv;
out vec4 outColor;
uniform sampler2D u_tex0;
uniform sampler2D u_tex1;
uniform sampler2D u_tex2;
uniform sampler2D u_tex3;
uniform vec4 u_weights;
void main() {
  vec4 c0 = texture(u_tex0, v_uv);
  vec4 c1 = texture(u_tex1, v_uv);
  vec4 c2 = texture(u_tex2, v_uv);
  vec4 c3 = texture(u_tex3, v_uv);
  outColor = c0 * u_weights.x + c1 * u_weights.y + c2 * u_weights.z + c3 * u_weights.w;
}
`;

function ye(t, _, P) {
  const g = t.createShader(_);
  if (!g) throw new Error("Unable to allocate WebGL shader.");
  if (
    (t.shaderSource(g, P),
    t.compileShader(g),
    !t.getShaderParameter(g, t.COMPILE_STATUS))
  ) {
    const S = t.getShaderInfoLog(g);
    throw (t.deleteShader(g), new Error("Shader compilation failed: " + S));
  }
  return g;
}
function To(t) {
  t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE),
    t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE),
    t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, t.LINEAR),
    t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, t.LINEAR);
}
function Qt(t) {
  const _ = M(t);
  return _ * _ * (3 - 2 * _);
}
function Et(t, _, P, g) {
  const S = 1 - Math.exp(-Math.max(0, P) * g);
  return t + (_ - t) * S;
}
function Ao(t, _) {
  const P = Math.max(1e-4, _);
  return Math.exp(-(t * t) / (2 * P * P));
}
function Kt(t, _) {
  return Number.isFinite(t) ? Math.max(1, Number(t)) : _;
}
function Eo() {
  return Math.max(120, no.transitionDisappearDurationMs);
}
function Po(t) {
  return Math.max(120, t.transitionDisappearDurationMs ?? Eo());
}
function Ro(t) {
  const _ = t.firstSlideScrollToAutoEasing;
  if (!_) return null;
  const P = ut[_];
  return typeof P == "function" ? P : null;
}
function bo(t) {
  const _ = t.firstSlideAutoToScrollDurationMs;
  return Number.isFinite(_) ? Math.max(0, Number(_)) : 0;
}
function yo(t) {
  const _ = t.firstSlideAutoToScrollEasing;
  if (!_) return null;
  const P = ut[_];
  return typeof P == "function" ? P : null;
}

function createIo(J, Ue, Xe, Ie) {
  return function Io(t, _, P) {
  const g = J(null),
    S = J(null),
    Q = J({ progress: 0, manualInfluence: 0, activeLayers: [] });
  let e = null,
    d = null,
    y = null,
    D = null,
    l = {
      program: null,
      uniforms: null,
      textures: [null, null],
      fbos: [null, null],
      readIndex: 0,
      width: 1,
      height: 1,
    },
    T = null,
    N = null,
    B = null,
    O = null,
    q = null,
    ce = 0,
    ge = 0,
    Pr = 1,
    ve = 0,
    Z = 0,
    ie = !0,
    ue = -1,
    Me = null,
    Se = null,
    fe = -1,
    I = 0,
    oe = 0,
    $ = 1,
    Te = 1,
    qe = 1,
    Ze = 1,
    L = [],
    p = [],
    se = new Map(),
    k = [],
    G = [],
    K = [],
    et = [];
  const ee = {
      RAW_PROGRESS_NOISE_EPS: 35e-5,
      AUTO_TARGET_EPS: 0.0025,
      FIRST_STAGE_HYSTERESIS: 0.03,
      MANUAL_DRIVING_ABS_DIFF: 0.003,
      MANUAL_SETTLING_ABS_DIFF: 6e-4,
      CURSOR_SPEED_MIN: 18,
      CURSOR_SPEED_MAX: 1200,
    },
    h = {
      gatherLatched: !1,
      staticBackdropUnlocked: !1,
      pendingAutoRelease: !1,
      returnToAuto: !1,
      gateAutoMode: "none",
    },
    i = {
      autoActive: !1,
      autoFrom: 0,
      autoTo: 0,
      autoStartMs: 0,
      autoDurationMs: 1,
      forcedPairActive: !1,
      forcedFromIdx: -1,
      forcedToIdx: -1,
      forcedMix: 0,
      forcedMixStart: 0,
    };
  let U = 0,
    yt = 0,
    de = 0,
    dt = 0,
    mt = !1,
    De = 0,
    me = 0,
    Ve = 0,
    te = -1,
    he = [],
    Ae = [],
    gt = [],
    ht = [],
    pt = "",
    X = -1,
    W = null,
    We = !1;
  const Ee = { x: -2, y: -2 },
    pe = { x: -2, y: -2 },
    Ce = { x: -2, y: -2 };
  let vt = !0;
  const Pe = { x: -2, y: -2 },
    tt = { x: -2, y: -2 };
  let Ne = 0,
    Oe = 0,
    at = 0,
    ot = null,
    rt = null,
    nt = null;
  const It = () => {
    const a = Math.floor(t.maxActiveLayers ?? 4);
    return Math.max(1, Math.min(4, a));
  };
  function ae() {
    typeof window > "u" || (fe === -1 && (fe = requestAnimationFrame(Pa)));
  }
  function St() {
    ie = !0;
  }
  function _t() {
    St(),
      ue === -1 &&
        (ue = requestAnimationFrame(() => {
          (ue = -1), ae();
        }));
  }
  function wt() {
    if (e) {
      for (const a of G) e.deleteTexture(a);
      (G = []), (K = []), (et = []);
    }
  }
  function Dt() {
    if (!e) return null;
    const a = e.createTexture();
    return a
      ? (e.bindTexture(e.TEXTURE_2D, a),
        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE),
        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE),
        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR),
        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.LINEAR),
        e.texImage2D(
          e.TEXTURE_2D,
          0,
          e.RGBA,
          1,
          1,
          0,
          e.RGBA,
          e.UNSIGNED_BYTE,
          new Uint8Array([128, 128, 0, 255]),
        ),
        a)
      : null;
  }
  function Ft(a, r) {
    if (!e) return null;
    const o = e.createTexture();
    return o
      ? (e.bindTexture(e.TEXTURE_2D, o),
        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE),
        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE),
        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR),
        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.LINEAR),
        e.texImage2D(
          e.TEXTURE_2D,
          0,
          e.RG16F,
          a,
          r,
          0,
          e.RG,
          e.HALF_FLOAT,
          null,
        ),
        o)
      : null;
  }
  function Lt() {
    if (e) {
      for (const a of l.fbos) a && e.deleteFramebuffer(a);
      for (const a of l.textures) a && e.deleteTexture(a);
      (l.fbos = [null, null]),
        (l.textures = [null, null]),
        (l.readIndex = 0),
        (l.width = 1),
        (l.height = 1);
    }
  }
  function Ut() {
    if (!e || !S.value) return;
    const a = Math.max(32, Math.floor((S.value.width / Pr) * Yt)),
      r = Math.max(32, Math.floor((S.value.height / Pr) * Yt));
    if (l.width === a && l.height === r && l.textures[0] && l.textures[1])
      return;
    if (
      (Lt(),
      (l.width = a),
      (l.height = r),
      !e.getExtension("EXT_color_buffer_float"))
    ) {
      (l.width = 1),
        (l.height = 1),
        (l.textures[0] = Dt()),
        (l.textures[1] = Dt());
      return;
    }
    (l.textures[0] = Ft(l.width, l.height)),
      (l.textures[1] = Ft(l.width, l.height));
    for (let n = 0; n < 2; n++) {
      const s = e.createFramebuffer();
      (l.fbos[n] = s),
        e.bindFramebuffer(e.FRAMEBUFFER, s),
        e.framebufferTexture2D(
          e.FRAMEBUFFER,
          e.COLOR_ATTACHMENT0,
          e.TEXTURE_2D,
          l.textures[n],
          0,
        );
    }
    e.bindFramebuffer(e.FRAMEBUFFER, null);
    for (let n = 0; n < 2; n++)
      e.bindFramebuffer(e.FRAMEBUFFER, l.fbos[n]),
        e.viewport(0, 0, l.width, l.height),
        e.clearColor(0.5, 0.5, 0, 1),
        e.clear(e.COLOR_BUFFER_BIT);
    e.bindFramebuffer(e.FRAMEBUFFER, null);
  }
  function Bt() {
    if (e) {
      for (const a of k)
        a.fbo && e.deleteFramebuffer(a.fbo),
          a.tex && e.deleteTexture(a.tex),
          a.depth && e.deleteRenderbuffer(a.depth);
      (k = []), se.clear();
    }
  }
  function aa(a, r) {
    if (!e) return null;
    const o = e.createTexture();
    return o
      ? (e.bindTexture(e.TEXTURE_2D, o),
        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE),
        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE),
        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR),
        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.LINEAR),
        e.texImage2D(
          e.TEXTURE_2D,
          0,
          e.RGBA,
          a,
          r,
          0,
          e.RGBA,
          e.UNSIGNED_BYTE,
          null,
        ),
        o)
      : null;
  }
  function xt() {
    if (!e || !S.value) return;
    const a = Math.max(1, S.value.width),
      r = Math.max(1, S.value.height);
    Bt();
    const o = It();
    k = new Array(o)
      .fill(null)
      .map(() => ({
        fbo: null,
        tex: null,
        depth: null,
        slideIndex: -1,
        lastTouchedFrame: 0,
      }));
    for (let n = 0; n < o; n++) {
      const s = aa(a, r),
        u = e.createFramebuffer(),
        f = e.createRenderbuffer();
      !s ||
        !u ||
        !f ||
        ((k[n].tex = s),
        (k[n].fbo = u),
        (k[n].depth = f),
        e.bindFramebuffer(e.FRAMEBUFFER, u),
        e.framebufferTexture2D(
          e.FRAMEBUFFER,
          e.COLOR_ATTACHMENT0,
          e.TEXTURE_2D,
          s,
          0,
        ),
        e.bindRenderbuffer(e.RENDERBUFFER, f),
        e.renderbufferStorage(e.RENDERBUFFER, e.DEPTH_COMPONENT16, a, r),
        e.framebufferRenderbuffer(
          e.FRAMEBUFFER,
          e.DEPTH_ATTACHMENT,
          e.RENDERBUFFER,
          f,
        ));
    }
    e.bindRenderbuffer(e.RENDERBUFFER, null),
      e.bindFramebuffer(e.FRAMEBUFFER, null);
  }
  function oa() {
    const a = g.value;
    if (!a) return;
    ce = a.clientWidth;
    let r = a.clientHeight;
    t.height !== void 0 && t.height !== null && (r = t.height);
    const o = typeof window < "u" ? window.innerHeight : 1;
    ge = Math.max(1, r || o || 1);
  }
  function ra() {
    var x, A;
    const a = Math.max(1e3, t.maxParticleCount ?? 25e4),
      r = i.forcedPairActive ? 2 : 1,
      o = Math.max(12e3, Math.floor(a / r)),
      n = (b, v) => {
        const c = Math.max(1, b),
          m = Math.max(1, v),
          R = c * m;
        if (R <= o) return { cols: c, rows: m };
        const w = Math.sqrt(o / R);
        return {
          cols: Math.max(1, Math.floor(c * w)),
          rows: Math.max(1, Math.floor(m * w)),
        };
      };
    if ((x = t.grid) != null && x.rows && t.grid.rows > 0)
      return { cols: Math.max(1, t.grid.cols), rows: Math.max(1, t.grid.rows) };
    const s = t.dotSizePx ?? 0;
    if (s > 0 && ce > 0 && ge > 0) {
      let b = Math.max(1, Math.floor(ce / s)),
        v = Math.max(1, Math.floor(ge / s));
      return n(b, v);
    }
    const u = Math.max(1, ((A = t.grid) == null ? void 0 : A.cols) ?? 1080),
      f = Math.max(1, Math.ceil(u * Ze));
    return n(u, f);
  }
  function Ct(a = !1) {
    if (!S.value || !e || (!a && !ie)) return;
    oa();
    // Draw at the screen's real pixels (display scaling included); CSS pixels alone look soft when stretched.
    Pr = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
    const r = Math.max(1, Math.round(ce * Pr)),
      o = Math.max(1, Math.round(ge * Pr));
    (r !== ve || o !== Z) &&
      ((ve = r),
      (Z = o),
      (S.value.width = r),
      (S.value.height = o),
      e.viewport(0, 0, r, o),
      Ut(),
      xt());
    const n = ra();
    ($ = n.cols), (Te = n.rows), (qe = n.cols * n.rows), (ie = !1);
  }
  // Full-resolution renders (up to 8192px) would need ~160 MB of GPU memory each, so the texture is resampled once, in high quality, to at most 4096px (above a 4K canvas).
  function fitTexture(img) {
    const cap = Math.min(4096, e.getParameter(e.MAX_TEXTURE_SIZE));
    const k = cap / Math.max(img.naturalWidth, img.naturalHeight);
    if (!(k < 1)) return img;
    const c = document.createElement("canvas");
    c.width = Math.round(img.naturalWidth * k);
    c.height = Math.round(img.naturalHeight * k);
    const x = c.getContext("2d");
    if (!x) return img;
    x.imageSmoothingQuality = "high";
    x.drawImage(img, 0, 0, c.width, c.height);
    return c;
  }
  // Decode and resample off the main thread, so scrolling stays smooth; browsers without
  // createImageBitmap resizing use fitTexture.
  async function textureSource(img, url) {
    try {
      const cap = Math.min(4096, e.getParameter(e.MAX_TEXTURE_SIZE));
      const k = Math.min(1, cap / Math.max(img.naturalWidth, img.naturalHeight));
      const blob = await (await fetch(url)).blob();
      return await createImageBitmap(blob, {
        resizeWidth: Math.round(img.naturalWidth * k),
        resizeHeight: Math.round(img.naturalHeight * k),
        resizeQuality: "high",
        imageOrientation: "flipY", // UNPACK_FLIP_Y does not apply to bitmaps
      });
    } catch {
      return null;
    }
  }
  // One image at a time: decoding seven 42-megapixel files at once can exhaust a phone's memory.
  let texQueue = Promise.resolve();
  function na(a, r) {
    texQueue = texQueue.then(() => new Promise((done) => {
    const o = new Image();
    (o.crossOrigin = "anonymous"),
      (o.onload = async () => {
        const bmp = e && G[a] ? await textureSource(o, r) : null;
        !e ||
          !G[a] ||
          (e.bindTexture(e.TEXTURE_2D, G[a]),
          e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, !bmp),
          e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, e.RGBA, e.UNSIGNED_BYTE, bmp ?? fitTexture(o)),
          e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, !0),
          // Mipmaps keep fine detail clean when the render is drawn smaller than its texture.
          e.generateMipmap(e.TEXTURE_2D),
          e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR_MIPMAP_LINEAR),
          (K[a] = !0),
          (et[a] = o.width > 0 && o.height > 0 ? o.width / o.height : 1),
          a === 0 && o.width > 0 && ((Ze = o.height / o.width), St()),
          ae());
        bmp?.close();
        done();
      }),
      (o.onerror = () => {
        K[a] = !1;
        done();
      }),
      (o.src = r);
    }));
  }
  function Nt() {
    if (!e) return;
    wt();
    const a = L.length;
    if (a <= 0) return;
    (G = new Array(a)),
      (K = new Array(a).fill(!1)),
      (et = new Array(a).fill(1));
    const r = new Uint8Array([0, 0, 0, 0]);
    for (let o = 0; o < a; o++) {
      const n = e.createTexture();
      n &&
        ((G[o] = n),
        e.bindTexture(e.TEXTURE_2D, n),
        To(e),
        e.texImage2D(
          e.TEXTURE_2D,
          0,
          e.RGBA,
          1,
          1,
          0,
          e.RGBA,
          e.UNSIGNED_BYTE,
          r,
        ),
        na(o, L[o].src));
    }
  }
  function ia(a) {
    const r = et[a];
    return !Number.isFinite(r) || r <= 0 ? 1 : r;
  }
  function Ot(a) {
    if (!S.value) return [1, 1];
    const r = Math.max(1, S.value.width),
      o = Math.max(1, S.value.height),
      n = r / o,
      s = ia(a);
    return s > n ? [M(n / s), 1] : [1, M(s / n)];
  }
  function $e(a) {
    const r = p.length;
    if (a < 0 || a >= r || r <= 1) return 0;
    const o = Math.max(0.05, t.firstSlideDurationRatio ?? 2),
      n = r > 1 ? r - 1 + o : 1,
      s = M(de) * n;
    let u = 0,
      f = 1;
    a === 0 ? ((u = 0), (f = o)) : ((u = o + (a - 1)), (f = u + 1));
    const x = (u + f) * 0.5,
      A = Math.max(1e-4, (f - u) * 0.5),
      b = (s - x) / A;
    return Math.max(-1, Math.min(1, b));
  }
  function kt() {
    const a = t.slides && t.slides.length > 0 ? [...t.slides] : void 0,
      r =
        !a && t.src && t.src.length > 0
          ? t.src.map((s, u, f) => ({
              id: `slide-${u}`,
              src: s,
              anchorProgress: f.length <= 1 ? 0 : u / (f.length - 1),
            }))
          : [],
      o = a ?? r,
      n = o.length;
    (L = o.map((s, u) => {
      const f = s.interactionPreset ?? (u === 0 ? "firstLike" : "default"),
        x = so[f],
        A = s.manualPreset ?? (f === "calm" ? "soft" : "default"),
        b = s.autoPreset ?? "none",
        v = lo[b],
        c = M(
          Number.isFinite(s.anchorProgress)
            ? s.anchorProgress
            : n <= 1
              ? 0
              : u / (n - 1),
        ),
        m = Math.max(0.01, s.manualRangeBefore ?? x.before),
        R = Math.max(0.01, s.manualRangeAfter ?? x.after),
        w = Kt(s.autoInMs, v.inMs),
        F = Kt(s.autoOutMs, v.outMs),
        Y = Math.max(0, s.autoHoldMs ?? v.holdMs),
        re = Math.max(0.01, s.weightBias ?? x.weightBias),
        Re = io[A],
        xe = Math.max(m, R) * co;
      return {
        id: s.id || `slide-${u}`,
        src: s.src,
        anchorProgress: c,
        manualPreset: A,
        autoPreset: b,
        interactionPreset: f,
        manualRangeBefore: m,
        manualRangeAfter: R,
        autoInMs: w,
        autoOutMs: F,
        autoHoldMs: Y,
        weightBias: re,
        manualResponse: Re,
        focusWindow: xe,
      };
    })),
      (p = L.map((s) => ({
        cfg: s,
        manualPhase: 1,
        manualTarget: 1,
        manualState: "inactive",
        autoPhase: 1,
        autoState: "idle",
        autoElapsedMs: 0,
        autoCooldownUntilMs: 0,
        renderPhase: 1,
        visibilityWeight: 0,
        lastTouchedFrame: 0,
        prevStateKey: "inactive|idle",
      }))),
      (X = -1),
      (W = null),
      se.clear(),
      (te = -1),
      (he = new Array(p.length).fill(!1)),
      (Ae = new Array(p.length).fill(1));
  }
  function sa(a) {
    const r = S.value;
    if (!r) return;
    const o = r.getBoundingClientRect(),
      n = (a.clientX - o.left) / Math.max(1, o.width),
      s = (a.clientY - o.top) / Math.max(1, o.height);
    (Ee.x = n * 2 - 1),
      (Ee.y = 1 - s * 2),
      vt &&
        ((pe.x = Ee.x), (pe.y = Ee.y), (Ce.x = Ee.x), (Ce.y = Ee.y), (vt = !1));
  }
  function Gt() {
    (We = !1), (Oe = 0), (vt = !0), ae();
  }
  function la() {
    typeof window > "u" ||
      ((ot = (a) => {
        const r =
            window.innerWidth || document.documentElement.clientWidth || 0,
          o = window.innerHeight || document.documentElement.clientHeight || 0;
        (We =
          a.clientX >= 0 && a.clientX <= r && a.clientY >= 0 && a.clientY <= o),
          sa(a),
          ae();
      }),
      (rt = (a) => {
        a.relatedTarget === null && Gt();
      }),
      (nt = () => {
        Gt();
      }),
      window.addEventListener("pointermove", ot, { passive: !0, capture: !0 }),
      window.addEventListener("pointerout", rt, { passive: !0 }),
      window.addEventListener("blur", nt));
  }
  function ca() {
    typeof window > "u" ||
      (ot && window.removeEventListener("pointermove", ot, !0),
      rt && window.removeEventListener("pointerout", rt),
      nt && window.removeEventListener("blur", nt));
  }
  function ua(a) {
    var Vt, Wt;
    if (
      !e ||
      !O ||
      !l.program ||
      !l.uniforms ||
      !l.textures[0] ||
      !l.textures[1] ||
      !l.fbos[0] ||
      !l.fbos[1] ||
      (!We && Ne <= 0 && Oe <= 1e-4)
    )
      return;
    const r =
      at > 0 ? Math.max(1 / 240, Math.min(0.1, (a - at) * 0.001)) : 1 / 60;
    at = a;
    const o = M(t.cursorLerp ?? 0.18);
    (pe.x += (Ee.x - pe.x) * o),
      (pe.y += (Ee.y - pe.y) * o),
      (Pe.x = Ce.x),
      (Pe.y = Ce.y),
      (tt.x = pe.x),
      (tt.y = pe.y);
    const n = tt.x - Pe.x,
      s = tt.y - Pe.y,
      u = Math.hypot(n, s),
      f = Math.max(
        1,
        ce || ((Vt = S.value) == null ? void 0 : Vt.clientWidth) || 1,
      ),
      x = Math.max(
        1,
        ge || ((Wt = S.value) == null ? void 0 : Wt.clientHeight) || 1,
      ),
      A = n * 0.5 * f,
      b = s * 0.5 * x,
      v = Math.hypot(A, b) / r,
      c = M(
        (v - ee.CURSOR_SPEED_MIN) / (ee.CURSOR_SPEED_MAX - ee.CURSOR_SPEED_MIN),
      ),
      m = c <= 0 ? 0 : 0.08 + (1 - 0.08) * Math.pow(c, 1.15),
      R = 1 - Math.exp(-ee.CURSOR_SPEED_MIN * r);
    Oe += (m - Oe) * R;
    const w = We && u > 1e-5 && Oe > 0.001,
      F = Math.min(0.996, Math.max(0.86, t.cursorTrailDecay ?? 0.986)),
      Y = Math.max(0.9, Math.min(0.992, F - (0.01 + 0.022 * c))),
      re = Math.max(0.9, Math.min(0.994, F - 0.004)),
      Re = w ? Y : re,
      xe = t.cursorRadius ?? 0.08,
      st = w ? (t.cursorScatterStrength ?? 0.365) * Oe : 0,
      je = Math.max(5e-4, xe * 0.65),
      C = w ? Math.min(8, Math.max(1, Math.ceil(u / je))) : 1,
      V = C > 0 ? st / C : 0,
      Ye = C > 0 ? Math.pow(Re, 1 / C) : Re;
    e.disable(e.BLEND),
      e.useProgram(l.program),
      e.bindVertexArray(O),
      e.uniform1i(l.uniforms.prevTex, 1),
      e.uniform1f(l.uniforms.radius, xe),
      e.uniform1f(l.uniforms.aspect, l.width / Math.max(1, l.height)),
      e.uniform1f(l.uniforms.strength, V),
      e.uniform1f(l.uniforms.decay, Ye),
      e.uniform1f(l.uniforms.tension, t.particleTension ?? 0.019),
      e.uniform1f(l.uniforms.mixStrength, t.cursorMixStrength ?? 0.029),
      e.uniform1f(l.uniforms.time, a * 0.001);
    let ne = l.readIndex,
      be = 1 - ne;
    for (let lt = 0; lt < C; lt++) {
      const $t = lt / C,
        zt = (lt + 1) / C,
        Ua = Pe.x + n * $t,
        Ba = Pe.y + s * $t,
        Ca = Pe.x + n * zt,
        Na = Pe.y + s * zt;
      e.bindFramebuffer(e.FRAMEBUFFER, l.fbos[be]),
        e.viewport(0, 0, l.width, l.height),
        e.activeTexture(e.TEXTURE1),
        e.bindTexture(e.TEXTURE_2D, l.textures[ne]),
        e.uniform2f(l.uniforms.segmentA, Ua, Ba),
        e.uniform2f(l.uniforms.segmentB, Ca, Na),
        e.drawArrays(e.TRIANGLES, 0, 6);
      const Oa = ne;
      (ne = be), (be = Oa);
    }
    e.bindFramebuffer(e.FRAMEBUFFER, null),
      e.enable(e.BLEND),
      e.blendFunc(e.SRC_ALPHA, e.ONE_MINUS_SRC_ALPHA),
      (l.readIndex = ne),
      (Ce.x = pe.x),
      (Ce.y = pe.y);
    const Da = Math.ceil(
        Math.log(0.015) / Math.log(Math.min(0.999, Math.max(0.7, re))),
      ),
      Fa = Math.max(1, Math.min(24, Math.floor(t.cursorTrailLength ?? 16))),
      La = Math.max(24 + Fa * 10, Da);
    w ? (Ne = Math.max(Ne, La)) : Ne > 0 && Ne--;
  }
  function fa(a, r) {
    return r <= a.anchorProgress
      ? M((a.anchorProgress - r) / a.manualRangeBefore)
      : M((r - a.anchorProgress) / a.manualRangeAfter);
  }
  function Mt(a) {
    return a.manualState !== "inactive" || a.autoState !== "idle";
  }
  function da(a) {
    De *= Math.exp(-a * 8);
    const r = M(Math.abs(De) / fo),
      o = Qt(r),
      n = Math.max(1, t.manualBlendRiseMs ?? 85),
      s = Math.max(1, t.manualBlendFallMs ?? 420),
      u = o > me ? n : s,
      f = 1 - Math.exp(-(a * 1e3) / u);
    (me += (o - me) * f), (me = M(me));
  }
  function ma(a, r, o) {
    const n = `${a.manualState}|${a.autoState}`;
    if (n === a.prevStateKey) return;
    a.prevStateKey = n;
    const s = {
      slideIndex: r,
      slideId: a.cfg.id,
      manualState: a.manualState,
      autoState: a.autoState,
      timestamp: o,
    };
    _("onstatechange", s);
  }
  function ga(a, r) {
    var b;
    da(r);
    const o = U,
      n = ze(de),
      s = n.index > 0,
      u = s ? it(o) : -1,
      f = Po(t),
      x = t.easing ?? "easeOutQuint",
      A = ut[x] ?? ut.easeOutQuint;
    if (s) {
      if (te < 0 && X >= 0 && X !== u)
        he[X] || ((he[X] = !0), (Ae[X] = 0), (gt[X] = a), (ht[X] = 0));
      else if (te >= 0 && te !== u) {
        const v = Math.min(
          M(((b = p[te]) == null ? void 0 : b.renderPhase) ?? 0),
          M(Ae[te] ?? 1),
        );
        (he[te] = !0), (Ae[te] = v), (gt[te] = a), (ht[te] = v);
      }
      te = u;
    } else te >= 0 && ((te = -1), he.fill(!1), Ae.fill(1));
    for (let v = 0; v < p.length; v++) {
      const c = p[v],
        m = c.cfg,
        R = s ? 0 : fa(m, o);
      c.manualTarget = R;
      const w = R - c.manualPhase;
      c.manualPhase = M(Et(c.manualPhase, R, m.manualResponse, r));
      const F = Math.abs(w);
      F > ee.MANUAL_DRIVING_ABS_DIFF
        ? (c.manualState = "driving")
        : c.manualState === "driving" && F > ee.MANUAL_SETTLING_ABS_DIFF
          ? (c.manualState = "settling")
          : (c.manualState = "inactive");
      const Y = Math.abs(o - m.anchorProgress) <= m.focusWindow,
        re = R;
      if (s)
        (c.autoPhase = 0),
          (c.autoState = "idle"),
          (c.autoElapsedMs = 0),
          (c.manualPhase = 0),
          (c.manualState = "inactive");
      else if (m.autoPreset === "none")
        (c.autoPhase = M(Et(c.autoPhase, re, 3, r))),
          (c.autoState = "idle"),
          (c.autoElapsedMs = 0);
      else
        switch (c.autoState) {
          case "idle":
            (c.autoPhase = M(Et(c.autoPhase, re, 2.5, r))),
              Y &&
                a >= c.autoCooldownUntilMs &&
                ((c.autoState = "autoIn"), (c.autoElapsedMs = 0));
            break;
          case "autoIn": {
            c.autoElapsedMs += r * 1e3;
            const V = M(c.autoElapsedMs / m.autoInMs);
            (c.autoPhase = 1 - V),
              V >= 1 && ((c.autoState = "hold"), (c.autoElapsedMs = 0));
            break;
          }
          case "hold":
            (c.autoPhase = 0),
              (c.autoElapsedMs += r * 1e3),
              c.autoElapsedMs >= m.autoHoldMs &&
                ((c.autoState = "autoOut"), (c.autoElapsedMs = 0));
            break;
          case "autoOut": {
            c.autoElapsedMs += r * 1e3;
            const V = M(c.autoElapsedMs / m.autoOutMs);
            (c.autoPhase = V),
              V >= 1 &&
                ((c.autoElapsedMs = 0),
                m.autoPreset === "pulse" && Y
                  ? (c.autoState = "autoIn")
                  : ((c.autoState = "idle"), (c.autoCooldownUntilMs = a + uo)));
            break;
          }
        }
      const Re =
        n.index === 0 &&
        v === 0 &&
        !h.returnToAuto &&
        !s &&
        !i.forcedPairActive;
      if (
        ((c.renderPhase = M(
          Re ? c.manualPhase : c.autoPhase * (1 - me) + c.manualPhase * me,
        )),
        h.returnToAuto && v === 0)
      )
        c.renderPhase = 0;
      else if (s)
        if (v === u) (he[v] = !1), (Ae[v] = 0), (c.renderPhase = 0);
        else if (he[v]) {
          const V = ht[v] ?? 0,
            Ye = a - (gt[v] ?? a),
            ne = M(Ye / f),
            be = A(ne),
            Qe = M(V + (1 - V) * be);
          (Ae[v] = Qe), (c.renderPhase = Qe), Qe >= 0.999 && (he[v] = !1);
        } else c.renderPhase = 1;
      else
        i.forcedPairActive &&
          (v === i.forcedToIdx
            ? (c.renderPhase = 0)
            : v === i.forcedFromIdx && (c.renderPhase = M(i.forcedMix)));
      const xe = M(1 - c.renderPhase),
        st = Math.abs(m.anchorProgress - o),
        je = t.blendSigma ?? 0.16;
      let C = Ao(st, je) * m.weightBias * xe;
      if ((Mt(c) && (C = Math.max(C, mo)), s))
        v === u
          ? (C = 1)
          : he[v]
            ? ((C = Math.max(0, M(1 - c.renderPhase))), C < At && (C = 0))
            : (C = 0);
      else if (i.forcedPairActive)
        if (v === i.forcedFromIdx) {
          const V = M(1 - i.forcedMix);
          C = Math.max(C, V);
        } else v === i.forcedToIdx ? (C = Math.max(C, 1)) : (C = 0);
      (c.visibilityWeight = C), ma(c, v, a);
    }
  }
  function ha(a) {
    const r = se.get(a);
    r !== void 0 && ((k[r].slideIndex = -1), se.delete(a));
  }
  function pa() {
    let a = 0,
      r = -1,
      o = Number.POSITIVE_INFINITY;
    for (let n = 0; n < k.length; n++) {
      const s = k[n],
        u = s.slideIndex;
      if (u < 0) return n;
      const f = Math.abs(p[u].cfg.anchorProgress - U);
      (f > r || (Math.abs(f - r) < 1e-6 && s.lastTouchedFrame < o)) &&
        ((r = f), (o = s.lastTouchedFrame), (a = n));
    }
    return a;
  }
  function va(a) {
    const r = se.get(a);
    if (r !== void 0) {
      k[r].lastTouchedFrame = oe;
      return;
    }
    const o = k.findIndex((u) => u.slideIndex === -1),
      n = o >= 0 ? o : pa(),
      s = k[n].slideIndex;
    s >= 0 && se.delete(s),
      (k[n].slideIndex = a),
      (k[n].lastTouchedFrame = oe),
      se.set(a, n);
  }
  function Sa(a) {
    const r = [];
    for (let f = 0; f < p.length; f++) {
      if (i.forcedPairActive && f !== i.forcedFromIdx && f !== i.forcedToIdx)
        continue;
      const x = p[f],
        A = !!K[f] && !!G[f];
      if (i.forcedPairActive && A) {
        r.push(f);
        continue;
      }
      ((x.visibilityWeight > At && A) || Mt(x)) && r.push(f);
    }
    if (!i.forcedPairActive && p.length > 0) {
      let f = 0,
        x = Number.POSITIVE_INFINITY;
      for (let A = 0; A < p.length; A++) {
        if (!K[A] || !G[A]) continue;
        const b = Math.abs(p[A].cfg.anchorProgress - U);
        b < x && ((x = b), (f = A));
      }
      r.includes(f) || r.push(f);
    }
    r.sort((f, x) => {
      const A = p[f].visibilityWeight,
        b = p[x].visibilityWeight;
      if (Math.abs(b - A) > 1e-6) return b - A;
      const v = Math.abs(p[f].cfg.anchorProgress - U),
        c = Math.abs(p[x].cfg.anchorProgress - U);
      return v - c;
    });
    const o = r.slice(0, It()),
      n = new Set(o);
    se.forEach((f, x) => {
      n.has(x) || ha(x);
    });
    for (const f of o) va(f), (p[f].lastTouchedFrame = oe);
    const s = [];
    for (const f of o) {
      const x = se.get(f);
      if (x === void 0) continue;
      const A = p[f];
      s.push({
        slideIndex: f,
        slideId: A.cfg.id,
        slot: x,
        weight: A.visibilityWeight,
        renderPhase: A.renderPhase,
        manualPhase: A.manualPhase,
        autoPhase: A.autoPhase,
        manualState: A.manualState,
        autoState: A.autoState,
      });
    }
    s.sort((f, x) => x.weight - f.weight);
    const u = s
      .map(
        (f) =>
          `${f.slideIndex}:${f.slot}:${f.weight.toFixed(4)}:${f.renderPhase.toFixed(4)}:${f.manualState}:${f.autoState}`,
      )
      .join("|");
    return (
      (Q.value = { progress: U, manualInfluence: me, activeLayers: s }),
      u !== pt &&
        ((pt = u),
        _("onlayerschange", {
          progress: U,
          manualInfluence: me,
          activeLayers: s,
          timestamp: a,
        })),
      s
    );
  }
  function _a(a, r) {
    const o = a.length > 0 ? a[0].slideIndex : -1;
    if (o !== X) {
      const x = {
        outgoingIndex: X,
        incomingIndex: o,
        progress: U,
        outgoingParallax: X >= 0 ? $e(X) : 0,
        incomingParallax: o >= 0 ? $e(o) : 0,
        startedAt: r,
      };
      _("onstart", x),
        (W = {
          outgoingIndex: X,
          incomingIndex: o,
          startedAt: r,
          appeared: !1,
        }),
        (X = o);
    }
    if (!W || W.incomingIndex < 0) return;
    const n = p[W.incomingIndex],
      s = M(1 - n.renderPhase),
      u = M(t.appearTriggerProgress ?? 0.55);
    if (!W.appeared && s >= u) {
      W.appeared = !0;
      const x = {
        outgoingIndex: W.outgoingIndex,
        incomingIndex: W.incomingIndex,
        progress: U,
        startedAt: r,
      };
      _("onappear", x);
    }
    const f = W.outgoingIndex >= 0 ? M(1 - p[W.outgoingIndex].renderPhase) : 0;
    if (s > 0.55 && f < 0.08) {
      const x = {
        outgoingIndex: W.outgoingIndex,
        incomingIndex: W.incomingIndex,
        progress: U,
        endedAt: r,
      };
      _("onend", x), (W = null);
    }
  }
  function Ht(a) {
    const r = k[a.slot];
    if (!r || !r.fbo || !r.tex) return !1;
    const o = a.slideIndex;
    return o < 0 || o >= p.length ? !1 : !!K[o] && !!G[o];
  }
  function xa(a, r) {
    if (!(!e || !T || !d || !O || !S.value)) {
      e.disable(e.BLEND),
        e.useProgram(d),
        e.bindVertexArray(O),
        e.uniform2f(T.grid, $, Te),
        e.uniform2f(T.resolution, S.value.width, S.value.height),
        e.uniform1f(T.randomness, t.randomness ?? 1.2),
        e.uniform1f(T.particleBaseScale, t.particleBaseScale ?? 1.4142),
        e.uniform1f(T.maxParticleScale, t.maxParticleScale ?? 50),
        e.uniform1f(T.parallaxStrength, t.parallaxStrength ?? 0.12),
        e.uniform1f(T.parallaxScale, Math.max(1, t.parallaxScale ?? 1.2)),
        e.uniform1f(T.hoverSpeed, t.hoverSpeed ?? 0.5),
        e.uniform1f(T.cursorRadius, t.cursorRadius ?? 0.22),
        e.uniform1f(T.cursorScatterStrength, t.cursorScatterStrength ?? 0.9),
        e.uniform1f(T.particleTension, t.particleTension ?? 0.65),
        e.uniform1f(T.cursorMixStrength, t.cursorMixStrength ?? 0.8),
        e.uniform1f(T.time, a * 0.001),
        e.uniform1f(
          T.effectHighlightStrength,
          Math.max(0, t.effectHighlightStrength ?? 1),
        ),
        e.uniform1i(T.forceTex, 1),
        e.activeTexture(e.TEXTURE1),
        e.bindTexture(e.TEXTURE_2D, l.textures[l.readIndex]),
        e.activeTexture(e.TEXTURE0);
      for (const o of r) {
        const n = k[o.slot],
          s = o.slideIndex;
        if (!n || !n.fbo || !K[s] || !G[s]) continue;
        e.bindFramebuffer(e.FRAMEBUFFER, n.fbo),
          e.viewport(0, 0, S.value.width, S.value.height),
          e.clearColor(0, 0, 0, 0),
          e.clearDepth(1),
          e.clear(e.COLOR_BUFFER_BIT | e.DEPTH_BUFFER_BIT);
        const u = s === 0,
          f = u
            ? (t.firstSlideScatterDistance ?? t.scatterDistance ?? 13)
            : (t.scatterDistance ?? 13),
          x = u
            ? (t.firstSlideHoverAmplitude ?? t.hoverAmplitude ?? 6)
            : (t.hoverAmplitude ?? 6),
          A = o.renderPhase <= 0.001,
          b = Math.max(0, t.effectInfluenceStrength ?? 1),
          v = u && !A ? b * 0.35 : b,
          c = u ? M(t.firstSlideAffectedParticlesRatio ?? 1) : 1,
          [m, R] = Ot(s);
        e.uniform2f(T.coverScale, m, R),
          e.uniform1f(T.scatterDistance, f),
          e.uniform1f(T.hoverAmplitude, x),
          e.uniform1f(T.effectInfluenceStrength, v),
          e.uniform1f(T.affectRatio, c),
          e.uniform1f(T.parallaxOffset, $e(s)),
          e.uniform1f(T.phase, o.renderPhase),
          e.uniform1i(T.tex, 0),
          e.activeTexture(e.TEXTURE0),
          e.bindTexture(e.TEXTURE_2D, G[s]),
          e.drawArraysInstanced(e.TRIANGLES, 0, 6, qe);
      }
      e.enable(e.BLEND), e.blendFunc(e.SRC_ALPHA, e.ONE_MINUS_SRC_ALPHA);
    }
  }
  function Ma(a) {
    var c;
    if (!e || !B || !D || !O || !S.value) return;
    const r = a.filter((m) => Ht(m)),
      o = r
        .filter((m) => m.slot >= 0 && m.slot < 4)
        .sort((m, R) => R.weight - m.weight)[0];
    e.bindFramebuffer(e.FRAMEBUFFER, null),
      e.viewport(0, 0, S.value.width, S.value.height),
      e.clearColor(0, 0, 0, 0),
      e.clearDepth(1),
      e.clear(e.COLOR_BUFFER_BIT | e.DEPTH_BUFFER_BIT),
      e.disable(e.DEPTH_TEST);
    const n = ze(de),
      s = n.index > 0 || n.local >= 0.5,
      u = !i.autoActive && !i.forcedPairActive,
      f = h.pendingAutoRelease && h.staticBackdropUnlocked,
      x = n.index === 0 && !h.staticBackdropUnlocked,
      A = s && (u || f) && !x;
    let b = !1;
    if (A && o && y && N) {
      const m = o.slideIndex + 1;
      if (m >= 0 && m < p.length && !!K[m] && !!G[m]) {
        const [w, F] = Ot(m);
        e.disable(e.BLEND),
          e.useProgram(y),
          e.bindVertexArray(O),
          e.uniform1i(N.tex, 2),
          e.uniform2f(N.coverScale, w, F),
          e.uniform1f(N.parallaxOffset, $e(m)),
          e.uniform1f(N.parallaxStrength, t.parallaxStrength ?? 0.12),
          e.uniform1f(N.parallaxScale, Math.max(1, t.parallaxScale ?? 1.2)),
          e.activeTexture(e.TEXTURE2),
          e.bindTexture(e.TEXTURE_2D, G[m]),
          e.drawArrays(e.TRIANGLES, 0, 6),
          e.activeTexture(e.TEXTURE0),
          (b = !0);
      }
    }
    e.useProgram(D),
      e.bindVertexArray(O),
      e.uniform1i(B.tex0, 4),
      e.uniform1i(B.tex1, 5),
      e.uniform1i(B.tex2, 6),
      e.uniform1i(B.tex3, 7);
    for (let m = 0; m < 4; m++)
      e.activeTexture(e.TEXTURE4 + m),
        e.bindTexture(
          e.TEXTURE_2D,
          ((c = k[m]) == null ? void 0 : c.tex) ?? null,
        );
    const v = (m) => {
      const R = m === 0 ? 1 : 0,
        w = m === 1 ? 1 : 0,
        F = m === 2 ? 1 : 0,
        Y = m === 3 ? 1 : 0;
      e.uniform4f(B.weights, R, w, F, Y), e.drawArrays(e.TRIANGLES, 0, 6);
    };
    if (i.forcedPairActive) {
      const m = r.find((w) => w.slideIndex === i.forcedToIdx),
        R = r.find((w) => w.slideIndex === i.forcedFromIdx);
      if (m && m.slot >= 0 && m.slot < 4) {
        const w = [m, R]
          .filter((F) => !!F && F.slot >= 0 && F.slot < 4)
          .sort((F, Y) =>
            Math.abs(F.renderPhase - Y.renderPhase) > 1e-6
              ? F.renderPhase - Y.renderPhase
              : F.weight - Y.weight,
          );
        if (
          w.length > 0 &&
          (b
            ? (e.enable(e.BLEND),
              e.blendFunc(e.SRC_ALPHA, e.ONE_MINUS_SRC_ALPHA))
            : e.disable(e.BLEND),
          v(w[0].slot),
          w.length > 1)
        ) {
          e.enable(e.BLEND), e.blendFunc(e.SRC_ALPHA, e.ONE_MINUS_SRC_ALPHA);
          for (let F = 1; F < w.length; F++) v(w[F].slot);
        }
        e.enable(e.BLEND),
          e.blendFunc(e.SRC_ALPHA, e.ONE_MINUS_SRC_ALPHA),
          e.activeTexture(e.TEXTURE0),
          e.enable(e.DEPTH_TEST);
        return;
      }
    }
    if (o) {
      b
        ? (e.enable(e.BLEND), e.blendFunc(e.SRC_ALPHA, e.ONE_MINUS_SRC_ALPHA))
        : e.disable(e.BLEND),
        v(o.slot);
      const m = r
        .filter(
          (R) =>
            R.slot >= 0 &&
            R.slot < 4 &&
            R.slideIndex !== o.slideIndex &&
            R.weight > At,
        )
        .sort((R, w) =>
          Math.abs(R.renderPhase - w.renderPhase) > 1e-6
            ? R.renderPhase - w.renderPhase
            : R.weight - w.weight,
        );
      if (m.length > 0) {
        e.enable(e.BLEND), e.blendFunc(e.SRC_ALPHA, e.ONE_MINUS_SRC_ALPHA);
        for (const R of m) v(R.slot);
      }
    }
    e.enable(e.BLEND),
      e.blendFunc(e.SRC_ALPHA, e.ONE_MINUS_SRC_ALPHA),
      e.activeTexture(e.TEXTURE0),
      e.enable(e.DEPTH_TEST);
  }
  function Ta() {
    return t.continuous ||
      i.autoActive ||
      We ||
      Ne > 0 ||
      Math.abs(De) > 1e-4 ||
      me > 0.001
      ? !0
      : p.some((a) => Mt(a));
  }
  function it(a) {
    if (p.length <= 0) return -1;
    let r = 0,
      o = Number.POSITIVE_INFINITY;
    for (let n = 0; n < p.length; n++) {
      const s = Math.abs(p[n].cfg.anchorProgress - a);
      s < o && ((o = s), (r = n));
    }
    return r;
  }
  function Aa() {
    const a = X >= 0 ? X : 0,
      r = a < p.length ? M(1 - p[a].manualPhase) : 0,
      o = {
        rawProgress: U,
        previousRawProgress: yt,
        incomingIndex: a,
        outgoingIndex: (W == null ? void 0 : W.outgoingIndex) ?? -1,
        localProgress: r,
        parallax: a >= 0 ? $e(a) : 0,
      };
    _("onprogress", o);
  }
  function ke(a, r) {
    const o = ze(de),
      n = {
        progress: U,
        rawProgress: de,
        firstSlideLocalProgress: o.index === 0 ? o.local : 1,
        timestamp: r,
      };
    _(a, n);
  }
  function _e(a, r, o) {
    const n = M(a),
      s = U;
    if (Math.abs(n - s) <= 1e-6) {
      o === "manual" && (De = 0);
      return;
    }
    if (((yt = s), (U = n), Ve > 0)) {
      const u = Math.max(0.004166666666666667, (r - Ve) * 0.001),
        f = (n - s) / u;
      De = o === "manual" ? f : 0;
    } else De = 0;
    (Ve = r), Aa();
  }
  function Ge() {
    (i.autoActive = !1),
      (i.autoFrom = U),
      (i.autoTo = U),
      (i.autoStartMs = 0),
      (i.autoDurationMs = 1),
      (h.gateAutoMode = "none"),
      (i.forcedPairActive = !1),
      (i.forcedFromIdx = -1),
      (i.forcedToIdx = -1),
      (i.forcedMix = 0),
      (i.forcedMixStart = 0),
      (h.returnToAuto = !1);
  }
  function Tt(a, r, o, n = "none", s = -1, u = !0, f = !0) {
    const x = M(a);
    if (Math.abs(x - U) <= ee.AUTO_TARGET_EPS) {
      (i.autoActive = !1),
        (h.gateAutoMode = "none"),
        _e(x, o, "auto"),
        (i.forcedPairActive = !1),
        (i.forcedFromIdx = -1),
        (i.forcedToIdx = -1),
        (i.forcedMix = 0),
        (i.forcedMixStart = 0);
      return;
    }
    if (
      i.autoActive &&
      Math.abs(i.autoTo - x) <= ee.AUTO_TARGET_EPS &&
      h.gateAutoMode === n
    )
      return;
    const A = i.autoActive;
    let b = Math.max(80, r);
    if (A && f) {
      const c = Math.abs(i.autoTo - i.autoFrom) / Math.max(1, i.autoDurationMs),
        m = p.length > 1 ? 1 / (p.length - 1) : 1,
        R = Math.max(120, t.transitionTotalDurationMs ?? 900),
        w = m / R,
        F = Math.max(c, w, 1e-6),
        Y = Math.abs(x - U);
      b = Math.max(80, Math.min(1600, Y / F));
    }
    if (
      ((i.autoActive = !0),
      (i.autoFrom = U),
      (i.autoTo = x),
      (i.autoStartMs = o),
      (i.autoDurationMs = b),
      (h.gateAutoMode = n),
      n === "firstStageAutoToScroll" && (h.staticBackdropUnlocked = !1),
      n === "firstStageGatherHold"
        ? ke("onscrolltoauto", o)
        : n === "firstStageAutoToScroll" && ke("onautotoscroll", o),
      u && n === "none" && s >= 0)
    ) {
      const v = i.forcedPairActive
        ? i.forcedToIdx >= 0
          ? i.forcedToIdx
          : i.forcedFromIdx
        : X >= 0
          ? X
          : it(U);
      if (v >= 0 && v !== s) {
        const m =
          i.forcedPairActive && i.forcedFromIdx === v ? M(i.forcedMix) : 0;
        (i.forcedPairActive = !0),
          (i.forcedFromIdx = v),
          (i.forcedToIdx = s),
          (i.forcedMixStart = m),
          (i.forcedMix = m);
      } else
        (i.forcedPairActive = !1),
          (i.forcedFromIdx = -1),
          (i.forcedToIdx = -1),
          (i.forcedMix = 0),
          (i.forcedMixStart = 0);
    } else
      (i.forcedPairActive = !1),
        (i.forcedFromIdx = -1),
        (i.forcedToIdx = -1),
        (i.forcedMix = 0),
        (i.forcedMixStart = 0);
  }
  function Ea(a) {
    if (!i.autoActive) return;
    const r = h.gateAutoMode,
      o = M((a - i.autoStartMs) / Math.max(1, i.autoDurationMs));
    let n = Qt(o);
    if (h.gateAutoMode === "firstStageGatherHold") {
      const u = Ro(t);
      u && (n = M(u(o)));
    } else if (h.gateAutoMode === "firstStageAutoToScroll") {
      const u = yo(t);
      u && (n = M(u(o)));
    }
    const s = i.autoFrom + (i.autoTo - i.autoFrom) * n;
    if (
      (_e(s, a, "auto"),
      i.forcedPairActive &&
        (i.forcedMix = M(i.forcedMixStart + (1 - i.forcedMixStart) * n)),
      o >= 1)
    ) {
      if (
        ((i.autoActive = !1),
        r === "firstStageGatherHold" && (h.staticBackdropUnlocked = !0),
        r === "none" &&
          h.pendingAutoRelease &&
          ((h.staticBackdropUnlocked = !0), (h.gatherLatched = !0)),
        h.gateAutoMode !== "none" && (h.gateAutoMode = "none"),
        i.forcedPairActive && i.forcedToIdx >= 0 && i.forcedToIdx < p.length)
      ) {
        const u = p[i.forcedToIdx];
        (u.manualTarget = 0),
          (u.manualPhase = 0),
          (u.autoPhase = 0),
          (u.renderPhase = 0);
      }
      (i.forcedPairActive = !1),
        (i.forcedFromIdx = -1),
        (i.forcedToIdx = -1),
        (i.forcedMix = 0),
        (i.forcedMixStart = 0);
    }
  }
  function ze(a) {
    const r = p.length,
      o = Math.max(0.05, t.firstSlideDurationRatio ?? 2),
      n = r > 1 ? r - 1 + o : 1,
      s = M(a) * n;
    if (r <= 1)
      return { ratio: o, totalSegments: n, scaled: s, index: 0, local: 0 };
    if (s <= o)
      return {
        ratio: o,
        totalSegments: n,
        scaled: s,
        index: 0,
        local: M(s / o),
      };
    let u = Math.floor(s - o + 1);
    return (
      u >= r && (u = r - 1),
      {
        ratio: o,
        totalSegments: n,
        scaled: s,
        index: u,
        local: M(s - o + 1 - u),
      }
    );
  }
  function Pa(a) {
    if (
      ((fe = -1),
      !e ||
        !S.value ||
        (Ct(), !d || !D || !l.program || !T || !B || !l.uniforms || !O) ||
        !l.textures[0] ||
        !l.textures[1] ||
        !l.fbos[0] ||
        !l.fbos[1])
    )
      return;
    oe++;
    const r =
      I > 0 ? Math.max(1 / 240, Math.min(0.1, (a - I) * 0.001)) : 1 / 60;
    (I = a), Ea(a), ua(a), ga(a, r);
    const n = Sa(a).filter((s) => Ht(s));
    _a(n, a), xa(a, n), Ma(n), Ta() && ae();
  }
  function Ra(a, r) {
    if (
      ((h.staticBackdropUnlocked = !0),
      (h.returnToAuto = !1),
      (h.gatherLatched = !0),
      (h.gateAutoMode = "none"),
      (h.pendingAutoRelease = !0),
      it(U) === 0 && !i.autoActive && Math.abs(a - U) <= ee.AUTO_TARGET_EPS)
    )
      (i.forcedPairActive = !1),
        (i.forcedFromIdx = -1),
        (i.forcedToIdx = -1),
        (i.forcedMix = 0),
        (i.forcedMixStart = 0),
        (h.staticBackdropUnlocked = !0),
        _e(a, r, "auto");
    else {
      const n = Math.max(120, t.transitionDisappearDurationMs ?? 900);
      Tt(a, n, r, "none", 0, !0);
    }
  }
  function ba(a, r) {
    (h.staticBackdropUnlocked = !1),
      (h.returnToAuto = !1),
      (h.gatherLatched = !1),
      (h.gateAutoMode = "none"),
      (h.pendingAutoRelease = !1);
    const o = Math.max(1, Math.min(p.length - 1, a)),
      n = p[o].cfg.anchorProgress;
    it(U),
      (i.autoActive = !1),
      (i.forcedPairActive = !1),
      (i.forcedFromIdx = -1),
      (i.forcedToIdx = -1),
      (i.forcedMix = 0),
      (i.forcedMixStart = 0),
      _e(n, r, "manual");
  }
  function Fe(a) {
    const r = M(a);
    if (
      mt &&
      p.length > 1 &&
      Math.abs(r - de) <= ee.RAW_PROGRESS_NOISE_EPS &&
      !i.autoActive
    )
      return;
    if (((mt = !0), (dt = de), (de = r), p.length <= 1)) {
      const V = p.length === 1 ? p[0].cfg.anchorProgress : r;
      _e(V, performance.now(), "manual"), ae();
      return;
    }
    const o = performance.now(),
      n = ze(de),
      s = ze(dt);
    if (n.index > 0) {
      ba(n.index, o), ae();
      return;
    }
    const u = p[0].cfg.anchorProgress;
    if (s.index > 0) {
      Ra(u, o), ae();
      return;
    }
    const x = p[1].cfg.anchorProgress,
      A = M(t.firstSlideScrollPhaseRatio ?? 0.5),
      b = u + (x - u) * A,
      v = M(t.firstSlideIdleScatterProgress ?? 0.5),
      c = M(t.firstSlideScrollDelayRatio ?? 0),
      m = Math.min(c, Math.max(0, v - 1e-4)),
      R = Math.max(1e-4, v - m),
      w = Math.max(0.05, t.firstSlideInfluenceStretch ?? 1),
      F = M(t.firstSlideGatherAmountAtThreshold ?? 1),
      Y = b + (u - b) * F,
      re = n.local,
      Re = M(v + ee.FIRST_STAGE_HYSTERESIS),
      xe = M(v - ee.FIRST_STAGE_HYSTERESIS);
    if (
      (n.index === 0 &&
        i.autoActive &&
        (h.gateAutoMode === "firstStageGatherHold" || h.pendingAutoRelease) &&
        re <= xe &&
        ((h.pendingAutoRelease = !1),
        (h.gatherLatched = !1),
        (h.staticBackdropUnlocked = !1),
        ke("onautotoscroll", o),
        Ge()),
      h.pendingAutoRelease)
    ) {
      if (i.autoActive) {
        ae();
        return;
      }
      (h.gatherLatched = !0), (h.pendingAutoRelease = !1);
    }
    const je = h.gatherLatched,
      C = ee.RAW_PROGRESS_NOISE_EPS;
    if (
      (h.gatherLatched &&
        !i.autoActive &&
        n.index === 0 &&
        re - s.local < -C &&
        (h.gatherLatched = !1),
      !h.gatherLatched && re >= Re
        ? (h.gatherLatched = !0)
        : h.gatherLatched && re <= xe && (h.gatherLatched = !1),
      h.gatherLatched)
    )
      if (Math.abs(U - u) <= 5e-4)
        (h.pendingAutoRelease = !1),
          (h.staticBackdropUnlocked = !0),
          ke("onscrolltoauto", o),
          Ge(),
          _e(u, o, "manual");
      else {
        h.pendingAutoRelease = !1;
        const V = Math.max(120, t.firstSlideAutoDurationMs ?? 1200);
        Tt(u, V, o, "firstStageGatherHold");
      }
    else {
      const V = M((re - m) / R),
        Ye = Math.pow(V, w),
        ne = b + (Y - b) * Ye,
        be = bo(t);
      je ||
      (i.autoActive && h.gateAutoMode === "firstStageGatherHold") ||
      (i.autoActive && h.gateAutoMode === "firstStageAutoToScroll")
        ? be > 0
          ? Math.abs(ne - U) <= ee.AUTO_TARGET_EPS
            ? ((h.staticBackdropUnlocked = !1),
              ke("onautotoscroll", o),
              Ge(),
              _e(ne, o, "manual"))
            : Tt(ne, be, o, "firstStageAutoToScroll", -1, !1)
          : ((h.staticBackdropUnlocked = !1),
            ke("onautotoscroll", o),
            Ge(),
            _e(ne, o, "manual"))
        : (Ge(), _e(ne, o, "manual"));
    }
    ae();
  }
  function ya() {
    if (!S.value) return;
    if (
      ((e = S.value.getContext("webgl2", { alpha: !0, antialias: !1 })), !e)
    ) {
      console.error("WebGL2 not supported");
      return;
    }
    e.enable(e.DEPTH_TEST),
      e.depthFunc(e.LEQUAL),
      e.depthMask(!0),
      e.enable(e.BLEND),
      e.blendFunc(e.SRC_ALPHA, e.ONE_MINUS_SRC_ALPHA);
    const a = ye(e, e.VERTEX_SHADER, go),
      r = ye(e, e.FRAGMENT_SHADER, ho),
      o = ye(e, e.VERTEX_SHADER, So),
      n = ye(e, e.FRAGMENT_SHADER, _o),
      s = ye(e, e.VERTEX_SHADER, po),
      u = ye(e, e.FRAGMENT_SHADER, vo),
      f = ye(e, e.VERTEX_SHADER, xo),
      x = ye(e, e.FRAGMENT_SHADER, Mo);
    if (((d = e.createProgram()), !d)) return;
    if (
      (e.attachShader(d, a),
      e.attachShader(d, r),
      e.linkProgram(d),
      !e.getProgramParameter(d, e.LINK_STATUS))
    ) {
      console.error("Particle program linking failed:", e.getProgramInfoLog(d));
      return;
    }
    if (((y = e.createProgram()), !y)) return;
    if (
      (e.attachShader(y, o),
      e.attachShader(y, n),
      e.linkProgram(y),
      !e.getProgramParameter(y, e.LINK_STATUS))
    ) {
      console.error("Backdrop program linking failed:", e.getProgramInfoLog(y));
      return;
    }
    if (((l.program = e.createProgram()), !l.program)) return;
    if (
      (e.attachShader(l.program, s),
      e.attachShader(l.program, u),
      e.linkProgram(l.program),
      !e.getProgramParameter(l.program, e.LINK_STATUS))
    ) {
      console.error(
        "Force program linking failed:",
        e.getProgramInfoLog(l.program),
      );
      return;
    }
    if (((D = e.createProgram()), !D)) return;
    if (
      (e.attachShader(D, f),
      e.attachShader(D, x),
      e.linkProgram(D),
      !e.getProgramParameter(D, e.LINK_STATUS))
    ) {
      console.error(
        "Composite program linking failed:",
        e.getProgramInfoLog(D),
      );
      return;
    }
    (T = {
      grid: e.getUniformLocation(d, "u_grid"),
      phase: e.getUniformLocation(d, "u_phase"),
      resolution: e.getUniformLocation(d, "u_resolution"),
      randomness: e.getUniformLocation(d, "u_randomness"),
      tex: e.getUniformLocation(d, "u_tex"),
      scatterDistance: e.getUniformLocation(d, "u_scatterDistance"),
      particleBaseScale: e.getUniformLocation(d, "u_particleBaseScale"),
      maxParticleScale: e.getUniformLocation(d, "u_maxParticleScale"),
      coverScale: e.getUniformLocation(d, "u_coverScale"),
      parallaxOffset: e.getUniformLocation(d, "u_parallaxOffset"),
      parallaxStrength: e.getUniformLocation(d, "u_parallaxStrength"),
      parallaxScale: e.getUniformLocation(d, "u_parallaxScale"),
      hoverSpeed: e.getUniformLocation(d, "u_hoverSpeed"),
      hoverAmplitude: e.getUniformLocation(d, "u_hoverAmplitude"),
      affectRatio: e.getUniformLocation(d, "u_affectRatio"),
      cursorRadius: e.getUniformLocation(d, "u_cursorRadius"),
      cursorScatterStrength: e.getUniformLocation(d, "u_cursorScatterStrength"),
      particleTension: e.getUniformLocation(d, "u_particleTension"),
      cursorMixStrength: e.getUniformLocation(d, "u_cursorMixStrength"),
      time: e.getUniformLocation(d, "u_time"),
      forceTex: e.getUniformLocation(d, "u_forceTex"),
      effectInfluenceStrength: e.getUniformLocation(
        d,
        "u_effectInfluenceStrength",
      ),
      effectHighlightStrength: e.getUniformLocation(
        d,
        "u_effectHighlightStrength",
      ),
    }),
      (N = {
        tex: e.getUniformLocation(y, "u_tex"),
        coverScale: e.getUniformLocation(y, "u_coverScale"),
        parallaxOffset: e.getUniformLocation(y, "u_parallaxOffset"),
        parallaxStrength: e.getUniformLocation(y, "u_parallaxStrength"),
        parallaxScale: e.getUniformLocation(y, "u_parallaxScale"),
      }),
      (l.uniforms = {
        prevTex: e.getUniformLocation(l.program, "u_prevTex"),
        segmentA: e.getUniformLocation(l.program, "u_segmentA"),
        segmentB: e.getUniformLocation(l.program, "u_segmentB"),
        radius: e.getUniformLocation(l.program, "u_radius"),
        aspect: e.getUniformLocation(l.program, "u_aspect"),
        strength: e.getUniformLocation(l.program, "u_strength"),
        decay: e.getUniformLocation(l.program, "u_decay"),
        tension: e.getUniformLocation(l.program, "u_tension"),
        mixStrength: e.getUniformLocation(l.program, "u_mixStrength"),
        time: e.getUniformLocation(l.program, "u_time"),
      }),
      (B = {
        tex0: e.getUniformLocation(D, "u_tex0"),
        tex1: e.getUniformLocation(D, "u_tex1"),
        tex2: e.getUniformLocation(D, "u_tex2"),
        tex3: e.getUniformLocation(D, "u_tex3"),
        weights: e.getUniformLocation(D, "u_weights"),
      });
    const A = new Float32Array([-1, -1, 1, -1, -1, 1, 1, -1, 1, 1, -1, 1]);
    (O = e.createVertexArray()),
      e.bindVertexArray(O),
      (q = e.createBuffer()),
      e.bindBuffer(e.ARRAY_BUFFER, q),
      e.bufferData(e.ARRAY_BUFFER, A, e.STATIC_DRAW),
      e.enableVertexAttribArray(0),
      e.vertexAttribPointer(0, 2, e.FLOAT, !1, 0, 0),
      Ct(!0),
      Ut(),
      xt(),
      Nt(),
      ae();
  }
  function Ia() {
    kt(),
      (pt = ""),
      (X = -1),
      (W = null),
      (me = 0),
      (De = 0),
      (Ve = 0),
      (de = 0),
      (dt = 0),
      (mt = !1),
      Ge(),
      (i.forcedPairActive = !1),
      (i.forcedFromIdx = -1),
      (i.forcedToIdx = -1),
      (i.forcedMix = 0),
      (i.forcedMixStart = 0),
      (h.returnToAuto = !1),
      (te = -1),
      (he = new Array(p.length).fill(!1)),
      (Ae = new Array(p.length).fill(1)),
      (h.gatherLatched = !1),
      (h.staticBackdropUnlocked = !1),
      (h.pendingAutoRelease = !1);
    for (const r of k) (r.slideIndex = -1), (r.lastTouchedFrame = 0);
    se.clear(), e && (Nt(), St());
    const a = t.progress;
    if (a != null && Number.isFinite(a)) {
      Fe(Number(a));
      return;
    }
    Fe(0);
  }
  function wa() {
    e &&
      (Lt(),
      Bt(),
      wt(),
      d && e.deleteProgram(d),
      y && e.deleteProgram(y),
      l.program && e.deleteProgram(l.program),
      D && e.deleteProgram(D),
      O && e.deleteVertexArray(O),
      q && e.deleteBuffer(q),
      (d = null),
      (y = null),
      (D = null),
      (l.program = null),
      (l.uniforms = null),
      (O = null),
      (q = null),
      (T = null),
      (N = null),
      (B = null),
      (e = null));
  }
  const Xt = (a) => {
    (t.progress !== void 0 && t.progress !== null) ||
      (Number.isFinite(a) && Fe(Number(a)));
  };
  return (
    Ue(() => {
      kt(),
        ya(),
        la(),
        (Me = new ResizeObserver(() => _t())),
        g.value && Me.observe(g.value),
        (Se = () => _t()),
        window.addEventListener("resize", Se),
        P.on("progress-change", Xt),
        requestAnimationFrame((a) => {
          (I = a), (at = a), (Ve = a), ae();
        }),
        t.progress !== void 0 &&
        t.progress !== null &&
        Number.isFinite(t.progress)
          ? Fe(Number(t.progress))
          : Fe(0);
    }),
    Xe(() => {
      fe !== -1 && cancelAnimationFrame(fe),
        ue !== -1 && cancelAnimationFrame(ue),
        Me && Me.disconnect(),
        Se && window.removeEventListener("resize", Se),
        ca(),
        P.off("progress-change", Xt),
        wa();
    }),
    Ie(
      () => [t.slides, t.src],
      () => {
        Ia();
      },
      { deep: !0 },
    ),
    Ie(
      () => t.progress,
      (a) => {
        a != null && Number.isFinite(a) && Fe(Number(a));
      },
      { immediate: !0 },
    ),
    Ie(
      () => {
        var a, r;
        return [
          t.height,
          t.dotSizePx,
          t.maxParticleCount,
          (a = t.grid) == null ? void 0 : a.cols,
          (r = t.grid) == null ? void 0 : r.rows,
        ];
      },
      () => {
        _t();
      },
    ),
    Ie(
      () => t.maxActiveLayers,
      () => {
        e && (xt(), ae());
      },
    ),
    Ie(
      () => [
        t.firstSlideScrollPhaseRatio,
        t.firstSlideIdleScatterProgress,
        t.firstSlideScrollDelayRatio,
        t.firstSlideScrollToAutoEasing,
        t.firstSlideAutoToScrollDurationMs,
        t.firstSlideAutoToScrollEasing,
        t.firstSlideInfluenceStretch,
        t.firstSlideGatherAmountAtThreshold,
        t.firstSlideAutoDurationMs,
        t.firstSlideDurationRatio,
      ],
      () => {
        Fe(de);
      },
    ),
    Ie(
      () => [
        t.randomness,
        t.scatterDistance,
        t.firstSlideScatterDistance,
        t.particleBaseScale,
        t.maxParticleScale,
        t.parallaxStrength,
        t.parallaxScale,
        t.hoverSpeed,
        t.hoverAmplitude,
        t.firstSlideHoverAmplitude,
        t.firstSlideAffectedParticlesRatio,
        t.blendSigma,
        t.cursorRadius,
        t.cursorScatterStrength,
        t.cursorLerp,
        t.cursorTrailDecay,
        t.cursorTrailLength,
        t.particleTension,
        t.cursorMixStrength,
        t.effectInfluenceStrength,
        t.effectHighlightStrength,
        t.manualBlendRiseMs,
        t.manualBlendFallMs,
      ],
      () => {
        ae();
      },
    ),
    { containerRef: g, canvasRef: S, debugSnapshot: Q }
  );
};
}

export type ScatterEmit = (name: string, payload: unknown) => void;
type Bus = { on(e: string, f: (...a: any[]) => void): unknown; off(e: string, f: (...a: any[]) => void): void };

/** Default prop values of the original component (with factory defaults evaluated). */
export function scatterDefaults() {
  const d = { ...ro };
  d.grid = typeof d.grid === "function" ? d.grid() : d.grid;
  d.src = typeof d.src === "function" ? d.src() : d.src;
  return d;
}

export function createScatterEngine(props: Record<string, any>, emit: ScatterEmit, bus: Bus) {
  const mounts = [], unmounts = [], watchers = [];
  const snap = (v) => JSON.stringify(v);
  const J = (v) => ({ value: v });
  const Ue = (f) => mounts.push(f);
  const Xe = (f) => unmounts.push(f);
  const Ie = (getter, cb, opts) => {
    const w = { getter, cb, last: snap(getter()) };
    watchers.push(w);
    if (opts && opts.immediate) cb(getter());
  };
  const Io = createIo(J, Ue, Xe, Ie);
  const api = Io(props, emit, bus);
  return {
    mount(container: HTMLElement, canvas: HTMLCanvasElement) {
      api.containerRef.value = container;
      api.canvasRef.value = canvas;
      mounts.forEach((f) => f());
    },
    unmount() { unmounts.forEach((f) => f()); },
    /** Re-run prop watchers after mutating `props` (equivalent of Vue reactivity). */
    update() {
      for (const w of watchers) {
        const v = snap(w.getter());
        if (v !== w.last) { w.last = v; w.cb(w.getter()); }
      }
    },
  };
}
