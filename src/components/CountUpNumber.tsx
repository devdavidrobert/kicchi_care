interface CountUpNumberProps {
  value: number;
  suffix?: string;
  durationMs?: number;
  className?: string;
}

export function CountUpNumber({
  value,
  suffix = '',
  className = '',
}: CountUpNumberProps) {
  return (
    <span className={`tabular-nums ${className}`}>
      {value}
      {suffix}
    </span>
  );
}
