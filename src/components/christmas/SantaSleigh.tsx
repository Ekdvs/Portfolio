import React, { useState } from 'react';

const SantaSleigh: React.FC = () => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className="pointer-events-none fixed bottom-6 left-0 z-[55] sleigh-pass"
      aria-hidden
    >
      <div className="sleigh-flip">
        {imgFailed ? (
          // Fallback if the animation file is missing
          <div className="flex items-end text-5xl md:text-7xl">
            <span>🦌🦌🦌</span>
            <span className="-ml-1">🛷</span>
            <span className="-ml-9 md:-ml-14 mb-2 md:mb-4 text-4xl md:text-5xl">🎅</span>
          </div>
        ) : (
          <img
            src="/santa-sleigh.webp"
            alt=""
            className="w-64 md:w-[28rem] drop-shadow-[0_0_18px_rgba(255,255,255,0.25)]"
            onError={() => setImgFailed(true)}
          />
        )}
      </div>
    </div>
  );
};

export default SantaSleigh;