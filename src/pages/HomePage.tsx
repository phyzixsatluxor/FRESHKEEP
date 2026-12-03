import React from 'react';
import { ArrowRight, Users, Droplets, Thermometer, Palette, Cloud } from 'lucide-react';

interface HomePageProps {
  onNavigate: (id: string) => void;
}

const PILLARS = [
  {
    title: 'Evaporative Cooling',
    desc: 'Nested clay pots with damp sand absorb latent heat to help reduce internal storage temperature.',
    icon: Droplets,
    color: '#3B82F6'
  },
  {
    title: 'Temperature & Humidity Monitoring',
    desc: 'DHT22 sensor tracks internal package microclimate (°C and %RH) continuously.',
    icon: Thermometer,
    color: '#36B37E'
  },
  {
    title: 'Surface-Color Monitoring',
    desc: 'TCS34725 optical sensor records reflected Red, Green, Blue, and Clear light counts.',
    icon: Palette,
    color: '#F59E0B'
  },
  {
    title: 'Cloud-Based Data Storage',
    desc: 'ESP32 uploads readings to Supabase, feeding both the mobile app and this web dashboard.',
    icon: Cloud,
    color: '#3B82F6'
  }
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <section id="home" className="scroll-mt-20 space-y-10 pt-4">
      <div className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-gradient-to-br from-[#111C2E] via-[#132238] to-[#0B1220] p-6 sm:p-10 lg:p-12">
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#36B37E]/30 bg-[#36B37E]/10 px-3 py-1 text-xs font-semibold text-[#36B37E]">
            <span>Grade 11 STEM Capstone Project</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Fresh Key – Smart Tomato Package System
          </h1>

          <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
            FRESHKEEP is a smart tomato storage system that combines evaporative cooling with
            sensor-based monitoring to help maintain suitable storage conditions and track changes
            over time.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => onNavigate('dashboard')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#36B37E] px-5 py-3 text-sm font-bold text-[#0B1220] shadow-lg shadow-emerald-950/50 transition hover:bg-emerald-400"
            >
              <span>Open Live Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => onNavigate('team')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#17243A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              <Users className="h-4 w-4 text-[#3B82F6]" />
              <span>About the Team</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4 Core Pillars */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map((p) => {
          const Icon = p.icon;
          return (
            <div key={p.title} className="card-surface rounded-2xl p-5">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl"
                style={{ backgroundColor: `${p.color}20`, color: p.color }}
              >
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-3.5 text-base font-semibold text-white">{p.title}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{p.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
