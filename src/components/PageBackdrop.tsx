import { responsiveSrcSets } from '../assets/media';

interface PageBackdropProps {
  src: string;
  scrim?: 'standard' | 'soft';
}

export function PageBackdrop({ src, scrim = 'standard' }: PageBackdropProps) {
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
      <p className="absolute bottom-3 right-4 z-[1] rounded-full bg-brand-950/65 px-2.5 py-1 text-[11px] font-medium text-white/90 pointer-events-none">
        Illustrative image
      </p>
    </>
  );
}
