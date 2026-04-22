import React from 'react';

export default function LotusLogo({ size = 40, animate = false }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      style={animate ? { animation: 'float 4s ease-in-out infinite' } : {}}
    >
      <defs>
        <linearGradient id="petalGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF4E8E" />
          <stop offset="100%" stopColor="#FF85B0" />
        </linearGradient>
        <linearGradient id="petalGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A855F7" />
          <stop offset="100%" stopColor="#FF4E8E" />
        </linearGradient>
        <linearGradient id="stemGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#00C48C" />
          <stop offset="100%" stopColor="#009B6E" />
        </linearGradient>
        <linearGradient id="centerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF9F1C" />
          <stop offset="100%" stopColor="#FFD700" />
        </linearGradient>
      </defs>

      {/* Stem */}
      <path d="M50 95 Q46 82 44 72" stroke="url(#stemGrad)" strokeWidth="3" fill="none" strokeLinecap="round"/>
      <path d="M50 95 Q54 82 56 72" stroke="url(#stemGrad)" strokeWidth="3" fill="none" strokeLinecap="round"/>

      {/* Leaf left */}
      <path d="M44 78 Q28 70 22 58 Q34 60 44 72 Z" fill="#00C48C" opacity="0.85"/>
      {/* Leaf right */}
      <path d="M56 78 Q72 70 78 58 Q66 60 56 72 Z" fill="#00C48C" opacity="0.85"/>

      {/* Outer petals (layer 1) */}
      <path d="M50 68 Q36 58 34 42 Q44 52 50 65 Z" fill="url(#petalGrad2)" opacity="0.7"/>
      <path d="M50 68 Q64 58 66 42 Q56 52 50 65 Z" fill="url(#petalGrad2)" opacity="0.7"/>
      <path d="M50 68 Q28 62 24 46 Q38 54 50 65 Z" fill="url(#petalGrad1)" opacity="0.6"/>
      <path d="M50 68 Q72 62 76 46 Q62 54 50 65 Z" fill="url(#petalGrad1)" opacity="0.6"/>

      {/* Middle petals (layer 2) */}
      <path d="M50 65 Q38 48 40 30 Q48 46 50 62 Z" fill="url(#petalGrad1)" opacity="0.85"/>
      <path d="M50 65 Q62 48 60 30 Q52 46 50 62 Z" fill="url(#petalGrad1)" opacity="0.85"/>
      <path d="M50 65 Q30 52 28 34 Q42 48 50 62 Z" fill="url(#petalGrad2)" opacity="0.75"/>
      <path d="M50 65 Q70 52 72 34 Q58 48 50 62 Z" fill="url(#petalGrad2)" opacity="0.75"/>

      {/* Inner petals (layer 3) */}
      <path d="M50 62 Q42 44 44 26 Q50 42 50 60 Z" fill="#FF4E8E"/>
      <path d="M50 62 Q58 44 56 26 Q50 42 50 60 Z" fill="#FF4E8E"/>
      <path d="M50 62 Q36 48 32 30 Q46 44 50 60 Z" fill="#D4006A" opacity="0.8"/>
      <path d="M50 62 Q64 48 68 30 Q54 44 50 60 Z" fill="#D4006A" opacity="0.8"/>

      {/* Center top petal */}
      <path d="M50 60 Q45 38 50 20 Q55 38 50 60 Z" fill="url(#petalGrad1)"/>

      {/* Stamen / center */}
      <circle cx="50" cy="56" r="7" fill="url(#centerGrad)" opacity="0.95"/>
      <circle cx="50" cy="56" r="4" fill="#FFD700"/>
      <circle cx="50" cy="56" r="2" fill="#FF9F1C"/>
    </svg>
  );
}
