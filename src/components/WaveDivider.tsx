interface WaveDividerProps {
  from?: 'cream' | 'white' | 'brand';
  to?: 'cream' | 'white' | 'brand';
  flip?: boolean;
}

const bgMap = {
  cream: '#fffaf2',
  white: '#ffffff',
  brand: '#effaf7',
};

export function WaveDivider({ from = 'cream', to = 'white', flip = false }: WaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden leading-none"
      style={{ backgroundColor: bgMap[from] }}
    >
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        className={`w-full h-8 md:h-12 block ${flip ? 'scale-x-[-1]' : ''}`}
      >
        <path
          d="M0,22 C280,58 540,-6 860,26 C1120,52 1300,18 1440,8 L1440,56 L0,56 Z"
          fill={bgMap[to]}
        />
      </svg>
    </div>
  );
}
