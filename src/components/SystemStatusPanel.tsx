import React from 'react';
import { Wifi, WifiOff, RefreshCw, Database, Clock, Cpu } from 'lucide-react';
import { DeviceConnectionInfo } from '../types/sensor';
import { formatTimestamp } from '../services/readingsService';

interface SystemStatusPanelProps {
  connectionInfo: DeviceConnectionInfo;
  lastSyncedAt: string | null;
  realtimeActive: boolean;
  totalCount: number;
  refreshing: boolean;
  onRefresh: () => void;
}

export const SystemStatusPanel: React.FC<SystemStatusPanelProps> = ({
  connectionInfo,
  lastSyncedAt,
  realtimeActive,
  totalCount,
  refreshing,
  onRefresh
}) => {
  const isConnected = connectionInfo.status === 'Connected';

  return (
    <div className="card-surface rounded-2xl p-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3.5">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-xl ${
              isConnected
                ? 'bg-[#36B37E]/15 text-[#36B37E]'
                : connectionInfo.status === 'Disconnected'
                ? 'bg-amber-500/15 text-amber-400'
                : 'bg-slate-700/50 text-slate-300'
            }`}
          >
            {isConnected ? <Wifi className="h-5 w-5" /> : <WifiOff className="h-5 w-5" />}
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h3 className="text-base font-semibold text-white">ESP32 Device Status</h3>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  isConnected
                    ? 'bg-[#36B37E]/15 text-[#36B37E]'
                    : connectionInfo.status === 'Disconnected'
                    ? 'bg-amber-500/15 text-amber-400'
                    : 'bg-slate-700/50 text-slate-300'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    isConnected ? 'animate-pulse bg-[#36B37E]' : 'bg-current'
                  }`}
                />
                {connectionInfo.status}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-400">
              Based on actual Supabase record timestamps (active if updated within 2 minutes).
            </p>
          </div>
        </div>

        <button
          onClick={onRefresh}
          disabled={refreshing}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#3B82F6] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-60"
        >
          <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
          <span>{refreshing ? 'Refreshing...' : 'Refresh Data'}</span>
        </button>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 border-t border-slate-800/80 pt-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl bg-[#111C2E] p-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Cpu className="h-3.5 w-3.5 text-[#3B82F6]" />
            <span>Device Identifier</span>
          </div>
          <div className="mt-1 font-mono text-sm font-semibold text-white">
            {connectionInfo.deviceId || 'Unavailable'}
          </div>
        </div>

        <div className="rounded-xl bg-[#111C2E] p-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="h-3.5 w-3.5 text-[#36B37E]" />
            <span>Last Successful Reading</span>
          </div>
          <div className="mt-1 text-sm font-semibold text-white">
            {connectionInfo.lastSeenIso ? formatTimestamp(connectionInfo.lastSeenIso) : 'No data'}
          </div>
          <div className="text-[11px] text-slate-400">{connectionInfo.lastSeenRelative}</div>
        </div>

        <div className="rounded-xl bg-[#111C2E] p-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Database className="h-3.5 w-3.5 text-[#3B82F6]" />
            <span>Data Synchronization</span>
          </div>
          <div className="mt-1 text-sm font-semibold text-white">
            {realtimeActive ? 'Supabase Realtime + Poll' : 'Supabase Polling (15s)'}
          </div>
          <div className="text-[11px] text-slate-400">
            Synced: {lastSyncedAt ? formatTimestamp(lastSyncedAt) : 'Pending'}
          </div>
        </div>

        <div className="rounded-xl bg-[#111C2E] p-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Database className="h-3.5 w-3.5 text-[#36B37E]" />
            <span>Stored Records</span>
          </div>
          <div className="mt-1 font-mono text-sm font-semibold text-white">
            {totalCount.toLocaleString()} rows
          </div>
          <div className="text-[11px] text-slate-400">Table: sensor_readings</div>
        </div>
      </div>
    </div>
  );
};
