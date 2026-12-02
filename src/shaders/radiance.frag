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

  float t = uTime * 0.04;
  vec2 flowCoord = vec2(uv.x * aspect * 1.25 - t, uv.y * 1.55 + t * 0.35);
  float n = fbm(flowCoord);
  float silk = fbm(flowCoord * 1.55 + vec2(n * 0.9, -t * 0.55));

  vec2 anchor = vec2((uv.x - 0.78) * aspect, uv.y - 0.52);
  float radial = exp(-length(anchor + (n - 0.5) * 0.28) * 1.45);
  float ribbon = exp(-abs((uv.y - 0.52) - (silk - 0.5) * 0.45) * 3.8);

  // Strictly clear of the left-aligned typography column
  float rightMask = smoothstep(0.32, 0.74, uv.x);
  float verticalMask = smoothstep(0.0, 0.16, uv.y) * smoothstep(1.0, 0.84, uv.y);

  float intensity = clamp(radial * 0.75 + ribbon * 0.45 * silk, 0.0, 1.0);
  float dither = (hash(gl_FragCoord.xy) - 0.5) * 0.008;
  float a = clamp(intensity * rightMask * verticalMask * 0.26 + dither * intensity, 0.0, 0.26);

  vec3 emeraldWash = vec3(0.122, 0.616, 0.510);
  vec3 warmGold = vec3(0.890, 0.655, 0.184);
  vec3 col = mix(emeraldWash, warmGold, smoothstep(0.32, 0.82, silk) * 0.52);

  gl_FragColor = vec4(col * a, a);
}
