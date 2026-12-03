import React from 'react';
import { Thermometer, Droplets, Sun, AlertCircle } from 'lucide-react';
import { SensorCard } from '../components/SensorCard';
import { SystemStatusPanel } from '../components/SystemStatusPanel';
import { DeviceConnectionInfo, SensorReadingRow } from '../types/sensor';

interface DashboardPageProps {
  latest: SensorReadingRow | null;
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  lastSyncedAt: string | null;
  realtimeActive: boolean;
  totalCount: number;
  connectionInfo: DeviceConnectionInfo;
  onRefresh: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  latest,
  loading,
  refreshing,
  error,
  lastSyncedAt,
  realtimeActive,
  totalCount,
  connectionInfo,
  onRefresh
}) => {
  const isHistorical = Boolean(latest && !connectionInfo.isLiveFresh);

  return (
    <section id="dashboard" className="scroll-mt-20 space-y-6">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-[#36B37E]">
          Shared Supabase Telemetry
        </span>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">
          Live Sensor Dashboard
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          Real-time and latest recorded measurements from <code className="font-mono text-slate-200">public.sensor_readings</code>.
        </p>
      </div>

      {error && (
        <div className="flex items-start gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
          <div>
            <div className="font-semibold">Supabase Connection Error</div>
            <div className="text-xs text-red-200/80">{error}</div>
          </div>
        </div>
      )}

      <SystemStatusPanel
        connectionInfo={connectionInfo}
        lastSyncedAt={lastSyncedAt}
        realtimeActive={realtimeActive}
        totalCount={totalCount}
        refreshing={refreshing}
        onRefresh={onRefresh}
      />

      {!loading && !latest && !error && (
        <div className="card-surface rounded-2xl p-8 text-center text-sm text-slate-400">
          No sensor readings have been stored in Supabase yet.
        </div>
      )}

      {/* Data Freshness Notice */}
      {latest && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-[#111C2E] px-4 py-2.5 text-xs text-slate-300">
          <span>
            Data Freshness:{' '}
            <strong className={isHistorical ? 'text-amber-400' : 'text-[#36B37E]'}>
              {isHistorical
                ? `Historical reading (${connectionInfo.lastSeenRelative})`
                : `Latest live reading (${connectionInfo.lastSeenRelative})`}
            </strong>
          </span>
          <span className="text-slate-400">
            Missing or null fields are explicitly marked Unavailable.
          </span>
        </div>
      )}

      {/* Sensor Cards Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <SensorCard
          title="Temperature"
          subtitle="DHT22 Internal Sensor"
          value={latest?.temperature}
          unit="°C"
          updatedAt={latest?.created_at}
          icon={Thermometer}
          accentColor="#3B82F6"
          loading={loading}
          isHistorical={isHistorical}
        />
        <SensorCard
          title="Relative Humidity"
          subtitle="DHT22 Internal Sensor"
          value={latest?.humidity}
          unit="%"
          updatedAt={latest?.created_at}
          icon={Droplets}
          accentColor="#36B37E"
          loading={loading}
          isHistorical={isHistorical}
        />
        <SensorCard
          title="Red (R) Channel"
          subtitle="TCS34725 Raw Count"
          value={latest?.raw_r}
          unit="counts"
          updatedAt={latest?.created_at}
          icon={Sun}
          accentColor="#EF4444"
          loading={loading}
          isHistorical={isHistorical}
        />
        <SensorCard
          title="Green (G) Channel"
          subtitle="TCS34725 Raw Count"
          value={latest?.raw_g}
          unit="counts"
          updatedAt={latest?.created_at}
          icon={Sun}
          accentColor="#22C55E"
          loading={loading}
          isHistorical={isHistorical}
        />
        <SensorCard
          title="Blue (B) Channel"
          subtitle="TCS34725 Raw Count"
          value={latest?.raw_b}
          unit="counts"
          updatedAt={latest?.created_at}
          icon={Sun}
          accentColor="#3B82F6"
          loading={loading}
          isHistorical={isHistorical}
        />
        <SensorCard
          title="Clear (C) Channel"
          subtitle="TCS34725 Unfiltered Light"
          value={latest?.raw_c}
          unit="counts"
          updatedAt={latest?.created_at}
          icon={Sun}
          accentColor="#E2E8F0"
          loading={loading}
          isHistorical={isHistorical}
        />
      </div>
    </section>
  );
};
