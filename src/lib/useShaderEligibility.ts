import { useEffect, useState } from 'react';
import { useMediaQuery } from './useMediaQuery';

interface NavigatorConnection {
  saveData?: boolean;
}

interface NavigatorWithCapabilities extends Navigator {
  connection?: NavigatorConnection;
  deviceMemory?: number;
}

let cachedWebGLSupport: boolean | null = null;

function probeWebGLSupport(): boolean {
  if (cachedWebGLSupport !== null) {
    return cachedWebGLSupport;
  }
  if (typeof document === 'undefined') {
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      powerPreference: 'low-power',
    });
    if (!gl) {
      cachedWebGLSupport = false;
      return false;
    }
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    cachedWebGLSupport = true;
    return true;
  } catch {
    cachedWebGLSupport = false;
    return false;
  }
}

export function useShaderEligibility(): boolean {
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [eligible, setEligible] = useState(false);

  useEffect(() => {
    if (!isDesktop || prefersReducedMotion) {
      setEligible(false);
      return;
    }

    if (typeof navigator === 'undefined') {
      setEligible(false);
      return;
    }

    const nav = navigator as NavigatorWithCapabilities;
    if (nav.connection?.saveData === true) {
      setEligible(false);
      return;
    }

    if (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency < 4) {
      setEligible(false);
      return;
    }

    if (typeof nav.deviceMemory === 'number' && nav.deviceMemory < 4) {
      setEligible(false);
      return;
    }

    setEligible(probeWebGLSupport());
  }, [isDesktop, prefersReducedMotion]);

  return eligible;
}
