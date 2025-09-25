
import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="GeminiDex Logo"
      role="img"
    >
      <defs>
        <clipPath id="clipTop">
          <rect x="0" y="0" width="100" height="50" />
        </clipPath>
      </defs>
      {/* White bottom half */}
      <circle cx="50" cy="50" r="48" fill="#f9fafb" />
      {/* Blue top half */}
      <circle cx="50" cy="50" r="48" fill="#3b82f6" clipPath="url(#clipTop)" />
      
      {/* Red decorations */}
      <path d="M35,20 v10 h-12.5" fill="none" stroke="#ef4444" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M65,20 v10 h12.5" fill="none" stroke="#ef4444" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />

      {/* Black outline */}
      <circle cx="50" cy="50" r="48" fill="none" stroke="#111827" strokeWidth="4" />
      {/* Center band */}
      <line x1="2" y1="50" x2="98" y2="50" stroke="#111827" strokeWidth="8" />
      {/* Center button */}
      <circle cx="50" cy="50" r="16" fill="#f9fafb" stroke="#111827" strokeWidth="4" />
      <circle cx="50" cy="50" r="8" fill="#f9fafb" stroke="#111827" strokeWidth="2.5" />
    </svg>
  );
};

export default Logo;
