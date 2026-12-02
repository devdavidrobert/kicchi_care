import { responsiveSrcSets } from '../assets/media';
import { useMediaQuery } from '../lib/useMediaQuery';

interface PageBackdropProps {
  src: string;
  scrim?: 'standard' | 'soft';
}

export function PageBackdrop({ src, scrim = 'standard' }: PageBackdropProps) {
  const isDesktopOrTablet = useMediaQuery('(min-width: 768px)');
  if (!isDesktopOrTablet) return null;

  return (
    <>
      <img
        src={src}
        srcSet={responsiveSrcSets[src]}
        sizes="100vw"
        alt=""
        aria-hidden="true"
        width={1376}
        height={768}
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
      />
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
