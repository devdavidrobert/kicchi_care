import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { responsiveSrcSets } from '../assets/media';
import { useMediaQuery } from '../lib/useMediaQuery';
import { useShaderEligibility } from '../lib/useShaderEligibility';
import { cn } from '../lib/utils';
import radianceFrag from '../shaders/radiance.frag?raw';

const ShaderBackdrop = lazy(() => import('./ShaderBackdrop'));

interface PageBackdropProps {
  src: string;
  scrim?: 'standard' | 'soft';
  withShader?: boolean;
  shaderKey?: string;
}

function RadianceOverlay({ sessionKey }: { sessionKey?: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setVisible(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <ShaderBackdrop
      frag={radianceFrag}
      sessionKey={sessionKey}
      className={cn(
        'absolute inset-0 h-full w-full transition-opacity duration-500',
        visible ? 'opacity-100' : 'opacity-0'
      )}
    />
  );
}

export function PageBackdrop({
  src,
  scrim = 'standard',
  withShader = false,
  shaderKey,
}: PageBackdropProps) {
  const isDesktopOrTablet = useMediaQuery('(min-width: 768px)');
  const shaderEligible = useShaderEligibility();
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    setImgLoaded(false);
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setImgLoaded(true);
    }
  }, [src]);

  if (!isDesktopOrTablet) return null;

  return (
    <>
      <img
        ref={imgRef}
        src={src}
        srcSet={responsiveSrcSets[src]}
        sizes="100vw"
        alt=""
        aria-hidden="true"
        width={1376}
        height={768}
        onLoad={() => setImgLoaded(true)}
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
      />
      {withShader && imgLoaded && shaderEligible && (
        <Suspense fallback={null}>
          <RadianceOverlay sessionKey={shaderKey} />
        </Suspense>
      )}
      {scrim === 'standard' ? (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-cream via-cream/95 to-cream/78 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-cream/40 via-transparent to-cream pointer-events-none"
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cream/88 pointer-events-none"
        />
      )}
    </>
  );
}
