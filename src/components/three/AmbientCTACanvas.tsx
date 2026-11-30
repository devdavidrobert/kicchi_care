import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const _dummy = new THREE.Object3D();

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

/**
 * Subtle ambient 3D particle & ribbon backdrop for CTA bands.
 * Automatically disables motion when prefers-reduced-motion is enabled.
 */
export function AmbientCTACanvas() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const container = mountRef.current;
    if (!container) return;

    const testCanvas = document.createElement('canvas');
    if (!testCanvas.getContext('webgl2') && !testCanvas.getContext('webgl')) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const scene = new THREE.Scene();

    const w = Math.max(container.clientWidth, 300);
    const h = Math.max(container.clientHeight, 220);
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 50);
    camera.position.set(0, 0, 12);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(w, h);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const light = new THREE.DirectionalLight(0xfff1cc, 1.4);
    light.position.set(4, 6, 8);
    scene.add(light);
    scene.add(new THREE.HemisphereLight(0xd7f2ea, 0x0b3d34, 0.9));

    const count = 36;
    const geo = new THREE.OctahedronGeometry(0.14, 0);
    const mat = new THREE.MeshStandardMaterial({
      color: 0xf6b93b,
      emissive: 0xe8a317,
      emissiveIntensity: 0.45,
      transparent: true,
      opacity: 0.55,
      roughness: 0.3,
      metalness: 0.25,
    });
    const instanced = new THREE.InstancedMesh(geo, mat, count);
    instanced.frustumCulled = false;
    scene.add(instanced);

    const seeds = Array.from({ length: count }, (_, i) => ({
      x: ((i / count) - 0.5) * 20,
      y: (Math.sin(i * 2.1) * 3.2),
      z: (Math.cos(i * 1.7) * 2.5) - 1,
      speed: 0.35 + (i % 4) * 0.12,
      phase: i * 0.9,
      scale: 0.55 + (i % 3) * 0.3,
    }));

    const onResize = () => {
      if (!container) return;
      const cw = Math.max(container.clientWidth, 300);
      const ch = Math.max(container.clientHeight, 220);
      camera.aspect = cw / ch;
      camera.updateProjectionMatrix();
      renderer.setSize(cw, ch);
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function tick() {
      if (disposed) return;
      const elapsed = clock.getElapsedTime();

      for (let i = 0; i < count; i++) {
        const s = seeds[i];
        const yOffset = Math.sin(elapsed * s.speed + s.phase) * 0.7;
        const xOffset = Math.cos(elapsed * 0.25 + s.phase) * 0.4;
        _dummy.position.set(s.x + xOffset, s.y + yOffset, s.z);
        _dummy.rotation.set(elapsed * 0.35 + s.phase, elapsed * 0.45, 0);
        _dummy.scale.setScalar(s.scale);
        _dummy.updateMatrix();
        instanced.setMatrixAt(i, _dummy.matrix);
      }
      instanced.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none opacity-60"
    />
  );
}
