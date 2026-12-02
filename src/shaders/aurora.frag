#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform float uTime;
uniform vec2 uRes;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));

  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 3; i++) {
    value += amp * noise(p);
    p = p * 2.02 + vec2(15.3, 27.9);
    amp *= 0.5;
  }
  return value;
}

void main() {
  vec2 res = max(uRes, vec2(1.0));
  vec2 uv = gl_FragCoord.xy / res;
  float aspect = res.x / res.y;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.45);

  float t = uTime * 0.045;
  float flow = fbm(vec2(p.x * 1.1 - t, p.y * 1.8 + t * 0.45));
  float detail = fbm(vec2(p.x * 1.9 + flow * 0.9 + t * 0.6, p.y * 1.6 - t * 0.25));

  float curve = sin(p.x * 1.35 + t * 1.4) * 0.14 + (flow - 0.5) * 0.38;
  float dist = p.y - curve;

  float coreRibbon = exp(-abs(dist) * 4.8) * (0.65 + 0.35 * detail);
  float softHalo = exp(-abs(dist) * 1.65) * 0.50;
  float rightBloom = exp(-length(vec2(p.x - 0.35 * aspect, p.y - 0.05)) * 1.75) * 0.55;

  float field = clamp(coreRibbon + softHalo * 0.45 + rightBloom * 0.45, 0.0, 1.0);

  float edgeMask =
    smoothstep(0.0, 0.14, uv.y) *
    smoothstep(1.0, 0.84, uv.y) *
    smoothstep(0.0, 0.10, uv.x) *
    smoothstep(1.0, 0.90, uv.x);

  // Keep bottom-left caption area quiet for crisp text contrast
  float textQuietZone = mix(0.45, 1.0, smoothstep(0.15, 0.55, uv.x) + smoothstep(0.22, 0.55, uv.y));
  textQuietZone = clamp(textQuietZone, 0.45, 1.0);

  float dither = (hash(gl_FragCoord.xy) - 0.5) * 0.008;
  float a = clamp(field * edgeMask * textQuietZone * 0.26 + dither * field, 0.0, 0.26);

  vec3 mintEmerald = vec3(0.486, 0.820, 0.729);
  vec3 warmSand = vec3(0.953, 0.922, 0.867);
  vec3 goldSun = vec3(0.890, 0.655, 0.184);

  vec3 col = mix(mintEmerald, warmSand, smoothstep(0.25, 0.85, coreRibbon));
  col = mix(col, goldSun, smoothstep(0.35, 0.90, rightBloom + detail * 0.25) * 0.48);

  gl_FragColor = vec4(col * a, a);
}
