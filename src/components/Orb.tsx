import React from 'react';

export const Orb: React.FC = () => {
  return (
    <div className="relative w-48 h-48 flex items-center justify-center">
      {/* Resplandor exterior */}
      <div className="absolute inset-0 bg-system-purple rounded-full blur-[60px] opacity-40 animate-pulse"></div>
      
      {/* Anillo */}
      <div className="absolute w-56 h-20 border-2 border-system-purple/50 rounded-[100%] transform rotate-[-20deg] shadow-[0_0_20px_rgba(124,92,255,0.5)]"></div>
      
      {/* Cuerpo del planeta */}
      <div className="relative w-32 h-32 bg-gradient-to-br from-[#1a1a2e] to-[#0a0a15] rounded-full shadow-[inset_0_0_30px_rgba(124,92,255,0.3)] border border-system-purple/30 flex items-center justify-center overflow-hidden">
         {/* Ojos */}
         <div className="flex gap-4 mt-4">
            <div className="w-3 h-3 bg-white rounded-full shadow-[0_0_10px_#fff]"></div>
            <div className="w-3 h-3 bg-white rounded-full shadow-[0_0_10px_#fff]"></div>
         </div>
         {/* Brillo superior */}
         <div className="absolute top-2 left-1/4 w-10 h-10 bg-white/20 rounded-full blur-md"></div>
      </div>

      {/* Estrella fugaz / Destello */}
      <div className="absolute -top-4 -right-2 text-white animate-ping duration-1000">✦</div>
    </div>
  );
};
