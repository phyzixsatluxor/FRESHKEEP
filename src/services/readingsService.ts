import { supabase, SUPABASE_TABLE, isSupabaseConfigured } from '../lib/supabase';
import { ChartPoint, DeviceConnectionInfo, SensorReadingRow, TimeRangeKey } from '../types/sensor';

// Device is considered actively connected only if a reading arrived within 2 minutes.
const LIVE_THRESHOLD_MS = 2 * 60 * 1000;

export async function fetchSensorReadings(range: TimeRangeKey): Promise<{
  latest: SensorReadingRow | null;
  earliest: SensorReadingRow | null;
  series: SensorReadingRow[];
  totalCount: number;
}> {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase environment variables (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY) are missing.');
  }

  // Fetch latest 1 row, earliest 1 row (to determine supported ranges), and total count
  const [latestRes, earliestRes] = await Promise.all([
    supabase
      .from(SUPABASE_TABLE)
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false })
      .limit(1),
    supabase
      .from(SUPABASE_TABLE)
      .select('*')
      .order('created_at', { ascending: true })
      .limit(1)
  ]);

  if (latestRes.error) throw new Error(latestRes.error.message);
  if (earliestRes.error) throw new Error(earliestRes.error.message);

  const latest = (latestRes.data?.[0] as SensorReadingRow | undefined) ?? null;
  const earliest = (earliestRes.data?.[0] as SensorReadingRow | undefined) ?? null;
  const totalCount = latestRes.count ?? 0;

  let query = supabase
    .from(SUPABASE_TABLE)
    .select('*')
    .order('created_at', { ascending: true });

  if (range !== 'all') {
    const now = Date.now();
    const hours = range === '24h' ? 24 : range === '7d' ? 24 * 7 : 24 * 30;
    const sinceIso = new Date(now - hours * 3600 * 1000).toISOString();
    query = query.gte('created_at', sinceIso);
  }

  // Fetch up to 1000 rows for the selected window
  const { data: rows, error } = await query.limit(1000);
  if (error) throw new Error(error.message);

  return {
    latest,
    earliest,
    series: (rows as SensorReadingRow[]) ?? [],
    totalCount
  };
}

export function getSupportedTimeRanges(earliest: SensorReadingRow | null, latest: SensorReadingRow | null): TimeRangeKey[] {
  if (!earliest || !latest) return ['all'];
  const spanHours = (new Date(latest.created_at).getTime() - new Date(earliest.created_at).getTime()) / 3600000;
  const ranges: TimeRangeKey[] = ['24h'];
  if (spanHours >= 24) ranges.push('7d');
  if (spanHours >= 24 * 7) ranges.push('30d');
  ranges.push('all');
  return ranges;
}

export function formatTimestamp(iso: string | null | undefined): string {
  if (!iso) return 'Unavailable';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Unavailable';
  return d.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
}

export function formatRelativeTime(iso: string | null | undefined): string {
  if (!iso) return 'No data received';
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (diffSec < 60) return `${diffSec}s ago`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ${diffMin % 60}m ago`;
  const diffDays = Math.floor(diffHr / 24);
  return `${diffDays}d ${diffHr % 24}h ago`;
}

export function evaluateDeviceConnection(latest: SensorReadingRow | null): DeviceConnectionInfo {
  if (!latest) {
    return {
      status: 'Unknown',
      lastSeenIso: null,
      lastSeenRelative: 'No readings in database',
      deviceId: null,
      isLiveFresh: false
    };
  }

  const ageMs = Date.now() - new Date(latest.created_at).getTime();
  const isFresh = ageMs <= LIVE_THRESHOLD_MS;

  return {
    status: isFresh ? 'Connected' : 'Disconnected',
    lastSeenIso: latest.created_at,
    lastSeenRelative: formatRelativeTime(latest.created_at),
    deviceId: latest.device_id,
    isLiveFresh: isFresh
  };
}

export function toChartPoints(rows: SensorReadingRow[]): ChartPoint[] {
  // Downsample only if > 240 rows to keep SVG responsive without inventing points
  let source = rows;
  if (rows.length > 240) {
    const step = Math.ceil(rows.length / 240);
    source = rows.filter((_, idx) => idx % step === 0 || idx === rows.length - 1);
  }

  return source.map((r) => ({
    id: r.id,
    timestamp: r.created_at,
    label: new Date(r.created_at).toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }),
    temperature: r.temperature,
    humidity: r.humidity,
    raw_r: r.raw_r,
    raw_g: r.raw_g,
    raw_b: r.raw_b,
    raw_c: r.raw_c
  }));
}
