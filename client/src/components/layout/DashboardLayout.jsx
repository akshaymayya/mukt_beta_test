import React, { useState } from 'react';
import Sidebar from './Sidebar';
import TopNav from './TopNav';

const DashboardLayout = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <div className="bg-aurora"></div>
      
      <div className="flex h-screen w-full overflow-hidden text-white relative">
        {/* Glassmorphic Sidebar */}
        <Sidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col h-full bg-black/20 backdrop-blur-3xl md:rounded-l-[2rem] md:border-l border-white/5 relative z-10 overflow-hidden shadow-2xl w-full">
          <TopNav onMenuClick={() => setIsMobileMenuOpen(true)} />
          
          <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-8 custom-scrollbar">
            {children}
          </main>
        </div>
        
        {/* Mobile Overlay */}
        {isMobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden transition-opacity"
            onClick={() => setIsMobileMenuOpen(false)}
          ></div>
        )}
      </div>
    </>
  );
};

export default DashboardLayout;
