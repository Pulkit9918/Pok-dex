
import React from 'react';
import { EvolutionLink, PokemonDetails } from '../types';
import { getPokemonDetails } from '../services/pokeapiService';

interface EvolutionChainProps {
    chain: EvolutionLink[];
    isLoading: boolean;
    onSelectEvolution: (pokemon: PokemonDetails) => void;
    currentPokemonId: number;
}

const EvolutionChain: React.FC<EvolutionChainProps> = ({ chain, isLoading, onSelectEvolution, currentPokemonId }) => {
    
    const handleSelect = async (id: string, name: string) => {
        if (parseInt(id) === currentPokemonId) return; // Don't reload if it's the current one
        try {
            const pokemonDetails = await getPokemonDetails(name);
            onSelectEvolution(pokemonDetails);
        } catch (error) {
            console.error("Failed to fetch pokemon details for evolution chain link", error);
        }
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-24">
                <div className="w-6 h-6 border-2 border-gray-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        )
    }

    if (!chain || chain.length <= 1) {
        return <p className="text-center text-gray-400 italic">This Pokémon does not evolve.</p>;
    }

    return (
        <div className="flex justify-center items-center space-x-2 md:space-x-4 overflow-x-auto p-2">
            {chain.map((link, index) => (
                <React.Fragment key={link.id}>
                    <div 
                        className={`flex flex-col items-center text-center cursor-pointer p-2 rounded-lg transition-colors ${parseInt(link.id) === currentPokemonId ? 'bg-gray-700/50' : 'hover:bg-gray-700/30'}`}
                        onClick={() => handleSelect(link.id, link.name)}
                    >
                        <img 
                            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${link.id}.png`}
                            alt={link.name}
                            className="w-16 h-16 md:w-20 md:h-20"
                            loading="lazy"
                        />
                        <p className="text-xs md:text-sm capitalize font-semibold mt-1">{link.name}</p>
                    </div>
                    {index < chain.length - 1 && (
                        <div className="text-gray-500 text-2xl font-light self-center pb-6">&gt;</div>
                    )}
                </React.Fragment>
            ))}
        </div>
    );
};

export default EvolutionChain;
