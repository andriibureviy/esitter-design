import React from 'react';
import { SlidersHorizontal, Search } from 'lucide-react';
import { FilterState } from '../types';

interface FilterBarProps {
  filters: FilterState;
  onOpenPrimary: () => void;
  onOpenSecondary: () => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ filters, onOpenPrimary, onOpenSecondary }) => {
  const animalLabel = filters.animal ? filters.animal : 'Будь-яка тварина';
  const serviceLabel = filters.services.length > 0 ? filters.services[0] : 'Будь-яка послуга';
  
  return (
    <div className="sticky top-0 z-40 w-full bg-white/90 px-4 py-3 backdrop-blur-xl transition-all border-b border-neutral-100/50">
      <div className="mx-auto flex max-w-4xl gap-3">
        {/* Main Search Pill */}
        <button 
          onClick={onOpenPrimary}
          className="group relative flex flex-grow items-center rounded-full bg-white border border-neutral-200 py-2.5 pl-4 pr-14 text-left shadow-soft transition-all hover:border-neutral-300 hover:shadow-md active:scale-[0.99]"
        >
          <div className="mr-3 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-600 transition-colors group-hover:bg-primary-100">
            <Search className="h-5 w-5" />
          </div>
          
          <div className="flex flex-col justify-center">
            <span className="text-sm font-bold text-neutral-900 leading-tight">
              {filters.city}
            </span>
            <div className="flex items-center text-xs text-neutral-500 font-medium">
              <span className="truncate max-w-[100px] sm:max-w-[150px]">{animalLabel}</span>
              <span className="mx-1.5 opacity-30">|</span>
              <span className="truncate max-w-[100px] sm:max-w-[150px]">{serviceLabel}</span>
            </div>
          </div>

          {/* Decorative vertical separator inside (optional) */}
          <div className="absolute right-0 top-0 h-full w-12 flex items-center justify-center">
             {/* Could put a small icon or something here */}
          </div>
        </button>

        {/* Filter Slider Button */}
        <button 
          onClick={onOpenSecondary}
          className="flex flex-shrink-0 h-[52px] w-[52px] items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 shadow-soft transition-all hover:border-neutral-300 hover:shadow-md active:scale-90"
          aria-label="Additional filters"
        >
          <SlidersHorizontal className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default FilterBar;