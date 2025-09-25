
import React from 'react';
import { PokemonDetails } from '../types';

interface TeamBuilderProps {
  team: PokemonDetails[];
  onRemoveFromTeam: (pokemonId: number) => void;
  onSelectPokemon: (pokemon: PokemonDetails) => void;
}

const TeamBuilder: React.FC<TeamBuilderProps> = ({ team, onRemoveFromTeam, onSelectPokemon }) => {
  const slots = Array.from({ length: 6 });

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900/80 backdrop-blur-md z-30 shadow-[0_-5px_15px_rgba(0,0,0,0.2)] border-t border-gray-700/50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-center items-center space-x-2 md:space-x-4">
          {slots.map((_, index) => {
            const pokemon = team[index];
            return (
              <div key={index} className="w-16 h-16 md:w-20 md:h-20 bg-gray-700/50 rounded-full flex items-center justify-center border-2 border-dashed border-gray-600 relative group">
                {pokemon ? (
                  <>
                    <img
                      src={pokemon.sprites.front_default}
                      alt={pokemon.name}
                      className="w-14 h-14 md:w-16 md:h-16 cursor-pointer"
                      onClick={() => onSelectPokemon(pokemon)}
                      title={`View ${pokemon.name}`}
                    />
                    <button
                      onClick={() => onRemoveFromTeam(pokemon.id)}
                      className="absolute -top-1 -right-1 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                      title={`Remove ${pokemon.name}`}
                    >
                      &times;
                    </button>
                  </>
                ) : (
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-gray-600 rounded-full opacity-50"></div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TeamBuilder;
