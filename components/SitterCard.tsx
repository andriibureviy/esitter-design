import React from 'react';
import { Star, MapPin, ShieldCheck, Heart } from 'lucide-react';
import { Sitter } from '../types';

interface SitterCardProps {
  sitter: Sitter;
}

const SitterCard: React.FC<SitterCardProps> = ({ sitter }) => {
  return (
    <div className="group relative flex flex-col bg-transparent">
      {/* Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-neutral-200">
        {sitter.coverImage ? (
          <img 
            src={sitter.coverImage} 
            alt={sitter.name} 
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" 
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-neutral-100 text-neutral-300">
            <ShieldCheck className="h-12 w-12 opacity-20" />
          </div>
        )}
        
        {/* Favorite Button Overlay */}
        <button className="absolute right-3 top-3 rounded-full bg-black/10 p-2 backdrop-blur-sm transition hover:bg-black/20 active:scale-90">
          <Heart className="h-5 w-5 text-white" />
        </button>

        {/* Avatar Overlay (Bottom Left) */}
        <div className="absolute bottom-3 left-3 flex items-center gap-2">
           <div className="relative">
             <img 
               src={sitter.avatarUrl} 
               alt={sitter.name} 
               className="h-10 w-10 rounded-full border-2 border-white object-cover shadow-sm"
             />
             {sitter.isVerified && (
               <div className="absolute -bottom-0.5 -right-0.5 rounded-full bg-white p-[2px]">
                 <ShieldCheck className="h-3.5 w-3.5 fill-primary-500 text-white" />
               </div>
             )}
           </div>
        </div>
      </div>

      {/* Content */}
      <div className="mt-3 flex flex-col px-1">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-bold leading-tight text-neutral-900">{sitter.name}</h3>
            <div className="mt-1 flex items-center text-sm font-medium text-neutral-500">
              <MapPin className="mr-1 h-3.5 w-3.5" />
              {sitter.city}
            </div>
          </div>
          
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-bold text-neutral-900">{sitter.rating}</span>
            <span className="text-sm text-neutral-400">({sitter.reviewsCount})</span>
          </div>
        </div>

        <div className="mt-2 flex items-baseline gap-1">
          <span className="text-lg font-extrabold text-neutral-900">
            {sitter.price} ₴
          </span>
          <span className="text-sm text-neutral-500">/ день</span>
        </div>

        {/* Services Tags - simplified */}
        <div className="mt-2 flex flex-wrap gap-1.5 opacity-80">
          {sitter.services.slice(0, 3).map((service, idx) => (
            <span key={idx} className="text-xs text-neutral-500">
              • {service}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SitterCard;