export interface SensorReadingRow {
  id: number;
  created_at: string;
  device_id: string;
  temperature: number | null;
  humidity: number | null;
  raw_r: number;
  raw_g: number;
  raw_b: number;
  raw_c: number;
  cal_r: number;
  cal_g: number;
  cal_b: number;
  hex_color: string;
  hue: number;
  saturation: number;
  value: number;
  lab_l: number;
  lab_a: number;
  lab_b: number;
  delta_e: number | null;
  color_name: string;
  system_status: string;
}

export type TimeRangeKey = '24h' | '7d' | '30d' | 'all';

export interface ChartPoint {
  id: number;
  timestamp: string;
  label: string;
  temperature: number | null;
  humidity: number | null;
  raw_r: number;
  raw_g: number;
  raw_b: number;
  raw_c: number;
}

export interface DeviceConnectionInfo {
  status: 'Connected' | 'Disconnected' | 'Unknown';
  lastSeenIso: string | null;
  lastSeenRelative: string;
  deviceId: string | null;
  isLiveFresh: boolean;
}
