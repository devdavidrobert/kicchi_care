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
    p = p * 2.01 + vec2(11.7, 23.1);
    amp *= 0.5;
  }
  return value;
}

void main() {
  vec2 res = max(uRes, vec2(1.0));
  vec2 uv = gl_FragCoord.xy / res;
  float aspect = res.x / res.y;

  float t = uTime * 0.012;
  vec2 flowCoord = vec2(uv.x * aspect * 1.4 - t, uv.y * 1.6 + t * 0.4);
  float n = fbm(flowCoord);
  float silk = fbm(flowCoord * 1.5 + vec2(n * 0.85, -t * 0.5));

  vec2 anchor = vec2((uv.x - 0.76) * aspect, uv.y - 0.54);
  float radial = exp(-length(anchor + (n - 0.5) * 0.25) * 1.9);

  float rightBias = smoothstep(0.22, 0.82, uv.x);
  float verticalMask = smoothstep(0.0, 0.16, uv.y) * smoothstep(1.0, 0.84, uv.y);

  float intensity = clamp(radial * (0.5 + 0.5 * silk), 0.0, 1.0);
  float dither = (hash(gl_FragCoord.xy) - 0.5) * 0.005;
  float a = clamp(intensity * rightBias * verticalMask * 0.15 + dither * intensity, 0.0, 0.15);

  vec3 emeraldWash = vec3(0.082, 0.498, 0.412);
  vec3 warmGold = vec3(0.890, 0.655, 0.184);
  vec3 col = mix(emeraldWash, warmGold, smoothstep(0.35, 0.88, silk) * 0.45);

  gl_FragColor = vec4(col * a, a);
}
