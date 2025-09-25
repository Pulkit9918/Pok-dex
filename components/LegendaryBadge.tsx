
import React from 'react';

interface LegendaryBadgeProps {
  isLegendary: boolean;
  isMythical: boolean;
  size?: 'sm' | 'md';
}

const LegendaryBadge: React.FC<LegendaryBadgeProps> = ({ isLegendary, isMythical, size = 'sm' }) => {
  if (!isLegendary && !isMythical) {
    return null;
  }

  const type = isLegendary ? 'Legendary' : 'Mythical';
  const color = isLegendary ? 'bg-yellow-500/20 text-yellow-300 border-yellow-400/50' : 'bg-purple-500/20 text-purple-300 border-purple-400/50';
  const icon = (
    <svg xmlns="http://www.w3.org/2000/svg" className={`${size === 'sm' ? 'h-3 w-3' : 'h-4 w-4'} mr-1`} viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );

  if (size === 'sm') {
    return (
      <div 
        title={type}
        className={`absolute top-1 right-1 ${isLegendary ? 'text-yellow-400' : 'text-purple-400'} opacity-80 group-hover:opacity-100 transition-opacity`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center px-3 py-1 rounded-full border text-xs font-bold ${color}`}>
      {icon}
      {type}
    </div>
  );
};

export default LegendaryBadge;
