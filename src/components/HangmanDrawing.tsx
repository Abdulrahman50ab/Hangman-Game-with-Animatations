import React from 'react';

interface HangmanDrawingProps {
  wrongGuessCount: number;
}

const BODY_PARTS = [
  // Head
  <circle key="head" cx="50" cy="25" r="10" className="animate-draw" />,
  // Body
  <line key="body" x1="50" y1="35" x2="50" y2="70" className="animate-draw" />,
  // Left arm
  <line key="leftArm" x1="50" y1="45" x2="35" y2="55" className="animate-draw" />,
  // Right arm
  <line key="rightArm" x1="50" y1="45" x2="65" y2="55" className="animate-draw" />,
  // Left leg
  <line key="leftLeg" x1="50" y1="70" x2="35" y2="85" className="animate-draw" />,
  // Right leg
  <line key="rightLeg" x1="50" y1="70" x2="65" y2="85" className="animate-draw" />,
];

export default function HangmanDrawing({ wrongGuessCount }: HangmanDrawingProps) {
  return (
    <div className="flex justify-center">
      <div className="relative">
        <svg width="200" height="200" viewBox="0 0 100 100" className="border-2 border-white/30 dark:border-white/20 rounded-lg bg-white/5 dark:bg-white/5">
          {/* Gallows */}
          <g stroke="currentColor" strokeWidth="2" fill="none" className="text-white dark:text-white">
            {/* Base */}
            <line x1="10" y1="95" x2="40" y2="95" />
            {/* Pole */}
            <line x1="25" y1="95" x2="25" y2="5" />
            {/* Top beam */}
            <line x1="25" y1="5" x2="55" y2="5" />
            {/* Noose */}
            <line x1="50" y1="5" x2="50" y2="15" />
          </g>
          
          {/* Body parts */}
          <g stroke="currentColor" strokeWidth="2" fill="none" className="text-red-400 dark:text-red-300">
            {BODY_PARTS.slice(0, wrongGuessCount)}
          </g>
        </svg>
        
        {wrongGuessCount >= 6 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-6xl animate-bounce">💀</div>
          </div>
        )}
      </div>
    </div>
  );
}