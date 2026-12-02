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
    p = p * 2.01 + vec2(13.7, 29.3);
    amp *= 0.5;
  }
  return value;
}

void main() {
  vec2 res = max(uRes, vec2(1.0));
  vec2 uv = gl_FragCoord.xy / res;
  float aspect = res.x / res.y;

  float verticalMask = smoothstep(0.5, 0.0, uv.y);
  verticalMask = verticalMask * verticalMask;

  vec2 p = vec2(uv.x * aspect * 1.6 - uTime * 0.015, uv.y * 2.4);
  float n = fbm(p);
  float mistDensity = smoothstep(0.25, 0.85, n);

  float a = clamp(mistDensity * verticalMask * 0.14, 0.0, 0.14);

  vec3 mist = vec3(0.953, 0.922, 0.867);
  gl_FragColor = vec4(mist * a, a);
}
