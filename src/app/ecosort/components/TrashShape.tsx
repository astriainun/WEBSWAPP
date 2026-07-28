import React, { useId } from 'react';

export function TrashShape({
  shape = 'box',
  color = '#ffffff',
  className = '',
}: {
  shape?: 'box' | 'cylinder' | 'sphere' | 'capsule';
  color?: string;
  className?: string;
}) {
  const rawId = useId();
  const idPrefix = rawId.replace(/[^a-zA-Z0-9]/g, '');
  
  const safeColor = color || '#ffffff';
  
  // Create a darker shade for the gradient to simulate 3D
  const hex2rgb = (hex: string) => {
    const v = parseInt(hex.replace('#', ''), 16);
    return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
  };
  
  let rgb = [200, 200, 200];
  try {
    if (safeColor.startsWith('#')) rgb = hex2rgb(safeColor);
  } catch (e) {}

  const darkColor = `rgb(${Math.max(0, rgb[0] - 80)}, ${Math.max(0, rgb[1] - 80)}, ${Math.max(0, rgb[2] - 80)})`;
  const lightColor = safeColor;
  const shadowColor = `rgba(0,0,0,0.3)`;

  if (shape === 'sphere') {
    return (
      <svg viewBox="0 0 100 100" className={className} style={{ filter: 'drop-shadow(0px 8px 6px rgba(0,0,0,0.2))' }}>
        <defs>
          <radialGradient id={`sphereGrad-${idPrefix}`} cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
            <stop offset="20%" stopColor={lightColor} />
            <stop offset="80%" stopColor={darkColor} />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.5" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="45" fill={`url(#sphereGrad-${idPrefix})`} />
      </svg>
    );
  }

  if (shape === 'cylinder') {
    return (
      <svg viewBox="0 0 100 100" className={className} style={{ filter: 'drop-shadow(0px 8px 6px rgba(0,0,0,0.2))' }}>
        <defs>
          <linearGradient id={`cylGrad-${idPrefix}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={darkColor} />
            <stop offset="30%" stopColor={lightColor} />
            <stop offset="70%" stopColor={lightColor} />
            <stop offset="100%" stopColor={darkColor} />
          </linearGradient>
          <linearGradient id={`cylTopGrad-${idPrefix}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
            <stop offset="100%" stopColor={lightColor} />
          </linearGradient>
        </defs>
        {/* Main body */}
        <path d="M 20 25 L 20 80 A 30 10 0 0 0 80 80 L 80 25 Z" fill={`url(#cylGrad-${idPrefix})`} />
        {/* Bottom curve shadow */}
        <ellipse cx="50" cy="80" rx="30" ry="10" fill={darkColor} opacity="0.8" />
        {/* Top face */}
        <ellipse cx="50" cy="25" rx="30" ry="10" fill={`url(#cylTopGrad-${idPrefix})`} stroke={darkColor} strokeWidth="1" />
      </svg>
    );
  }

  if (shape === 'capsule') {
    return (
      <svg viewBox="0 0 100 100" className={className} style={{ filter: 'drop-shadow(0px 8px 6px rgba(0,0,0,0.2))' }}>
        <defs>
          <linearGradient id={`capGrad-${idPrefix}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={darkColor} />
            <stop offset="35%" stopColor={lightColor} />
            <stop offset="65%" stopColor={lightColor} />
            <stop offset="100%" stopColor={darkColor} />
          </linearGradient>
          <radialGradient id={`capTopGrad-${idPrefix}`} cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
            <stop offset="40%" stopColor={lightColor} />
            <stop offset="100%" stopColor={darkColor} />
          </radialGradient>
        </defs>
        <path d="M 30 30 L 30 70 A 20 20 0 0 0 70 70 L 70 30 Z" fill={`url(#capGrad-${idPrefix})`} />
        <path d="M 30 30 A 20 20 0 0 1 70 30 Z" fill={`url(#capTopGrad-${idPrefix})`} />
        <path d="M 30 70 A 20 20 0 0 0 70 70 Z" fill={`url(#capGrad-${idPrefix})`} />
      </svg>
    );
  }

  // Default to box
  return (
    <svg viewBox="0 0 100 100" className={className} style={{ filter: 'drop-shadow(0px 8px 6px rgba(0,0,0,0.2))' }}>
      <defs>
        <linearGradient id={`boxFrontGrad-${idPrefix}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={lightColor} />
          <stop offset="100%" stopColor={darkColor} />
        </linearGradient>
        <linearGradient id={`boxTopGrad-${idPrefix}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6"/>
          <stop offset="100%" stopColor={lightColor} />
        </linearGradient>
      </defs>
      {/* Front face */}
      <polygon points="20,40 60,40 60,90 20,90" fill={`url(#boxFrontGrad-${idPrefix})`} stroke={darkColor} strokeWidth="1" />
      {/* Top face */}
      <polygon points="40,20 80,20 60,40 20,40" fill={`url(#boxTopGrad-${idPrefix})`} stroke={darkColor} strokeWidth="1" />
      {/* Right face */}
      <polygon points="60,40 80,20 80,70 60,90" fill={darkColor} stroke={darkColor} strokeWidth="1" />
    </svg>
  );
}
