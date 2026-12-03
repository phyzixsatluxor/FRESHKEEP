import React from 'react';
import { ArrowRight, Cpu, Database, Smartphone, Monitor, Layers } from 'lucide-react';

const STEPS = [
  'Two nested clay pots are used to form an insulated storage chamber.',
  'Damp sand is placed in the space between the inner and outer clay pots.',
  'Water evaporates through the porous clay under suitable environmental conditions.',
  'Evaporation absorbs latent heat and can reduce the temperature inside the package.',
  'Sensors monitor temperature, relative humidity, and reflected surface-color readings.',
  'The ESP32 transmits timestamped readings over Wi-Fi to Supabase.',
  'The mobile application and this website retrieve and display the shared data.'
];

export const AboutProjectSection: React.FC = () => {
  return (
    <section id="about" className="scroll-mt-20 space-y-8">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-[#36B37E]">
          Scientific Mechanism
        </span>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">
          About the FRESHKEEP Project
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="card-surface rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white">The Problem</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Tomatoes continue to ripen after harvest, and unsuitable storage conditions can affect their
            quality and increase the risk of decay.
          </p>
        </div>

        <div className="card-surface rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white">Our Solution</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            FRESHKEEP combines a low-cost evaporative-cooling package with electronic monitoring to
            observe storage conditions and surface-color changes over time.
          </p>
        </div>
      </div>

      {/* How It Works */}
      <div className="card-surface rounded-2xl p-6">
        <div className="flex items-center gap-2.5">
          <Layers className="h-5 w-5 text-[#36B37E]" />
          <h3 className="text-lg font-semibold text-white">How It Works</h3>
        </div>
        <ol className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {STEPS.map((step, i) => (
            <li
              key={i}
              className="flex items-start gap-3 rounded-xl bg-[#111C2E] p-3.5 text-sm text-slate-300"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#36B37E]/20 font-mono text-xs font-bold text-[#36B37E]">
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* System Architecture Diagram */}
      <div className="card-surface rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-white">System Architecture</h3>
        <p className="mt-1 text-xs text-slate-400">
          Note: RGB readings measure reflected surface light only and do not directly determine freshness or food safety.
        </p>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 md:flex-row">
          {/* Sensors + ESP32 */}
          <div className="w-full rounded-xl border border-slate-700/70 bg-[#111C2E] p-4 md:w-1/3">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Cpu className="h-4 w-4 text-[#36B37E]" />
              <span>ESP32 Controller</span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2 text-xs">
              <span className="rounded-lg bg-[#17243A] px-2.5 py-1 font-mono text-[#36B37E]">
                DHT22 (GPIO 4)
              </span>
              <span className="rounded-lg bg-[#17243A] px-2.5 py-1 font-mono text-[#3B82F6]">
                TCS34725 (I2C 0x29)
              </span>
            </div>
          </div>

          <ArrowRight className="h-5 w-5 rotate-90 text-slate-500 md:rotate-0" />

          {/* Supabase */}
          <div className="w-full rounded-xl border border-slate-700/70 bg-[#111C2E] p-4 md:w-1/3">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Database className="h-4 w-4 text-[#3B82F6]" />
              <span>Supabase Cloud</span>
            </div>
            <p className="mt-1.5 text-xs text-slate-400">
              PostgreSQL table <code className="font-mono text-slate-200">sensor_readings</code> + Realtime API
            </p>
          </div>

          <ArrowRight className="h-5 w-5 rotate-90 text-slate-500 md:rotate-0" />

          {/* Clients */}
          <div className="w-full rounded-xl border border-slate-700/70 bg-[#111C2E] p-4 md:w-1/3">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Smartphone className="h-4 w-4 text-[#36B37E]" />
              <Monitor className="h-4 w-4 text-[#3B82F6]" />
              <span>Mobile App + Website</span>
            </div>
            <p className="mt-1.5 text-xs text-slate-400">
              Shared live dashboard, charts, and historical records
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
