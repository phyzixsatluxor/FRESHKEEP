import { useCallback, useEffect, useState } from 'react';
import { supabase, SUPABASE_TABLE } from '../lib/supabase';
import {
  evaluateDeviceConnection,
  fetchSensorReadings,
  getSupportedTimeRanges
} from '../services/readingsService';
import { DeviceConnectionInfo, SensorReadingRow, TimeRangeKey } from '../types/sensor';

export function useSensorReadings(initialRange: TimeRangeKey = 'all') {
  const [range, setRange] = useState<TimeRangeKey>(initialRange);
  const [latest, setLatest] = useState<SensorReadingRow | null>(null);
  const [earliest, setEarliest] = useState<SensorReadingRow | null>(null);
  const [series, setSeries] = useState<SensorReadingRow[]>([]);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [realtimeActive, setRealtimeActive] = useState<boolean>(false);

  const loadData = useCallback(
    async (isManual = false) => {
      if (isManual) setRefreshing(true);
      try {
        const res = await fetchSensorReadings(range);
        setLatest(res.latest);
        setEarliest(res.earliest);
        setSeries(res.series);
        setTotalCount(res.totalCount);
        setError(null);
        setLastSyncedAt(new Date().toISOString());
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load Supabase readings.');
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [range]
  );

  useEffect(() => {
    setLoading(true);
    loadData(false);
  }, [loadData]);

  // Subscribe to Supabase Realtime inserts + periodic 15s polling fallback
  useEffect(() => {
    const pollId = setInterval(() => {
      loadData(false);
    }, 15000);

    const client = supabase;
    if (!client) {
      return () => clearInterval(pollId);
    }

    const channel = client
      .channel('freshkeep-sensor-readings')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: SUPABASE_TABLE },
        (payload) => {
          const newRow = payload.new as SensorReadingRow;
          setLatest(newRow);
          setTotalCount((c) => c + 1);
          setSeries((prev) => [...prev, newRow]);
          setLastSyncedAt(new Date().toISOString());
        }
      )
      .subscribe((status) => {
        setRealtimeActive(status === 'SUBSCRIBED');
      });

    return () => {
      clearInterval(pollId);
      client.removeChannel(channel);
    };
  }, [loadData]);

  const connectionInfo: DeviceConnectionInfo = evaluateDeviceConnection(latest);
  const supportedRanges = getSupportedTimeRanges(earliest, latest);

  return {
    range,
    setRange,
    supportedRanges,
    latest,
    earliest,
    series,
    totalCount,
    loading,
    refreshing,
    error,
    lastSyncedAt,
    realtimeActive,
    connectionInfo,
    refresh: () => loadData(true)
  };
}
