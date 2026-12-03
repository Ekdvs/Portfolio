import React, { useMemo } from 'react';

const randomFor = (seed: number) => {
  const value = Math.sin(seed * 127.1) * 43758.5453;
  return value - Math.floor(value);
};

const Snowfall: React.FC<{ count?: number }> = ({ count = 45 }) => {
  const flakes = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: randomFor(i * 5 + 1) * 100,
        size: 8 + randomFor(i * 5 + 2) * 18,
        duration: 8 + randomFor(i * 5 + 3) * 12,
        delay: -randomFor(i * 5 + 4) * 15,
        drift: (randomFor(i * 5 + 5) - 0.5) * 120,
        char: randomFor(i * 5 + 6) > 0.5 ? '❄' : '•',
      })),
    [count]
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden>
      {flakes.map((f) => (
        <span
          key={f.id}
          className="snowflake"
          style={{
            left: `${f.left}%`,
            fontSize: f.size,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            '--drift': `${f.drift}px`,
          } as React.CSSProperties & { '--drift': string }}
        >
          {f.char}
        </span>
      ))}
    </div>
  );
};

export default Snowfall;