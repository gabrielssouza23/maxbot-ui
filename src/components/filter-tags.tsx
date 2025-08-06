"use client"

import { Search, X } from "lucide-react";
import React from "react";

interface FilterTagsProps {
  activeFilters: {
    types: Set<string>;
    titles: Set<string>;
  };
  onRemoveFilter: (filterType: 'types' | 'titles', value: string) => void;
}

export default function FilterTags({ activeFilters, onRemoveFilter }: FilterTagsProps) {
  return (
    <div className="flex items-start gap-6">
      <div className="flex gap-2 flex-wrap">
        {activeFilters.types.size > 0 && (
          <>
            {Array.from(activeFilters.types).map((type) => (
              <span key={type} className="py-2 px-4 bg-white rounded-full border border-zinc-300 text-maxbotBlue text-md font-semibold flex items-center justify-center gap-2">
                {type}
                <button 
                  onClick={() => onRemoveFilter('types', type)}
                  className="hover:bg-gray-100 rounded-full p-1"
                >
                  <X size={16} />
                </button>
              </span>
            ))}
          </>
        )}
        {activeFilters.titles.size > 0 && (
          <>
            {Array.from(activeFilters.titles).map((title) => (
              <span key={title} className="py-2 px-4 bg-white rounded-full border border-zinc-300 text-maxbotBlue text-md font-semibold flex items-center justify-center gap-2">
                {title}
                <button 
                  onClick={() => onRemoveFilter('titles', title)}
                  className="hover:bg-gray-100 rounded-full p-1"
                >
                  <X size={16} />
                </button>
              </span>
            ))}
          </>
        )}
        {activeFilters.types.size === 0 && activeFilters.titles.size === 0 && (
          <span className="py-2 px-4 bg-gray-100 rounded-full border border-zinc-300 text-gray-500 text-md">
            Nenhum filtro aplicado
          </span>
        )}
      </div>

      <div className="w-px bg-zinc-300 h-10" />

      <button className="bg-maxbotBlue text-white py-2 px-4 rounded transition flex gap-2 items-center justify-center hover:bg-maxbotBlue/80 cursor-pointer">
        <Search size={20} />
        Buscar
      </button>
    </div>
  );
} 