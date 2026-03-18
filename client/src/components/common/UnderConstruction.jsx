import React from 'react';
import { Hammer } from 'lucide-react';

const UnderConstruction = ({ title }) => {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center p-8 text-center min-h-[60vh]">
      <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6 border border-white/10">
        <Hammer className="w-10 h-10 text-brand-pink" />
      </div>
      <h1 className="text-3xl font-display font-bold text-white mb-2">{title}</h1>
      <p className="text-gray-400 max-w-md">
        We are currently building this feature! Our engineers are working hard to bring you the best debt management experience possible. Check back soon.
      </p>
    </div>
  );
};

export default UnderConstruction;
