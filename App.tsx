import React, { useState, useMemo } from 'react';
import { ServiceType, AnimalType, FilterState, SortOption } from './types';
import { MOCK_SITTERS, CITIES, INITIAL_FILTERS, WEIGHT_OPTIONS } from './constants';
import SitterCard from './components/SitterCard';
import FilterBar from './components/FilterBar';
import BottomSheet from './components/BottomSheet';
import Button from './components/Button';
import Chip from './components/Chip';
import BottomNav from './components/BottomNav';
import { Dog, Cat, MapPin, Check, ChevronRight } from 'lucide-react';

const App: React.FC = () => {
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [isPrimaryOpen, setIsPrimaryOpen] = useState(false);
  const [isSecondaryOpen, setIsSecondaryOpen] = useState(false);

  // Temporary state for filters inside sheets
  const [tempFilters, setTempFilters] = useState<FilterState>(INITIAL_FILTERS);

  // Open Handlers
  const handleOpenPrimary = () => {
    setTempFilters(filters);
    setIsPrimaryOpen(true);
  };

  const handleOpenSecondary = () => {
    setTempFilters(filters);
    setIsSecondaryOpen(true);
  };

  // Apply Handlers
  const applyPrimary = () => {
    setFilters(tempFilters);
    setIsPrimaryOpen(false);
  };

  const applySecondary = () => {
    setFilters(tempFilters);
    setIsSecondaryOpen(false);
  };

  // Mock Filtering
  const filteredSitters = useMemo(() => {
    return MOCK_SITTERS.filter(sitter => {
      if (filters.city && sitter.city !== filters.city) return false;
      return true; 
    }).sort((a, b) => {
      if (filters.sort === SortOption.PRICE_LOW) return a.price - b.price;
      if (filters.sort === SortOption.PRICE_HIGH) return b.price - a.price;
      if (filters.sort === SortOption.RATING) return b.rating - a.rating;
      return 0; // Popular default
    });
  }, [filters]);

  return (
    <div className="min-h-screen bg-white font-sans pb-24">
      
      {/* Header / Filter Bar */}
      <FilterBar 
        filters={filters} 
        onOpenPrimary={handleOpenPrimary} 
        onOpenSecondary={handleOpenSecondary} 
      />

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-4 pt-6">

        {/* Popular Cities Horizontal Scroll (Only if no results or generic browsing suggestion) */}
        {filteredSitters.length > 0 && (
           <div className="mb-8">
             <div className="flex items-center justify-between mb-4">
               <h2 className="text-xl font-extrabold text-neutral-900 tracking-tight">Популярне у {filters.city}</h2>
               <button className="text-sm font-semibold text-primary-600 flex items-center">
                 Всі
                 <ChevronRight className="w-4 h-4 ml-0.5" />
               </button>
             </div>
             
             {/* Grid */}
             <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 md:grid-cols-3">
               {filteredSitters.map(sitter => (
                 <SitterCard key={sitter.id} sitter={sitter} />
               ))}
             </div>
           </div>
        )}

        {/* Empty State */}
        {filteredSitters.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 px-4 text-center">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-neutral-100 text-4xl shadow-inner">
              🐶
            </div>
            <h3 className="text-2xl font-extrabold text-neutral-900">Ми нікого не знайшли</h3>
            <p className="mt-2 max-w-xs text-neutral-500">
              Спробуйте змінити параметри пошуку або обрати інше місто.
            </p>
            <Button variant="black" className="mt-8" onClick={() => setFilters(INITIAL_FILTERS)}>
              Скинути фільтри
            </Button>
            
            {/* Suggestions for empty state */}
            <div className="mt-12 w-full">
               <h4 className="text-sm font-bold text-neutral-400 uppercase tracking-wider mb-4">Спробуйте пошукати в інших містах</h4>
               <div className="flex flex-wrap justify-center gap-2">
                 {CITIES.slice(0, 3).map(city => (
                   <Chip 
                    key={city.id} 
                    label={city.name} 
                    onClick={() => setFilters({...filters, city: city.name})}
                   />
                 ))}
               </div>
            </div>
          </div>
        )}

        {/* Sentinel */}
        {filteredSitters.length > 0 && (
           <div className="py-12 flex justify-center">
             <div className="h-1 w-12 rounded-full bg-neutral-200"></div>
           </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <BottomNav />

      {/* --- Primary Filters Sheet --- */}
      <BottomSheet
        isOpen={isPrimaryOpen}
        onClose={() => setIsPrimaryOpen(false)}
        title="Параметри пошуку"
        footer={
          <Button variant="black" fullWidth onClick={applyPrimary} size="lg">
            Показати {MOCK_SITTERS.length} варіантів
          </Button>
        }
      >
        <div className="space-y-8 pb-4">
          {/* City */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-neutral-500 mb-3">Місто</h3>
            <div className="flex flex-wrap gap-2">
              {CITIES.map(city => (
                <Chip 
                  key={city.id} 
                  label={city.name} 
                  selected={tempFilters.city === city.name}
                  onClick={() => setTempFilters({...tempFilters, city: city.name})}
                />
              ))}
            </div>
          </div>

          {/* Animal */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-neutral-500 mb-3">Тварина</h3>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => setTempFilters({...tempFilters, animal: AnimalType.DOG})}
                className={`flex items-center justify-center p-4 rounded-2xl border-2 transition-all ${tempFilters.animal === AnimalType.DOG ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-100 bg-white text-neutral-600'}`}
              >
                <Dog className="w-6 h-6 mr-2" />
                <span className="font-bold">{AnimalType.DOG}</span>
              </button>
              <button 
                onClick={() => setTempFilters({...tempFilters, animal: AnimalType.CAT})}
                className={`flex items-center justify-center p-4 rounded-2xl border-2 transition-all ${tempFilters.animal === AnimalType.CAT ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-100 bg-white text-neutral-600'}`}
              >
                <Cat className="w-6 h-6 mr-2" />
                <span className="font-bold">{AnimalType.CAT}</span>
              </button>
            </div>
          </div>

          {/* Service */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-neutral-500 mb-3">Послуга</h3>
            <div className="flex flex-wrap gap-2">
              {Object.values(ServiceType).map(service => (
                <Chip 
                  key={service} 
                  label={service} 
                  selected={tempFilters.services.includes(service)}
                  onClick={() => {
                    const isActive = tempFilters.services.includes(service);
                    const newServices = isActive 
                      ? tempFilters.services.filter(s => s !== service)
                      : [...tempFilters.services, service];
                    setTempFilters({...tempFilters, services: newServices});
                  }}
                />
              ))}
            </div>
          </div>

          {/* Weight (Conditional) */}
          {tempFilters.animal === AnimalType.DOG && (
             <div className="animate-fade-in">
               <h3 className="text-sm font-bold uppercase tracking-wide text-neutral-500 mb-3">Вага собаки</h3>
               <div className="flex flex-wrap gap-2">
                 {WEIGHT_OPTIONS.map(weight => (
                   <Chip 
                    key={weight}
                    label={weight}
                    selected={tempFilters.weight === weight}
                    onClick={() => setTempFilters({...tempFilters, weight: tempFilters.weight === weight ? null : weight})}
                   />
                 ))}
               </div>
             </div>
          )}
        </div>
      </BottomSheet>

      {/* --- Secondary Filters Sheet --- */}
      <BottomSheet
        isOpen={isSecondaryOpen}
        onClose={() => setIsSecondaryOpen(false)}
        title="Фільтри"
        footer={
           <div className="flex gap-3">
             <Button variant="outline" className="flex-1" onClick={() => setTempFilters({...INITIAL_FILTERS, city: tempFilters.city})}>Скинути</Button>
             <Button variant="black" className="flex-[2]" onClick={applySecondary}>Застосувати</Button>
           </div>
        }
      >
        <div className="space-y-8 pb-4">
           {/* Sort */}
           <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-neutral-500 mb-3">Сортування</h3>
            <div className="flex flex-col gap-2">
              {Object.values(SortOption).map(opt => (
                <button
                  key={opt}
                  onClick={() => setTempFilters({...tempFilters, sort: opt})}
                  className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
                    tempFilters.sort === opt ? 'border-neutral-900 bg-neutral-50 text-neutral-900' : 'border-neutral-100 text-neutral-600'
                  }`}
                >
                  <span className="font-bold">{opt}</span>
                  {tempFilters.sort === opt && <div className="h-5 w-5 rounded-full bg-neutral-900 flex items-center justify-center"><Check className="w-3 h-3 text-white" /></div>}
                </button>
              ))}
            </div>
           </div>

           {/* Price Range */}
           <div>
             <h3 className="text-sm font-bold uppercase tracking-wide text-neutral-500 mb-4">Ціна (за добу)</h3>
             <div className="flex items-center gap-4">
               <div className="relative flex-1">
                 <input 
                    type="number"
                    className="w-full pl-4 pr-4 py-3 border-2 border-neutral-100 rounded-2xl text-lg font-bold focus:border-neutral-900 focus:outline-none transition-colors"
                    value={tempFilters.minPrice}
                    onChange={(e) => setTempFilters({...tempFilters, minPrice: Number(e.target.value)})}
                 />
                 <label className="absolute -top-6 left-1 text-xs font-bold text-neutral-400">Від</label>
                 <span className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 font-medium">₴</span>
               </div>
               <div className="w-4 h-0.5 bg-neutral-200"></div>
               <div className="relative flex-1">
                 <input 
                    type="number"
                    className="w-full pl-4 pr-4 py-3 border-2 border-neutral-100 rounded-2xl text-lg font-bold focus:border-neutral-900 focus:outline-none transition-colors"
                    value={tempFilters.maxPrice}
                    onChange={(e) => setTempFilters({...tempFilters, maxPrice: Number(e.target.value)})}
                 />
                  <label className="absolute -top-6 left-1 text-xs font-bold text-neutral-400">До</label>
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 font-medium">₴</span>
               </div>
             </div>
           </div>
        </div>
      </BottomSheet>

    </div>
  );
};

export default App;