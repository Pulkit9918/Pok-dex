
import { Generation, Pokemon, PokemonDetails, EvolutionChainAPIResponse, EvolutionLink, ChainLink } from '../types';

const API_BASE_URL = 'https://pokeapi.co/api/v2';

const fetchData = async <T,>(url: string): Promise<T> => {
  try {
    const fullUrl = url.startsWith('http') ? url : `${API_BASE_URL}/${url}`;
    const response = await fetch(fullUrl);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Failed to fetch from ${url}:`, error);
    throw error;
  }
};

interface GenerationListResponse {
  results: Generation[];
}

export const getGenerations = async (): Promise<Generation[]> => {
  const data = await fetchData<GenerationListResponse>('generation');
  return data.results.filter(g => !g.name.startsWith('generation-ix')); // Filter out new gens if needed
};

interface AllPokemonResponse {
    results: Pokemon[];
}

export const getAllPokemonDetails = async (): Promise<PokemonDetails[]> => {
    // Fetch a list of all pokemon species
    const allPokemonList = await fetchData<AllPokemonResponse>('pokemon-species?limit=10000');
    
    const pokemonPromises = allPokemonList.results.map(species => {
        // Extract ID from URL for stability
        const id = species.url.split('/pokemon-species/')[1].replace('/', '');
        return getPokemonDetails(id);
    });

    // Use Promise.all to fetch details in parallel
    // Using a concurrency limiter would be better for production to avoid overwhelming the API
    const pokemonDetailsList = await Promise.all(pokemonPromises);
    
    const validPokemonDetails = pokemonDetailsList.filter(p => p !== null) as PokemonDetails[];
    
    validPokemonDetails.sort((a, b) => a.id - b.id);
    
    return validPokemonDetails;
}


interface PokemonSpeciesData {
    is_legendary: boolean;
    is_mythical: boolean;
    evolution_chain: {
        url: string;
    },
    generation: {
        name: string;
    }
}

export const getPokemonDetails = async (nameOrId: string): Promise<PokemonDetails> => {
    const pokemonPromise = fetchData<Omit<PokemonDetails, 'is_legendary' | 'is_mythical' | 'evolution_chain_url' | 'generation'>>(`pokemon/${nameOrId}`);
    const speciesPromise = fetchData<PokemonSpeciesData>(`pokemon-species/${nameOrId}`);
    
    const [pokemonData, speciesData] = await Promise.all([pokemonPromise, speciesPromise]);

    return {
        ...pokemonData,
        is_legendary: speciesData.is_legendary,
        is_mythical: speciesData.is_mythical,
        evolution_chain_url: speciesData.evolution_chain.url,
        generation: speciesData.generation.name
    };
};

const parseEvolutionChain = (chainLink: ChainLink): EvolutionLink[] => {
    let chain: EvolutionLink[] = [];
    let current = chainLink;
    while (current) {
        const id = current.species.url.split('/pokemon-species/')[1].replace('/', '');
        chain.push({ name: current.species.name, id });
        current = current.evolves_to[0];
    }
    return chain;
};


export const getEvolutionChain = async (url: string): Promise<EvolutionLink[]> => {
    const data = await fetchData<EvolutionChainAPIResponse>(url);
    return parseEvolutionChain(data.chain);
};
