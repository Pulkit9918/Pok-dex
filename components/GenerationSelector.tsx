
import React from 'react';
import { Generation } from '../types';

interface GenerationSelectorProps {
  generations: Generation[];
  selectedGeneration: string;
  onSelectGeneration: (generationName: string) => void;
}

const GenerationSelector: React.FC<GenerationSelectorProps> = ({ generations, selectedGeneration, onSelectGeneration }) => {
  const formatName = (name: string) => {
      if (name === 'all-generations') return 'All Generations';
      return name.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  }

  return (
    <div className="relative w-full sm:w-auto">
      <select
        value={selectedGeneration}
        onChange={(e) => onSelectGeneration(e.target.value)}
        className="block appearance-none w-full bg-gray-700 border border-gray-600 text-white py-2 px-4 pr-8 rounded-lg shadow-md leading-tight focus:outline-none focus:bg-gray-600 focus:border-red-500 transition-colors"
        aria-label="Select Pokémon Generation"
      >
        {generations.map((gen) => (
          <option key={gen.name} value={gen.name === 'all-generations' ? 'all' : gen.name}>
            {formatName(gen.name)}
          </option>
        ))}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
          <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
        </svg>
      </div>
    </div>
  );
};

export default GenerationSelector;
