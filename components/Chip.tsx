import React from 'react';

interface ChipProps {
  label: string;
  selected?: boolean;
  onClick?: () => void;
  icon?: React.ReactNode;
}

const Chip: React.FC<ChipProps> = ({ label, selected = false, onClick, icon }) => {
  return (
    <button
      onClick={onClick}
      className={`
        inline-flex items-center px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 border
        active:scale-95
        ${selected 
          ? 'bg-neutral-900 text-white border-neutral-900 shadow-md' 
          : 'bg-white text-neutral-600 border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50'}
      `}
    >
      {icon && <span className={`${selected ? 'text-white' : 'text-neutral-500'} mr-2 -ml-1`}>{icon}</span>}
      {label}
    </button>
  );
};

export default Chip;