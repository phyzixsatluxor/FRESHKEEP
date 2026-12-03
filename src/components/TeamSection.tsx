import React from 'react';
import { User, Target, ExternalLink } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/experimentalData';

export const TeamSection: React.FC = () => {
  return (
    <section id="team" className="scroll-mt-20 space-y-8">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-[#36B37E]">
          Grade 11 STEM Capstone
        </span>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">Meet the Team</h2>
        <p className="mt-1 text-sm text-slate-400">
          Editable student placeholders — update <code className="font-mono text-slate-200">src/data/experimentalData.ts</code> with real team profiles.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {TEAM_MEMBERS.map((member) => (
          <div key={member.id} className="card-surface flex flex-col rounded-2xl p-6">
            <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border border-slate-700/70 bg-[#111C2E] text-slate-400">
              {member.imageUrl ? (
                <img
                  src={member.imageUrl}
                  alt={member.name}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <User className="h-9 w-9" />
              )}
            </div>
            <h3 className="mt-4 text-base font-semibold text-white">{member.name}</h3>
            <div className="text-xs font-medium text-[#36B37E]">{member.role}</div>
            <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-400">{member.bio}</p>
            {member.linkUrl && (
              <a
                href={member.linkUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#3B82F6] hover:underline"
              >
                <span>Profile</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        ))}
      </div>

      {/* Our Mission */}
      <div className="card-surface rounded-2xl p-6">
        <div className="flex items-center gap-2.5">
          <Target className="h-5 w-5 text-[#36B37E]" />
          <h3 className="text-lg font-semibold text-white">Our Mission</h3>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          Our team aims to explore affordable and practical ways to improve food storage through
          science, engineering, and technology.
        </p>
      </div>
    </section>
  );
};
