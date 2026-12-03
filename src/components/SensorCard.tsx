import React from 'react';
import { LucideIcon } from 'lucide-react';
import { formatTimestamp } from '../services/readingsService';

interface SensorCardProps {
  title: string;
  subtitle: string;
  value: number | null | undefined;
  unit: string;
  updatedAt: string | null | undefined;
  icon: LucideIcon;
  accentColor?: string;
  loading?: boolean;
  isHistorical?: boolean;
}

export const SensorCard: React.FC<SensorCardProps> = ({
  title,
  subtitle,
  value,
  unit,
  updatedAt,
  icon: Icon,
  accentColor = '#36B37E',
  loading = false,
  isHistorical = false
}) => {
  const isAvailable = typeof value === 'number' && !Number.isNaN(value);

  return (
    <div className="card-surface rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl"
            style={{ backgroundColor: `${accentColor}20`, color: accentColor }}
          >
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">{title}</h3>
            <p className="text-xs text-slate-400">{subtitle}</p>
          </div>
        </div>

        <span
          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
            loading
              ? 'bg-slate-700/60 text-slate-300'
              : isAvailable
              ? 'bg-[#36B37E]/15 text-[#36B37E]'
              : 'bg-amber-500/15 text-amber-400'
          }`}
        >
          {loading ? 'Loading' : isAvailable ? 'Available' : 'Missing'}
        </span>
      </div>

      <div className="mt-4">
        {loading ? (
          <div className="h-9 w-28 animate-pulse rounded-lg bg-slate-700/60" />
        ) : isAvailable ? (
          <div className="flex items-baseline gap-1.5">
            <span className="font-mono text-3xl font-bold tracking-tight text-white">
              {Number.isInteger(value) ? value : value.toFixed(1)}
            </span>
            <span className="text-sm font-medium text-slate-400">{unit}</span>
          </div>
        ) : (
          <div className="font-mono text-xl font-semibold text-amber-400">Unavailable</div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3 text-[11px] text-slate-400">
        <span>{updatedAt ? formatTimestamp(updatedAt) : 'No timestamp'}</span>
        {updatedAt && (
          <span className={isHistorical ? 'text-amber-400' : 'text-[#36B37E]'}>
            {isHistorical ? 'Historical' : 'Latest'}
          </span>
        )}
      </div>
    </div>
  );
};
