import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  AreaChart,
  Area
} from 'recharts';
import { Eye, EyeOff } from 'lucide-react';
import { SensorReadingRow, TimeRangeKey } from '../types/sensor';
import { toChartPoints } from '../services/readingsService';

interface ChartsSectionProps {
  series: SensorReadingRow[];
  range: TimeRangeKey;
  supportedRanges: TimeRangeKey[];
  onRangeChange: (r: TimeRangeKey) => void;
  loading: boolean;
}

const RANGE_LABELS: Record<TimeRangeKey, string> = {
  '24h': 'Last 24 Hours',
  '7d': 'Last 7 Days',
  '30d': 'Last 30 Days',
  all: 'All Available Data'
};

export const ChartsSection: React.FC<ChartsSectionProps> = ({
  series,
  range,
  supportedRanges,
  onRangeChange,
  loading
}) => {
  const [showR, setShowR] = useState(true);
  const [showG, setShowG] = useState(true);
  const [showB, setShowB] = useState(true);

  const chartData = useMemo(() => toChartPoints(series), [series]);
  const hasClearData = useMemo(() => chartData.some((p) => typeof p.raw_c === 'number'), [chartData]);

  return (
    <section id="charts" className="scroll-mt-20 space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#36B37E]">
            Live & Historical Telemetry
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">
            Interactive Sensor Charts
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Visualizing real readings retrieved directly from Supabase (`sensor_readings`).
          </p>
        </div>

        {/* Time Range Controls (only showing ranges supported by actual stored records) */}
        <div className="flex flex-wrap gap-2">
          {supportedRanges.map((r) => (
            <button
              key={r}
              onClick={() => onRangeChange(r)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                range === r
                  ? 'bg-[#36B37E] text-[#0B1220]'
                  : 'border border-slate-700/80 bg-[#17243A] text-slate-300 hover:bg-slate-800'
              }`}
            >
              {RANGE_LABELS[r]}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="card-surface h-80 animate-pulse rounded-2xl p-6" />
          ))}
        </div>
      ) : chartData.length === 0 ? (
        <div className="card-surface rounded-2xl p-8 text-center text-sm text-slate-400">
          No sensor readings found for the selected time range.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Chart 1: Temperature Over Time */}
          <div className="card-surface rounded-2xl p-5">
            <h3 className="text-base font-semibold text-white">Temperature Over Time</h3>
            <p className="mb-4 text-xs text-slate-400">Internal package temperature (°C)</p>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                  <XAxis dataKey="label" tick={{ fill: '#94A3B8', fontSize: 11 }} minTickGap={30} />
                  <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} unit="°C" domain={['auto', 'auto']} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#111C2E',
                      border: '1px solid rgba(148,163,184,0.2)',
                      borderRadius: 12,
                      fontSize: 12
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="temperature"
                    name="Temperature (°C)"
                    stroke="#3B82F6"
                    strokeWidth={2.2}
                    fill="url(#tempGrad)"
                    connectNulls={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Relative Humidity Over Time */}
          <div className="card-surface rounded-2xl p-5">
            <h3 className="text-base font-semibold text-white">Relative Humidity Over Time</h3>
            <p className="mb-4 text-xs text-slate-400">Internal package relative humidity (%)</p>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="humGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#36B37E" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#36B37E" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                  <XAxis dataKey="label" tick={{ fill: '#94A3B8', fontSize: 11 }} minTickGap={30} />
                  <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} unit="%" domain={['auto', 'auto']} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#111C2E',
                      border: '1px solid rgba(148,163,184,0.2)',
                      borderRadius: 12,
                      fontSize: 12
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="humidity"
                    name="Relative Humidity (%)"
                    stroke="#36B37E"
                    strokeWidth={2.2}
                    fill="url(#humGrad)"
                    connectNulls={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 3: RGB Color Readings */}
          <div className="card-surface rounded-2xl p-5">
            <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-base font-semibold text-white">RGB Color Readings</h3>
                <p className="text-xs text-slate-400">Raw TCS34725 Red, Green, and Blue channels</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => setShowR((v) => !v)}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    showR ? 'bg-red-500/20 text-red-400' : 'bg-slate-800 text-slate-500'
                  }`}
                >
                  {showR ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  Red
                </button>
                <button
                  onClick={() => setShowG((v) => !v)}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    showG ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-500'
                  }`}
                >
                  {showG ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  Green
                </button>
                <button
                  onClick={() => setShowB((v) => !v)}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    showB ? 'bg-blue-500/20 text-blue-400' : 'bg-slate-800 text-slate-500'
                  }`}
                >
                  {showB ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  Blue
                </button>
              </div>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                  <XAxis dataKey="label" tick={{ fill: '#94A3B8', fontSize: 11 }} minTickGap={30} />
                  <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#111C2E',
                      border: '1px solid rgba(148,163,184,0.2)',
                      borderRadius: 12,
                      fontSize: 12
                    }}
                  />
                  {showR && <Line type="monotone" dataKey="raw_r" name="Red (R)" stroke="#EF4444" strokeWidth={2} dot={false} />}
                  {showG && <Line type="monotone" dataKey="raw_g" name="Green (G)" stroke="#22C55E" strokeWidth={2} dot={false} />}
                  {showB && <Line type="monotone" dataKey="raw_b" name="Blue (B)" stroke="#3B82F6" strokeWidth={2} dot={false} />}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 4: Clear Channel */}
          {hasClearData && (
            <div className="card-surface rounded-2xl p-5">
              <h3 className="text-base font-semibold text-white">Clear Channel (C)</h3>
              <p className="mb-4 text-xs text-slate-400">Unfiltered ambient/reflected intensity from TCS34725</p>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                    <XAxis dataKey="label" tick={{ fill: '#94A3B8', fontSize: 11 }} minTickGap={30} />
                    <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#111C2E',
                        border: '1px solid rgba(148,163,184,0.2)',
                        borderRadius: 12,
                        fontSize: 12
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="raw_c"
                      name="Clear (C)"
                      stroke="#E2E8F0"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
