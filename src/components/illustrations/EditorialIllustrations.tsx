/**
 * CHILD SAFETY & IMAGERY NOTICE:
 * Per Kicchi-Care safeguarding rules, never use identifiable photos of children
 * without documented consent, safeguarding review, and EXIF metadata stripping.
 * All visual scenes below are custom-crafted vector illustrations depicting
 * hands, protective homes, Kisii County hills, caregivers, and community care.
 */
import { useMediaQuery } from '../../lib/useMediaQuery';

export function HeroCommunityIllustration({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Illustration of Kisii hills, a welcoming family homestead, and community hands supporting children safely"
      className={className}
    >
      {/* Organic warm backdrop */}
      <path
        d="M66 138C104 42 238 14 366 36C494 58 602 126 606 248C610 370 522 486 368 492C214 498 54 446 30 326C6 206 28 234 66 138Z"
        fill="#effaf7"
      />
      <circle cx="486" cy="116" r="56" fill="#fff1cc" />
      <circle cx="486" cy="116" r="34" fill="#f6b93b" fillOpacity="0.65" />

      {/* Kisii rolling green hills */}
      <path
        d="M52 344C140 278 248 286 352 328C456 370 538 342 588 310V410C588 438 564 460 536 460H104C75 460 52 438 52 410V344Z"
        fill="#d7f2ea"
      />
      <path
        d="M52 378C154 336 276 352 390 388C472 414 544 398 588 378V426C588 446 570 464 548 464H92C70 464 52 446 52 426V378Z"
        fill="#1f9d82"
        fillOpacity="0.22"
      />

      {/* Community trees */}
      <g>
        <rect x="122" y="276" width="12" height="58" rx="6" fill="#126655" />
        <circle cx="128" cy="252" r="34" fill="#1f9d82" />
        <circle cx="106" cy="264" r="22" fill="#157f69" />
        <circle cx="148" cy="264" r="24" fill="#157f69" />
      </g>
      <g>
        <rect x="498" y="290" width="10" height="48" rx="5" fill="#126655" />
        <circle cx="503" cy="270" r="28" fill="#1f9d82" fillOpacity="0.88" />
        <circle cx="485" cy="282" r="18" fill="#157f69" />
      </g>

      {/* Warm family home */}
      <g>
        <path d="M210 250L322 162L434 250V368C434 376.8 426.8 384 418 384H226C217.2 384 210 376.8 210 368V250Z" fill="#ffffff" stroke="#0b3d34" strokeWidth="4" />
        <path d="M192 260L322 152L452 260" stroke="#d9734e" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="296" y="302" width="52" height="82" rx="10" fill="#fbe9e2" stroke="#0b3d34" strokeWidth="3.5" />
        <rect x="234" y="272" width="40" height="36" rx="8" fill="#fff1cc" stroke="#0b3d34" strokeWidth="3" />
        <rect x="370" y="272" width="40" height="36" rx="8" fill="#fff1cc" stroke="#0b3d34" strokeWidth="3" />
      </g>

      {/* Stylized caregiver & child silhouettes walking together safely (backs/profiles, non-identifiable) */}
      <g>
        {/* Caregiver */}
        <circle cx="256" cy="340" r="16" fill="#0b3d34" />
        <path d="M234 422C234 388 244 364 256 364C268 364 278 388 278 422H234Z" fill="#157f69" />
        {/* Child holding caregiver's hand */}
        <circle cx="304" cy="364" r="12" fill="#0b3d34" />
        <path d="M289 422C289 398 296 382 304 382C312 382 319 398 319 422H289Z" fill="#e8a317" />
        {/* Joined hands */}
        <path d="M271 384L293 392" stroke="#0b3d34" strokeWidth="5" strokeLinecap="round" />
        {/* Second caregiver / elder */}
        <circle cx="378" cy="346" r="15" fill="#0b3d34" />
        <path d="M357 422C357 390 366 368 378 368C390 368 399 390 399 422H357Z" fill="#d9734e" />
      </g>

      {/* Soft protective arc beneath */}
      <path
        d="M148 440C244 470 400 470 492 440"
        stroke="#157f69"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="8 10"
      />
    </svg>
  );
}

export function KitengePatternOverlay({ className = '' }: { className?: string }) {
  const isMd = useMediaQuery('(min-width: 768px)');
  if (!isMd) return null;

  return (
    <svg
      aria-hidden="true"
      className={className}
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="kitenge-subtle" width="64" height="64" patternUnits="userSpaceOnUse">
          <path d="M32 4L60 32L32 60L4 32Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="32" cy="32" r="9" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="32" cy="4" r="3" fill="currentColor" />
          <circle cx="60" cy="32" r="3" fill="currentColor" />
          <circle cx="32" cy="60" r="3" fill="currentColor" />
          <circle cx="4" cy="32" r="3" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#kitenge-subtle)" />
    </svg>
  );
}

export function KisiiCountyMapSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Schematic map of Kisii County showing Kisii Central and surrounding sub-counties"
      className={className}
    >
      <rect width="480" height="340" rx="20" fill="#effaf7" />
      {/* Stylized Kisii County boundary */}
      <path
        d="M116 64L198 44L296 58L372 110L396 196L342 276L238 296L134 268L82 184L116 64Z"
        fill="#ffffff"
        stroke="#157f69"
        strokeWidth="2.5"
      />
      {/* Sub-county zones */}
      <path d="M198 44L228 160L116 142" stroke="#d7f2ea" strokeWidth="2" />
      <path d="M296 58L244 164L372 110" stroke="#d7f2ea" strokeWidth="2" />
      <path d="M228 160L238 296" stroke="#d7f2ea" strokeWidth="2" />
      <path d="M228 160L362 214" stroke="#d7f2ea" strokeWidth="2" />
      <path d="M104 206L228 160" stroke="#d7f2ea" strokeWidth="2" />

      {/* Kisii Central focal node */}
      <circle cx="236" cy="162" r="24" fill="#fff1cc" />
      <circle cx="236" cy="162" r="10" fill="#e8a317" stroke="#0b3d34" strokeWidth="2.5" />
      <text x="236" y="130" textAnchor="middle" fill="#0b3d34" fontSize="13" fontWeight="700">
        Kisii Central
      </text>

      {/* Sub-county labels */}
      <text x="164" y="102" textAnchor="middle" fill="#34423f" fontSize="11" fontWeight="600">
        Kitutu Chache
      </text>
      <text x="316" y="114" textAnchor="middle" fill="#34423f" fontSize="11" fontWeight="600">
        Nyaribari
      </text>
      <text x="148" y="218" textAnchor="middle" fill="#34423f" fontSize="11" fontWeight="600">
        Bonchari
      </text>
      <text x="312" y="226" textAnchor="middle" fill="#34423f" fontSize="11" fontWeight="600">
        Bobasi &amp; Bomachoge
      </text>
      <text x="192" y="264" textAnchor="middle" fill="#34423f" fontSize="11" fontWeight="600">
        South Mugirango
      </text>
    </svg>
  );
}
