import { motion, useReducedMotion } from 'motion/react';

interface PageBackdropProps {
  src: string;
  scrim?: 'hero' | 'soft';
}

export function PageBackdrop({ src, scrim = 'hero' }: PageBackdropProps) {
  const prefersReduced = useReducedMotion();

  return (
    <>
      <motion.img
        src={src}
        alt=""
        aria-hidden="true"
        width={1600}
        height={900}
        referrerPolicy="no-referrer"
        initial={prefersReduced ? false : { scale: 1.04, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none will-change-transform"
      />
      {scrim === 'hero' ? (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-cream via-cream/88 to-cream/32 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-cream/70 via-transparent to-cream/30 pointer-events-none"
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cream/88 pointer-events-none"
        />
      )}
      <p className="absolute bottom-3 right-4 z-[1] rounded-full bg-brand-950/45 px-2.5 py-1 text-[0.65rem] text-white/90 pointer-events-none">Illustrative image</p>
    </>
  );
}
