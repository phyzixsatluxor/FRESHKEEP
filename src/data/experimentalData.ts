// Documented experimental records from the project Analysis document.
// IMPORTANT: These values are static historical experiment results and
// MUST NOT be mixed with live Supabase sensor readings.

export interface FourDayComparisonRow {
  metric: string;
  unit: string;
  freshkeepMean: number;
  controlMean: number;
  freshkeepLabel: string;
  controlLabel: string;
}

export interface PackageOnlyDayRow {
  day: string;
  temperature: number;
  humidity: number;
  recordedPhLabel: string;
}

export const FOUR_DAY_COMPARISON: FourDayComparisonRow[] = [
  {
    metric: 'Temperature',
    unit: '°C',
    freshkeepMean: 19.68,
    controlMean: 26.95,
    freshkeepLabel: '19.68 °C',
    controlLabel: '26.95 °C'
  },
  {
    metric: 'Relative Humidity',
    unit: '%',
    freshkeepMean: 97.0,
    controlMean: 56.1,
    freshkeepLabel: '97.0%',
    controlLabel: '56.1%'
  },
  {
    metric: 'Recorded pH',
    unit: 'pH',
    freshkeepMean: 4.0,
    controlMean: 4.575,
    freshkeepLabel: 'Approx. 4.00',
    controlLabel: '4.575'
  }
];

export const DAYS_5_TO_7_PACKAGE_ONLY: PackageOnlyDayRow[] = [
  { day: 'Day 5', temperature: 19.7, humidity: 97.6, recordedPhLabel: 'Approximately 4.0' },
  { day: 'Day 6', temperature: 19.5, humidity: 97.4, recordedPhLabel: 'Approximately 4.5' },
  { day: 'Day 7', temperature: 19.6, humidity: 97.5, recordedPhLabel: 'Approximately 4.5' }
];

export interface TeamMemberPlaceholder {
  id: number;
  name: string;
  role: string;
  bio: string;
  imageUrl?: string;
  linkUrl?: string;
}

// Team member profiles and responsibilities.
export const TEAM_MEMBERS: TeamMemberPlaceholder[] = [
  {
    id: 1,
    name: 'Giovanni Emad',
    role: 'Electronics, Hardware & Software',
    bio: 'Responsible for electronic devices, hardware integration, and software development for the FRESHKEEP system.',
    imageUrl: '/team/giovanni.jpg'
  },
  {
    id: 2,
    name: 'Marawan Yasser',
    role: 'Research',
    bio: 'Responsible for scientific research and background investigation for the FRESHKEEP project.',
    imageUrl: '/team/marawan.jpg'
  },
  {
    id: 3,
    name: 'Abdelrahman Essam',
    role: 'Prototyping',
    bio: 'Responsible for designing and building the physical FRESHKEEP evaporative-cooling prototype.'
  }
];

export interface TechItem {
  name: string;
  category: string;
  purpose: string;
}

export const TECHNOLOGIES: TechItem[] = [
  {
    name: 'ESP32 Development Board',
    category: 'Microcontroller & Wi-Fi',
    purpose: 'Reads attached sensors, drives the local OLED display and status LEDs, and sends JSON readings over HTTPS to Supabase.'
  },
  {
    name: 'DHT22 Sensor',
    category: 'Climate Monitoring',
    purpose: 'Measures internal package temperature (°C) and relative humidity (%) at configurable intervals.'
  },
  {
    name: 'TCS34725 Color Sensor',
    category: 'Optical Surface Monitoring',
    purpose: 'Captures Red, Green, Blue, and Clear light counts reflected from the sample surface under controlled illumination.'
  },
  {
    name: 'SSD1306 OLED Display',
    category: 'Local Hardware Readout',
    purpose: 'Shows live temperature, humidity, raw RGBC values, and calibrated color metrics directly on the package even without Wi-Fi.'
  },
  {
    name: 'Supabase',
    category: 'Cloud Database & API',
    purpose: 'Stores timestamped sensor readings in PostgreSQL and serves the same dataset to both the mobile app and this website.'
  },
  {
    name: 'Mobile Companion Application',
    category: 'Client Interface',
    purpose: 'Retrieves live and historical readings from Supabase for portable monitoring during multi-day storage trials.'
  }
];
