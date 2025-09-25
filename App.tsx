
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Generation, PokemonDetails, EvolutionLink } from './types';
import { getGenerations, getAllPokemonDetails, getEvolutionChain, getPokemonDetails } from './services/pokeapiService';
import { generatePokedexEntry } from './services/geminiService';
import GenerationSelector from './components/GenerationSelector';
import PokemonList from './components/PokemonList';
import PokemonDetailModal from './components/PokemonDetailModal';
import Loader from './components/Loader';
import SearchBar from './components/SearchBar';
import Logo from './components/Logo';
import TeamBuilder from './components/TeamBuilder';

const App: React.FC = () => {
  const [generations, setGenerations] = useState<Generation[]>([]);
  const [selectedGenerationName, setSelectedGenerationName] = useState<string>('all');
  const [allPokemon, setAllPokemon] = useState<PokemonDetails[]>([]);
  const [selectedPokemonDetails, setSelectedPokemonDetails] = useState<PokemonDetails | null>(null);
  const [geminiDescription, setGeminiDescription] = useState<string>('');
  const [isLoadingApp, setIsLoadingApp] = useState<boolean>(true);
  const [isLoadingDetails, setIsLoadingDetails] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [team, setTeam] = useState<PokemonDetails[]>(() => {
    try {
      const savedTeam = localStorage.getItem('gemini-dex-team');
      return savedTeam ? JSON.parse(savedTeam) : [];
    } catch (error) {
      return [];
    }
  });
  const [evolutionChain, setEvolutionChain] = useState<EvolutionLink[]>([]);
  const [isLoadingEvolution, setIsLoadingEvolution] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem('gemini-dex-team', JSON.stringify(team));
  }, [team]);
  

  useEffect(() => {
    const fetchInitialData = async () => {
      setIsLoadingApp(true);
      setError(null);
      try {
        const genData = await getGenerations();
        setGenerations(genData);
        const pokemonData = await getAllPokemonDetails();
        setAllPokemon(pokemonData);
      } catch (err) {
        setError('Failed to fetch the Pokédex. Please check your connection and try again.');
      } finally {
        setIsLoadingApp(false);
      }
    };
    fetchInitialData();
  }, []);


  const handleSelectPokemon = useCallback(async (pokemon: PokemonDetails | {id: string, name: string}) => {
    setIsLoadingDetails(true);
    setIsLoadingEvolution(true);
    setGeminiDescription('');
    setEvolutionChain([]);
    
    // Ensure we have the full pokemon details
    const details = 'types' in pokemon ? pokemon : await getPokemonDetails(pokemon.name);
    setSelectedPokemonDetails(details);

    try {
        const chain = await getEvolutionChain(details.evolution_chain_url);
        setEvolutionChain(chain);
    } catch (err) {
        console.error("Failed to fetch evolution chain");
    } finally {
        setIsLoadingEvolution(false);
    }

    try {
      const description = await generatePokedexEntry(details);
      setGeminiDescription(description);
    } catch (err) {
      setError(`Failed to generate entry for ${details.name}.`);
    } finally {
      setIsLoadingDetails(false);
    }
  }, []);

  const handleCloseModal = () => {
    setSelectedPokemonDetails(null);
    setGeminiDescription('');
    setEvolutionChain([]);
  };
  
  const handleGenerationChange = (generationName: string) => {
    setSelectedGenerationName(generationName);
  }

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  const handleAddToTeam = (pokemon: PokemonDetails) => {
    if (team.length < 6 && !team.some(p => p.id === pokemon.id)) {
      setTeam([...team, pokemon]);
    }
  };

  const handleRemoveFromTeam = (pokemonId: number) => {
    setTeam(team.filter(p => p.id !== pokemonId));
  };


  const filteredPokemon = useMemo(() => {
    let pokemonToFilter = allPokemon;

    if (selectedGenerationName !== 'all') {
        pokemonToFilter = allPokemon.filter(p => p.generation === selectedGenerationName);
    }

    const query = searchQuery.toLowerCase().trim();
    if (!query) return pokemonToFilter;

    return pokemonToFilter.filter(p => {
        const nameMatch = p.name.toLowerCase().includes(query);
        const typeMatch = p.types.some(t => t.type.name.toLowerCase().includes(query));
        const legendaryMatch = p.is_legendary && 'legendary'.includes(query);
        const mythicalMatch = p.is_mythical && 'mythical'.includes(query);
        return nameMatch || typeMatch || legendaryMatch || mythicalMatch;
    });
  }, [allPokemon, searchQuery, selectedGenerationName]);


  return (
    <div className="min-h-screen bg-transparent text-white font-sans pb-28">
      <header className="bg-gray-900/80 backdrop-blur-sm sticky top-0 z-20 py-6 shadow-lg border-b border-gray-700/50">
        <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                <div className="flex items-center space-x-4">
                    <Logo className="w-12 h-12" />
                    <h1 className="text-4xl font-bold text-blue-400 tracking-wider" style={{ textShadow: '0 0 10px rgba(96, 165, 250, 0.6)' }}>
                        GeminiDex
                    </h1>
                </div>
                <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4 w-full md:w-auto">
                    <GenerationSelector
                        generations={[{ name: 'all-generations', url: ''}, ...generations]}
                        selectedGeneration={selectedGenerationName}
                        onSelectGeneration={handleGenerationChange}
                    />
                    <SearchBar
                        searchQuery={searchQuery}
                        onSearchChange={handleSearchChange}
                    />
                </div>
            </div>
        </div>
      </header>


      <main className="container mx-auto px-4 py-8">
        {error && <p className="text-center text-red-400">{error}</p>}
        {isLoadingApp ? (
          <div className="flex justify-center items-center h-64">
             <Loader message="Summoning all Pokémon..." />
          </div>
        ) : (
          <>
            {filteredPokemon.length > 0 ? (
              <PokemonList pokemonList={filteredPokemon} onSelectPokemon={handleSelectPokemon} />
            ) : (
              <div className="text-center py-16">
                <p className="text-2xl text-gray-500">No Pokémon found.</p>
                {searchQuery && <p className="text-gray-400 mt-2">Try searching by name, type, "legendary", or "mythical".</p>}
              </div>
            )}
          </>
        )}
      </main>

      {selectedPokemonDetails && (
        <PokemonDetailModal
          pokemon={selectedPokemonDetails}
          geminiDescription={geminiDescription}
          isLoadingDescription={isLoadingDetails}
          onClose={handleCloseModal}
          onAddToTeam={handleAddToTeam}
          onRemoveFromTeam={handleRemoveFromTeam}
          isPokemonInTeam={team.some(p => p.id === selectedPokemonDetails.id)}
          evolutionChain={evolutionChain}
          isLoadingEvolution={isLoadingEvolution}
          onSelectEvolution={handleSelectPokemon}
          teamIsFull={team.length >= 6}
        />
      )}
      <TeamBuilder 
        team={team} 
        onRemoveFromTeam={handleRemoveFromTeam}
        onSelectPokemon={handleSelectPokemon}
      />
    </div>
  );
};

export default App;
