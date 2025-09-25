

import React, { useState } from 'react';
import { PokemonDetails } from '../types';
import LegendaryBadge from './LegendaryBadge';

interface PokemonCardProps {
  pokemon: PokemonDetails;
  onSelect: (pokemon: PokemonDetails) => void;
}

const PokemonCard: React.FC<PokemonCardProps> = ({ pokemon, onSelect }) => {
  const [isImageLoading, setIsImageLoading] = useState(true);

  const imageUrl = pokemon.sprites.other['official-artwork'].front_default;
  const id = pokemon.id.toString();

  const formatName = (name: string) => {
    return name.charAt(0).toUpperCase() + name.slice(1);
  };

  return (
    <div
      className="bg-gray-800 rounded-lg p-4 flex flex-col items-center justify-center cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-lg group border-2 border-transparent hover:border-red-500/50 hover:shadow-red-500/20 relative"
      onClick={() => onSelect(pokemon)}
      style={{ willChange: 'transform, border-color, box-shadow' }}
    >
      <LegendaryBadge isLegendary={pokemon.is_legendary} isMythical={pokemon.is_mythical} size="sm" />
      <div className="relative w-32 h-32 mb-2">
        {isImageLoading && (
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-gray-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        )}
        <img
          src={imageUrl}
          alt={pokemon.name}
          className={`w-full h-full object-contain transition-opacity duration-500 ${isImageLoading ? 'opacity-0' : 'opacity-100'}`}
          onLoad={() => setIsImageLoading(false)}
          onError={() => setIsImageLoading(false)} // Handle image load error
          loading="lazy"
        />
      </div>
      <div className="text-center">
        <span className="text-gray-400 text-sm">#{id.padStart(3, '0')}</span>
        <h3 className="text-lg font-semibold capitalize text-center text-gray-200 group-hover:text-red-400 transition-colors">
          {formatName(pokemon.name)}
        </h3>
      </div>
    </div>
  );
};

export default PokemonCard;
