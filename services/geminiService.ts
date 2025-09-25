
import { GoogleGenAI } from "@google/genai";
import { PokemonDetails } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generatePokedexEntry = async (pokemon: PokemonDetails): Promise<string> => {
  const model = "gemini-2.5-flash";
  const types = pokemon.types.map(t => t.type.name).join('/');
  const abilities = pokemon.abilities.map(a => a.ability.name.replace('-', ' ')).join(', ');

  const prompt = `You are a world-renowned Pokémon Professor. Create a creative and engaging Pokédex entry for ${pokemon.name}.
  
  - Pokémon Name: ${pokemon.name}
  - Type(s): ${types}
  - Key Abilities: ${abilities}
  
  The entry should be 2-3 sentences long, capturing the essence and character of the Pokémon in a style fitting for an official Pokédex. Do not repeat the pokemon's name in the entry.`;

  try {
    const response = await ai.models.generateContent({
        model,
        contents: prompt
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error generating Pokédex entry:", error);
    return `Could not generate a creative Pokédex entry for ${pokemon.name}. Please try again later.`;
  }
};
