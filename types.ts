
export interface Generation {
  name: string;
  url: string;
}

export interface Pokemon {
  name: string;
  url: string;
}

export interface PokemonSpecies {
  pokemon_species: Pokemon;
}

export interface Type {
  slot: number;
  type: {
    name: string;
    url: string;
  };
}

export interface Stat {
  base_stat: number;
  effort: number;
  stat: {
    name: string;
    url: string;
  };
}

export interface Ability {
    ability: {
        name: string;
        url: string;
    };
    is_hidden: boolean;
    slot: number;
}

export interface PokemonDetails {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: Type[];
  stats: Stat[];
  abilities: Ability[];
  sprites: {
    front_default: string;
    other: {
      'official-artwork': {
        front_default: string;
      };
    };
  };
  is_legendary: boolean;
  is_mythical: boolean;
  evolution_chain_url: string;
  generation: string;
}

// For Evolution Chain
export interface EvolutionLink {
  id: string;
  name:string;
}

export interface EvolutionChainAPIResponse {
    chain: ChainLink;
}
  
export interface ChainLink {
    species: {
      name: string;
      url: string;
    };
    evolves_to: ChainLink[];
}
