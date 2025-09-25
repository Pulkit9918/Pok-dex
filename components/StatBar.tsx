
import React from 'react';
import { Stat } from '../types';

interface StatBarProps {
  stat: Stat;
  color: string;
}

const STAT_NAME_MAP: { [key: string]: string } = {
    'hp': 'HP',
    'attack': 'Attack',
    'defense': 'Defense',
    'special-attack': 'Sp. Atk',
    'special-defense': 'Sp. Def',
    'speed': 'Speed',
};

const StatBar: React.FC<StatBarProps> = ({ stat, color }) => {
  const percentage = Math.min((stat.base_stat / 255) * 100, 100);
  const statName = STAT_NAME_MAP[stat.stat.name] || stat.stat.name;
  
  return (
    <div className="flex items-center">
      <span className="w-24 text-sm font-semibold text-gray-400">{statName}</span>
      <span className="w-10 text-right font-bold">{stat.base_stat}</span>
      <div className="flex-1 bg-gray-700 rounded-full h-2.5 ml-2">
        <div 
          className="h-2.5 rounded-full transition-all duration-500" 
          style={{ width: `${percentage}%`, backgroundColor: color }}
        ></div>
      </div>
    </div>
  );
};

export default StatBar;
