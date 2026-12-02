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
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.38);

  float t = uTime * 0.015;
  float flow = fbm(vec2(p.x * 1.35 - t, p.y * 2.1 + t * 0.5));
  float warp = fbm(vec2(p.x * 2.05 + flow * 0.75 + t * 0.6, p.y * 1.75));

  float arc = abs(p.y + (flow - 0.5) * 0.36);
  float horizonGlow = exp(-arc * 5.0) * (0.55 + 0.45 * warp);
  float sideBloom = exp(-length(vec2(p.x - 0.36, p.y - 0.04)) * 2.3) * 0.65;

  float field = clamp(horizonGlow + sideBloom * 0.55, 0.0, 1.0);
  float edgeMask =
    smoothstep(0.0, 0.14, uv.y) *
    smoothstep(1.0, 0.84, uv.y) *
    smoothstep(0.0, 0.10, uv.x) *
    smoothstep(1.0, 0.90, uv.x);

  float dither = (hash(gl_FragCoord.xy) - 0.5) * 0.006;
  float a = clamp(field * edgeMask * 0.16 + dither * field, 0.0, 0.16);

  vec3 emeraldGlow = vec3(0.275, 0.722, 0.612);
  vec3 warmSand = vec3(0.953, 0.922, 0.867);
  vec3 goldAccent = vec3(0.890, 0.655, 0.184);

  vec3 col = mix(emeraldGlow, warmSand, smoothstep(0.25, 0.85, horizonGlow));
  col = mix(col, goldAccent, smoothstep(0.45, 0.95, sideBloom) * 0.35);

  gl_FragColor = vec4(col * a, a);
}
