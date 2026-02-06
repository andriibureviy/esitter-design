import React from 'react';
import { Search, Heart, MessageSquare, User } from 'lucide-react';

const BottomNav: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 z-40 pb-safe">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto">
        <NavItem icon={<Search className="w-6 h-6" />} label="Пошук" active />
        <NavItem icon={<Heart className="w-6 h-6" />} label="Обрані" />
        <NavItem icon={<MessageSquare className="w-6 h-6" />} label="Чати" />
        <NavItem icon={<User className="w-6 h-6" />} label="Профіль" />
      </div>
    </div>
  );
};

const NavItem: React.FC<{ icon: React.ReactNode; label: string; active?: boolean }> = ({ icon, label, active }) => (
  <button className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${active ? 'text-primary-600' : 'text-neutral-400 hover:text-neutral-600'}`}>
    {icon}
    <span className="text-[10px] font-medium">{label}</span>
  </button>
);

export default BottomNav;