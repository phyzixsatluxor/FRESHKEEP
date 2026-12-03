import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import { FlaskConical, AlertTriangle } from 'lucide-react';
import {
  DAYS_5_TO_7_PACKAGE_ONLY,
  FOUR_DAY_COMPARISON
} from '../data/experimentalData';

export const ExperimentalSection: React.FC = () => {
  return (
    <section id="experiments" className="scroll-mt-20 space-y-6">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-[#3B82F6]">
          Documented Analysis Records
        </span>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">
          Experimental Results
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          Static findings from our documented 7-day trial — kept strictly separate from live Supabase telemetry.
        </p>
      </div>

      {/* Mandatory Scientific Disclaimer Banner */}
      <div className="flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
        <div className="space-y-1">
          <p className="font-semibold text-amber-300">Important Methodological Notes</p>
          <ul className="list-disc space-y-0.5 pl-4 text-xs text-amber-200/90">
            <li>Control data are available only through <strong>Day 4</strong>; the team observed that control tomatoes spoiled on Day 4 (qualitative team observation, not a numerical sensor measurement).</li>
            <li>Days 5–7 contain <strong>package-only</strong> measurements without a parallel control group.</li>
            <li>The pH measurement method is <strong>undocumented</strong>, and pH is <strong>not</strong> measured by the listed electronic components (DHT22 / TCS34725).</li>
            <li>These documented records must not be mixed with live Supabase readings or used to claim an experimentally proven shelf-life extension.</li>
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Four-Day Comparison Table & Chart */}
        <div className="card-surface rounded-2xl p-5 space-y-5">
          <div className="flex items-center gap-2.5">
            <FlaskConical className="h-5 w-5 text-[#36B37E]" />
            <div>
              <h3 className="text-base font-semibold text-white">
                Four-Day Comparison: FRESHKEEP vs Control (Days 1–4)
              </h3>
              <p className="text-xs text-slate-400">Documented 4-day means</p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#111C2E] text-xs uppercase text-slate-400">
                <tr>
                  <th className="px-4 py-3">Metric</th>
                  <th className="px-4 py-3 text-[#36B37E]">FRESHKEEP Mean</th>
                  <th className="px-4 py-3 text-slate-300">Control Mean</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {FOUR_DAY_COMPARISON.map((row) => (
                  <tr key={row.metric}>
                    <td className="px-4 py-3 font-medium text-white">{row.metric}</td>
                    <td className="px-4 py-3 font-mono text-[#36B37E]">{row.freshkeepLabel}</td>
                    <td className="px-4 py-3 font-mono text-slate-300">{row.controlLabel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={FOUR_DAY_COMPARISON.slice(0, 2)}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                <XAxis dataKey="metric" tick={{ fill: '#94A3B8', fontSize: 12 }} />
                <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111C2E',
                    border: '1px solid rgba(148,163,184,0.2)',
                    borderRadius: 12,
                    fontSize: 12
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="freshkeepMean" name="FRESHKEEP Mean" fill="#36B37E" radius={[6, 6, 0, 0]} />
                <Bar dataKey="controlMean" name="Control Mean" fill="#64748B" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Package-Only Days 5-7 Table & Chart */}
        <div className="card-surface rounded-2xl p-5 space-y-5">
          <div className="flex items-center gap-2.5">
            <FlaskConical className="h-5 w-5 text-[#3B82F6]" />
            <div>
              <h3 className="text-base font-semibold text-white">
                Package-Only Data: Days 5–7
              </h3>
              <p className="text-xs text-slate-400">No parallel control group recorded</p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#111C2E] text-xs uppercase text-slate-400">
                <tr>
                  <th className="px-4 py-3">Day</th>
                  <th className="px-4 py-3">Temperature</th>
                  <th className="px-4 py-3">Relative Humidity</th>
                  <th className="px-4 py-3">Recorded pH</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {DAYS_5_TO_7_PACKAGE_ONLY.map((row) => (
                  <tr key={row.day}>
                    <td className="px-4 py-3 font-medium text-white">{row.day}</td>
                    <td className="px-4 py-3 font-mono text-[#3B82F6]">{row.temperature.toFixed(1)} °C</td>
                    <td className="px-4 py-3 font-mono text-[#36B37E]">{row.humidity.toFixed(1)}%</td>
                    <td className="px-4 py-3 text-slate-300">{row.recordedPhLabel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DAYS_5_TO_7_PACKAGE_ONLY}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                <XAxis dataKey="day" tick={{ fill: '#94A3B8', fontSize: 12 }} />
                <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111C2E',
                    border: '1px solid rgba(148,163,184,0.2)',
                    borderRadius: 12,
                    fontSize: 12
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="temperature" name="Temperature (°C)" fill="#3B82F6" radius={[6, 6, 0, 0]} />
                <Bar dataKey="humidity" name="Relative Humidity (%)" fill="#36B37E" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};
