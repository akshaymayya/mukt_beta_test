import React from 'react';
import { Search, Bell, Calendar, Menu } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';

const TopNav = ({ onMenuClick }) => {
  const user = useAuthStore((state) => state.user);
  
  // Format current date e.g., "Oct 24, 2026"
  const currentDate = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <header className="w-full py-4 px-4 md:px-8 flex items-center justify-between z-10 gap-4">
      
      {/* Mobile Menu Toggle */}
      <button 
        className="md:hidden p-2 text-gray-300 hover:text-white transition-colors"
        onClick={onMenuClick}
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* Search Bar */}
      <div className="flex-1 max-w-md relative hidden sm:block">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-gray-400" />
        </div>
        <input
          type="text"
          placeholder="Search for quick balance..."
          className="w-full bg-card backdrop-blur-md border border-borderLight text-white rounded-full py-2.5 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-pink/50 transition-all placeholder-gray-500 font-medium text-sm"
        />
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-6">
        {/* Date Filter */}
        <div className="hidden md:flex items-center gap-2 bg-card/60 border border-borderLight backdrop-blur-md px-4 py-2 rounded-full text-sm text-gray-300">
          <Calendar className="w-4 h-4 text-brand-green" />
          <span className="font-medium">{currentDate}</span>
        </div>

        {/* Notifications */}
        <button className="relative p-2.5 bg-card/60 border border-borderLight backdrop-blur-md rounded-full text-gray-300 hover:text-white transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-brand-pink rounded-full border-2 border-[#141414]"></span>
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-2">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-white">{user?.name || 'User'}</p>
            <p className="text-xs text-gray-400">Pro Member</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-blue to-teal-400 flex items-center justify-center border-2 border-borderLight shadow-lg shadow-brand-blue/20">
            <span className="font-display font-bold text-white text-sm">
              {user?.name?.charAt(0) || 'U'}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopNav;
