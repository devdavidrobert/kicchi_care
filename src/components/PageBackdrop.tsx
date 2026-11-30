interface PageBackdropProps {
  src: string;
  scrim?: 'hero' | 'soft';
}

export function PageBackdrop({ src, scrim = 'hero' }: PageBackdropProps) {
  return (
    <>
      <img
        src={src}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
      />
      {scrim === 'hero' ? (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-cream/95 via-cream/85 to-cream/48 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-cream/75 via-transparent to-cream/35 pointer-events-none"
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cream/90 pointer-events-none"
        />
      )}
    </>
  );
}
