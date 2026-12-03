import React from 'react';
import { Cpu } from 'lucide-react';
import { TECHNOLOGIES } from '../data/experimentalData';

export const TechnologySection: React.FC = () => {
  return (
    <section id="technology" className="scroll-mt-20 space-y-6">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-[#3B82F6]">
          Hardware & Software Stack
        </span>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">
          About the Technology
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          Core electronic and software components used in the FRESHKEEP prototype.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TECHNOLOGIES.map((tech) => (
          <div key={tech.name} className="card-surface rounded-2xl p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-lg bg-[#3B82F6]/15 px-2.5 py-1 text-[11px] font-semibold text-[#3B82F6]">
                {tech.category}
              </span>
              <Cpu className="h-4 w-4 text-slate-500" />
            </div>
            <h3 className="mt-3 text-base font-semibold text-white">{tech.name}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{tech.purpose}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
