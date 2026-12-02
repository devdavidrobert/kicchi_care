import { useEffect, useRef, useState } from 'react';
import { cn } from '../lib/utils';
import vert from '../shaders/fullscreen.vert?raw';

interface ShaderBackdropProps {
  frag: string;
  scale?: number;
  className?: string;
  sessionKey?: string;
}

const ANIMATION_DURATION_MS = 8000;
const EASE_START_RATIO = 0.65;
const frozenSessionTimes = new Map<string, number>();

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) {
    throw new Error('Failed to create shader');
  }
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(shader) || 'Shader compilation failed';
    gl.deleteShader(shader);
    throw new Error(info);
  }
  return shader;
}

export default function ShaderBackdrop({
  frag,
  scale = 0.5,
  className,
  sessionKey,
}: ShaderBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let disposed = false;
    let rafId: number | null = null;
    let isIntersecting = false;
    let isVisible =
      typeof document === 'undefined' ? true : document.visibilityState !== 'hidden';
    let contextLost = false;

    const cacheKey = sessionKey ?? frag;
    const previouslyFrozenTime = frozenSessionTimes.get(cacheKey);
    let isFrozen = previouslyFrozenTime !== undefined;
    let activeElapsedMs = isFrozen ? ANIMATION_DURATION_MS : 0;
    let shaderTime = previouslyFrozenTime ?? 0;
    let lastTickMs: number | null = null;

    let gl: WebGLRenderingContext | null = null;
    let vertexShader: WebGLShader | null = null;
    let fragmentShader: WebGLShader | null = null;
    let program: WebGLProgram | null = null;
    let buffer: WebGLBuffer | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let intersectionObserver: IntersectionObserver | null = null;

    const cleanupResources = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      if (gl && !gl.isContextLost()) {
        if (buffer) gl.deleteBuffer(buffer);
        if (program) gl.deleteProgram(program);
        if (vertexShader) gl.deleteShader(vertexShader);
        if (fragmentShader) gl.deleteShader(fragmentShader);
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      }
    };

    try {
      gl = canvas.getContext('webgl', {
        alpha: true,
        premultipliedAlpha: true,
        antialias: false,
        powerPreference: 'low-power',
      });

      if (!gl) {
        setFailed(true);
        return;
      }

      vertexShader = compileShader(gl, gl.VERTEX_SHADER, vert);
      fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, frag);

      program = gl.createProgram();
      if (!program) {
        throw new Error('Failed to create WebGL program');
      }

      gl.attachShader(program, vertexShader);
      gl.attachShader(program, fragmentShader);
      gl.linkProgram(program);

      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        const info = gl.getProgramInfoLog(program) || 'Program link failed';
        throw new Error(info);
      }

      const aPosLoc = gl.getAttribLocation(program, 'aPos');
      if (aPosLoc < 0) {
        throw new Error('Missing aPos attribute');
      }

      buffer = gl.createBuffer();
      if (!buffer) {
        throw new Error('Failed to create vertex buffer');
      }

      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 3, -1, -1, 3]),
        gl.STATIC_DRAW
      );
      gl.enableVertexAttribArray(aPosLoc);
      gl.vertexAttribPointer(aPosLoc, 2, gl.FLOAT, false, 0, 0);

      gl.useProgram(program);
      gl.clearColor(0, 0, 0, 0);

      const uTimeLoc = gl.getUniformLocation(program, 'uTime');
      const uResLoc = gl.getUniformLocation(program, 'uRes');

      const updateSize = (): boolean => {
        if (!gl || disposed || contextLost) return false;
        const clientWidth = canvas.clientWidth;
        const clientHeight = canvas.clientHeight;
        if (clientWidth <= 0 || clientHeight <= 0) return false;

        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const targetWidth = Math.max(1, Math.round(clientWidth * dpr * scale));
        const targetHeight = Math.max(1, Math.round(clientHeight * dpr * scale));

        if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
          canvas.width = targetWidth;
          canvas.height = targetHeight;
        }
        gl.viewport(0, 0, canvas.width, canvas.height);
        return true;
      };

      const drawFrame = (timeSec: number) => {
        if (!gl || disposed || contextLost) return;
        if (canvas.width <= 0 || canvas.height <= 0) return;
        gl.clear(gl.COLOR_BUFFER_BIT);
        if (uTimeLoc !== null) gl.uniform1f(uTimeLoc, timeSec);
        if (uResLoc !== null) gl.uniform2f(uResLoc, canvas.width, canvas.height);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };

      const tick = (now: number) => {
        if (disposed || contextLost || isFrozen || !isIntersecting || !isVisible) {
          rafId = null;
          lastTickMs = null;
          return;
        }

        if (lastTickMs !== null) {
          const dtMs = Math.min(Math.max(now - lastTickMs, 0), 100);
          activeElapsedMs = Math.min(activeElapsedMs + dtMs, ANIMATION_DURATION_MS);

          const progress = activeElapsedMs / ANIMATION_DURATION_MS;
          let speed = 1;
          if (progress > EASE_START_RATIO) {
            const t = (progress - EASE_START_RATIO) / (1 - EASE_START_RATIO);
            speed = 1 - t * t * (3 - 2 * t);
          }

          shaderTime += (dtMs / 1000) * speed;
        }
        lastTickMs = now;

        drawFrame(shaderTime);

        if (activeElapsedMs >= ANIMATION_DURATION_MS) {
          isFrozen = true;
          frozenSessionTimes.set(cacheKey, shaderTime);
          rafId = null;
          lastTickMs = null;
          return;
        }

        rafId = window.requestAnimationFrame(tick);
      };

      const syncLoop = () => {
        if (disposed || contextLost || isFrozen) {
          if (rafId !== null) {
            window.cancelAnimationFrame(rafId);
            rafId = null;
          }
          lastTickMs = null;
          return;
        }

        if (isIntersecting && isVisible) {
          if (rafId === null) {
            lastTickMs = null;
            rafId = window.requestAnimationFrame(tick);
          }
        } else if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
          lastTickMs = null;
        }
      };

      if (updateSize()) {
        drawFrame(shaderTime);
      }

      if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(() => {
          if (disposed || contextLost) return;
          if (updateSize() && (isFrozen || !isIntersecting || !isVisible)) {
            drawFrame(shaderTime);
          }
        });
        resizeObserver.observe(canvas);
      }

      if (typeof IntersectionObserver !== 'undefined') {
        intersectionObserver = new IntersectionObserver(
          (entries) => {
            const entry = entries[0];
            if (!entry) return;
            isIntersecting = entry.isIntersecting;
            syncLoop();
          },
          { threshold: 0 }
        );
        intersectionObserver.observe(canvas);
      } else {
        isIntersecting = true;
        syncLoop();
      }

      const handleVisibilityChange = () => {
        isVisible = document.visibilityState !== 'hidden';
        syncLoop();
      };

      const handleContextLost = (event: Event) => {
        event.preventDefault();
        contextLost = true;
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        lastTickMs = null;
      };

      document.addEventListener('visibilitychange', handleVisibilityChange);
      canvas.addEventListener('webglcontextlost', handleContextLost);

      return () => {
        disposed = true;
        document.removeEventListener('visibilitychange', handleVisibilityChange);
        canvas.removeEventListener('webglcontextlost', handleContextLost);
        cleanupResources();
      };
    } catch {
      cleanupResources();
      setFailed(true);
      return;
    }
  }, [frag, scale, sessionKey]);

  if (failed) {
    return null;
  }

  return <canvas ref={canvasRef} aria-hidden="true" className={cn('pointer-events-none', className)} />;
}
