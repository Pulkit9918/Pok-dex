
import React from 'react';
import { PokemonDetails, EvolutionLink } from '../types';
import { POKEMON_TYPE_COLORS } from '../constants';
import StatBar from './StatBar';
import LegendaryBadge from './LegendaryBadge';
import EvolutionChain from './EvolutionChain';

interface PokemonDetailModalProps {
  pokemon: PokemonDetails;
  geminiDescription: string;
  isLoadingDescription: boolean;
  onClose: () => void;
  onAddToTeam: (pokemon: PokemonDetails) => void;
  onRemoveFromTeam: (pokemonId: number) => void;
  isPokemonInTeam: boolean;
  teamIsFull: boolean;
  evolutionChain: EvolutionLink[];
  isLoadingEvolution: boolean;
  onSelectEvolution: (pokemon: PokemonDetails) => void;
}

const PokemonDetailModal: React.FC<PokemonDetailModalProps> = ({ 
    pokemon, geminiDescription, isLoadingDescription, onClose,
    onAddToTeam, onRemoveFromTeam, isPokemonInTeam, teamIsFull,
    evolutionChain, isLoadingEvolution, onSelectEvolution
}) => {
  const mainType = pokemon.types[0].type.name;
  const cardColor = POKEMON_TYPE_COLORS[mainType] || POKEMON_TYPE_COLORS.normal;

  return (
    <div 
        className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4 animate-fade-in" 
        onClick={onClose}
    >
      <div 
        className="bg-gray-800 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl relative border-4"
        style={{ borderColor: cardColor }}
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-white bg-red-600 hover:bg-red-700 rounded-full w-8 h-8 flex items-center justify-center z-10"
          aria-label="Close"
        >
          &times;
        </button>
        
        <div className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row items-center justify-between md:space-x-8">
                <div className="flex flex-col md:flex-row items-center text-center md:text-left md:space-x-8">
                    <div className="flex-shrink-0 bg-gray-700/50 rounded-full p-2 relative" style={{ boxShadow: `0 0 25px ${cardColor}` }}>
                        <div className="absolute inset-0 rounded-full" style={{ background: `radial-gradient(circle, ${cardColor}30, transparent 70%)` }}></div>
                        <img 
                            src={pokemon.sprites.other['official-artwork'].front_default} 
                            alt={pokemon.name} 
                            className="w-40 h-40 md:w-48 md:h-48 relative z-10"
                        />
                    </div>
                    <div className="mt-4 md:mt-0">
                        <span className="text-2xl text-gray-400">#{pokemon.id.toString().padStart(3, '0')}</span>
                        <h2 className="text-4xl md:text-5xl font-bold capitalize mb-2">{pokemon.name}</h2>
                        <div className="flex justify-center md:justify-start space-x-2 mb-4">
                            {pokemon.types.map(({ type }) => (
                                <span 
                                    key={type.name} 
                                    className="px-4 py-1 rounded-full text-sm font-bold text-white" 
                                    style={{ backgroundColor: POKEMON_TYPE_COLORS[type.name] || '#A8A878' }}
                                >
                                    {type.name.toUpperCase()}
                                </span>
                            ))}
                        </div>
                        <LegendaryBadge isLegendary={pokemon.is_legendary} isMythical={pokemon.is_mythical} size="md" />
                    </div>
                </div>

                <div className="mt-6 md:mt-0 flex-shrink-0">
                    {isPokemonInTeam ? (
                        <button onClick={() => onRemoveFromTeam(pokemon.id)} className="bg-red-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-red-700 transition-colors">
                            Remove from Team
                        </button>
                    ) : (
                        <button 
                            onClick={() => onAddToTeam(pokemon)} 
                            className="bg-blue-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed"
                            disabled={teamIsFull}
                            title={teamIsFull ? "Your team is full!" : "Add to team"}
                        >
                            Add to Team
                        </button>
                    )}
                </div>
            </div>

            <div className="mt-6">
                <h3 className="text-2xl font-semibold mb-3 border-b-2 pb-2" style={{borderColor: cardColor}}>Pokédex Entry</h3>
                <div className="bg-gray-900 p-4 rounded-lg min-h-[80px]">
                    {isLoadingDescription && !geminiDescription && (
                      <div className="flex items-center space-x-2 text-gray-400">
                        <div className="w-5 h-5 border-2 border-gray-500 border-t-transparent rounded-full animate-spin"></div>
                        <span>Professor Gemini is thinking...</span>
                      </div>
                    )}
                    <p className="text-gray-300 italic">{geminiDescription}</p>
                </div>
            </div>
            
            <div className="mt-6">
                <h3 className="text-2xl font-semibold mb-3 border-b-2 pb-2" style={{borderColor: cardColor}}>Evolution Chain</h3>
                <div className="bg-gray-900 p-4 rounded-lg">
                    <EvolutionChain 
                        chain={evolutionChain} 
                        isLoading={isLoadingEvolution}
                        onSelectEvolution={onSelectEvolution}
                        currentPokemonId={pokemon.id}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div>
                    <h3 className="text-2xl font-semibold mb-3 border-b-2 pb-2" style={{borderColor: cardColor}}>Base Stats</h3>
                    <div className="space-y-2">
                        {pokemon.stats.map(stat => (
                            <StatBar key={stat.stat.name} stat={stat} color={cardColor} />
                        ))}
                    </div>
                </div>
                <div>
                    <h3 className="text-2xl font-semibold mb-3 border-b-2 pb-2" style={{borderColor: cardColor}}>Details</h3>
                    <div className="bg-gray-900 p-4 rounded-lg">
                        <h4 className="font-bold text-gray-400 mb-2">Abilities</h4>
                        <ul className="list-disc list-inside space-y-1 mb-4">
                        {pokemon.abilities.map(({ ability }) => (
                            <li key={ability.name} className="capitalize text-gray-300">{ability.name.replace('-', ' ')}</li>
                        ))}
                        </ul>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <h4 className="font-bold text-gray-400">Height</h4>
                                <p className="text-lg">{(pokemon.height / 10).toFixed(1)} m</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-400">Weight</h4>
                                <p className="text-lg">{(pokemon.weight / 10).toFixed(1)} kg</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
};

export default PokemonDetailModal;
