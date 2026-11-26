import React from 'react';
import { BatteryCharging, Signal, Wifi } from 'lucide-react';

export const MobileFrameWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-950 via-green-900 to-green-950 py-6 px-3 flex flex-col items-center justify-center">
      {/* Realistic Smartphone Frame */}
      <div className="w-full max-w-[430px] bg-black rounded-[48px] p-3 shadow-2xl border-4 border-gray-800 ring-4 ring-black/40 relative">
        
        {/* Top Status Bar */}
        <div className="bg-green-900 text-white rounded-t-[38px] px-6 pt-3 pb-1.5 flex items-center justify-between text-[11px] font-semibold select-none border-b border-green-800">
          <span>09:41</span>
          <div className="w-24 h-4 bg-black/80 rounded-full mx-auto" />
          <div className="flex items-center gap-1.5">
            <Signal className="w-3.5 h-3.5" />
            <Wifi className="w-3.5 h-3.5" />
            <BatteryCharging className="w-3.5 h-3.5 text-emerald-400" />
          </div>
        </div>

        {/* Mobile Viewport */}
        <div className="bg-gray-50 h-[815px] overflow-y-auto rounded-b-[38px] flex flex-col relative scrollbar-thin">
          {children}
        </div>

        {/* Bottom Home Indicator Bar */}
        <div className="pt-2 pb-1 flex justify-center">
          <div className="w-32 h-1 bg-gray-600 rounded-full" />
        </div>
      </div>
    </div>
  );
};