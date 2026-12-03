import React from 'react';
import { Sprout } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-16 border-t border-slate-800/80 bg-[#0B1220] py-8 text-center text-xs text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 font-semibold text-slate-200">
          <Sprout className="h-4 w-4 text-[#36B37E]" />
          <span>FRESHKEEP — Fresh Key: Smart Tomato Package System</span>
        </div>
        <div>
          Grade 11 STEM Capstone Prototype · Connected to shared Supabase backend
        </div>
      </div>
    </footer>
  );
};
