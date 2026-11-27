import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CloudRain,
  Sun,
  Cloud,
  TrainFront,
  CarFront,
  MapPin,
  LocateFixed,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  ExternalLink,
  HelpCircle,
  X,
} from 'lucide-react';
import { AssistanceCategory, ScreenId } from '../data/simplygoData';

interface JourneyStatusStripProps {
  onNavigate: (
    screen: ScreenId,
    options?: {
      assistanceCategory?: AssistanceCategory;
    }
  ) => void;
}

interface TrafficIncident {
  Type: string;
  Latitude: number;
  Longitude: number;
  Message: string;
}

interface TrainAlertSegment {
  Line?: string;
  Direction?: string;
  Stations?: string;
}

interface TrainAlertMessage {
  Content?: string;
  CreatedDate?: string;
}

interface WeatherAreaForecast {
  area: string;
  forecast: string;
}

interface RainfallStation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  valueMm: number;
}

interface SimplyGoOfficePoint {
  id: string;
  name: string;
  typeLabel: 'Ticket Office' | 'Service Centre';
  supportsPurchase: boolean;
  station: string;
  hours: string;
  lat: number;
  lng: number;
  category: AssistanceCategory;
}

interface ReferenceTown {
  id: string;
  label: string;
  weatherArea: string;
  lat: number;
  lng: number;
}

const STORAGE_TOWN_KEY = 'simplygo_preferred_town';

interface RailLineMeta {
  code: string;
  name: string;
  color: string;
  aliases: string[];
}

const MRT_LRT_LINES: RailLineMeta[] = [
  { code: 'NSL', name: 'North-South Line', color: '#d42e12', aliases: ['NSL', 'NORTH-SOUTH', 'NORTH SOUTH'] },
  { code: 'EWL', name: 'East-West Line', color: '#009645', aliases: ['EWL', 'CGL', 'EAST-WEST', 'EAST WEST', 'CHANGI'] },
  { code: 'NEL', name: 'North East Line', color: '#9900aa', aliases: ['NEL', 'NORTH EAST', 'NORTH-EAST'] },
  { code: 'CCL', name: 'Circle Line', color: '#fa9e0d', aliases: ['CCL', 'CEL', 'CIRCLE'] },
  { code: 'DTL', name: 'Downtown Line', color: '#005ec4', aliases: ['DTL', 'DOWNTOWN'] },
  { code: 'TEL', name: 'Thomson-East Coast Line', color: '#9d5b25', aliases: ['TEL', 'THOMSON'] },
  { code: 'BPL', name: 'Bukit Panjang LRT', color: '#748477', aliases: ['BPL', 'BUKIT PANJANG'] },
  { code: 'SKL', name: 'Sengkang LRT', color: '#748477', aliases: ['SKL', 'STC', 'SENGKANG'] },
  { code: 'PGL', name: 'Punggol LRT', color: '#748477', aliases: ['PGL', 'PTC', 'PUNGGOL'] },
];

function getAffectedLineCodes(
  hasTrainAlert: boolean,
  segments: TrainAlertSegment[],
  messages: TrainAlertMessage[]
): Set<string> {
  const affected = new Set<string>();
  if (!hasTrainAlert) return affected;

  const segmentTokens = segments
    .map((seg) => `${seg.Line ?? ''} ${seg.Stations ?? ''}`.toUpperCase())
    .join(' ');
  const messageText = messages
    .map((m) => (m.Content ?? '').toUpperCase())
    .join(' ');
  const combined = `${segmentTokens} ${messageText}`;

  for (const line of MRT_LRT_LINES) {
    const matched = line.aliases.some((alias) => {
      if (alias.length <= 3) {
        const wordRegex = new RegExp(`\\b${alias}\\b`);
        return wordRegex.test(combined);
      }
      return combined.includes(alias);
    });
    if (matched) {
      affected.add(line.code);
    }
  }
  return affected;
}

const OFFICE_COORDS: SimplyGoOfficePoint[] = [
  {
    id: 'ang-mo-kio',
    name: 'Ang Mo Kio Ticket Office',
    typeLabel: 'Ticket Office',
    supportsPurchase: true,
    station: 'Ang Mo Kio MRT (NS16)',
    hours: 'Daily · 10:00 AM – 9:00 PM',
    lat: 1.37,
    lng: 103.8495,
    category: 'ticket-office',
  },
  {
    id: 'dhoby-ghaut',
    name: 'Dhoby Ghaut Ticket Office',
    typeLabel: 'Ticket Office',
    supportsPurchase: true,
    station: 'Dhoby Ghaut MRT (NS24 / NE6 / CC1)',
    hours: 'Daily · 10:00 AM – 9:00 PM',
    lat: 1.2993,
    lng: 103.8458,
    category: 'ticket-office',
  },
  {
    id: 'jurong-east',
    name: 'Jurong East Service Centre',
    typeLabel: 'Service Centre',
    supportsPurchase: false,
    station: 'Jurong East MRT (NS1 / EW24)',
    hours: 'Daily · 10:00 AM – 6:00 PM',
    lat: 1.3332,
    lng: 103.7423,
    category: 'service-centre',
  },
  {
    id: 'raffles-place',
    name: 'Raffles Place Ticket Office',
    typeLabel: 'Ticket Office',
    supportsPurchase: true,
    station: 'Raffles Place MRT (NS26 / EW14)',
    hours: 'Daily · 10:00 AM – 9:00 PM',
    lat: 1.2839,
    lng: 103.8515,
    category: 'ticket-office',
  },
  {
    id: 'serangoon',
    name: 'Serangoon Ticket Office',
    typeLabel: 'Ticket Office',
    supportsPurchase: true,
    station: 'Serangoon MRT (NE12 / CC13)',
    hours: 'Daily · 10:00 AM – 9:00 PM',
    lat: 1.3497,
    lng: 103.8736,
    category: 'ticket-office',
  },
  {
    id: 'somerset',
    name: 'Somerset Service Centre',
    typeLabel: 'Service Centre',
    supportsPurchase: false,
    station: 'Somerset MRT (NS23)',
    hours: 'Daily · 10:00 AM – 6:00 PM',
    lat: 1.3005,
    lng: 103.839,
    category: 'service-centre',
  },
  {
    id: 'tampines',
    name: 'Tampines Service Centre',
    typeLabel: 'Service Centre',
    supportsPurchase: false,
    station: 'Tampines MRT (EW2 / DT32)',
    hours: 'Daily · 10:00 AM – 6:00 PM',
    lat: 1.3533,
    lng: 103.9452,
    category: 'service-centre',
  },
  {
    id: 'woodlands',
    name: 'Woodlands Ticket Office',
    typeLabel: 'Ticket Office',
    supportsPurchase: true,
    station: 'Woodlands MRT (NS9 / TE2)',
    hours: 'Daily · 10:00 AM – 9:00 PM',
    lat: 1.4369,
    lng: 103.7865,
    category: 'ticket-office',
  },
];

const REFERENCE_TOWNS: ReferenceTown[] = [
  { id: 'ang-mo-kio', label: 'Ang Mo Kio', weatherArea: 'Ang Mo Kio', lat: 1.37, lng: 103.8495 },
  { id: 'bedok', label: 'Bedok', weatherArea: 'Bedok', lat: 1.324, lng: 103.93 },
  { id: 'bishan', label: 'Bishan', weatherArea: 'Bishan', lat: 1.3513, lng: 103.8491 },
  { id: 'city', label: 'City / Raffles Place', weatherArea: 'City', lat: 1.2839, lng: 103.8515 },
  { id: 'jurong-east', label: 'Jurong East', weatherArea: 'Jurong East', lat: 1.3332, lng: 103.7423 },
  { id: 'orchard', label: 'Orchard / Somerset', weatherArea: 'Orchard', lat: 1.3048, lng: 103.8318 },
  { id: 'punggol', label: 'Punggol', weatherArea: 'Punggol', lat: 1.4052, lng: 103.9023 },
  { id: 'serangoon', label: 'Serangoon', weatherArea: 'Serangoon', lat: 1.3497, lng: 103.8736 },
  { id: 'tampines', label: 'Tampines', weatherArea: 'Tampines', lat: 1.3533, lng: 103.9452 },
  { id: 'woodlands', label: 'Woodlands', weatherArea: 'Woodlands', lat: 1.4369, lng: 103.7865 },
];

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function isRainyForecast(forecast: string): boolean {
  const lower = forecast.toLowerCase();
  return (
    lower.includes('rain') ||
    lower.includes('shower') ||
    lower.includes('thunder') ||
    lower.includes('storm')
  );
}

function getInitialTownId(): string {
  try {
    const saved = window.localStorage.getItem(STORAGE_TOWN_KEY);
    if (saved && REFERENCE_TOWNS.some((t) => t.id === saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access issues in restricted contexts
  }
  return 'city';
}

export function JourneyStatusStrip({ onNavigate }: JourneyStatusStripProps) {
  // Live MRT & Road Traffic state
  const [ltaLoading, setLtaLoading] = useState(true);
  const [ltaConfigured, setLtaConfigured] = useState<boolean | null>(null);
  const [ltaError, setLtaError] = useState<string | null>(null);
  const [ltaUpdatedAt, setLtaUpdatedAt] = useState<string>('');
  const [trainStatus, setTrainStatus] = useState<number>(1);
  const [trainSegments, setTrainSegments] = useState<TrainAlertSegment[]>([]);
  const [trainMessages, setTrainMessages] = useState<TrainAlertMessage[]>([]);
  const [incidents, setIncidents] = useState<TrafficIncident[]>([]);
  const [showIncidentsList, setShowIncidentsList] = useState(false);

  // 2-Hour Weather Forecast + Live Rainfall state
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [weatherForecasts, setWeatherForecasts] = useState<WeatherAreaForecast[]>([]);
  const [weatherWindow, setWeatherWindow] = useState<string>('');
  const [weatherError, setWeatherError] = useState<string | null>(null);
  const [rainfallStations, setRainfallStations] = useState<RainfallStation[]>([]);
  const [showWeatherHelp, setShowWeatherHelp] = useState(false);

  // Nearest SimplyGo Office + Area state (persisted for daily commuters)
  const [selectedTownId, setSelectedTownId] = useState<string>(getInitialTownId);
  const [gpsCoords, setGpsCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState<string | null>(null);
  const [showOfficeHelp, setShowOfficeHelp] = useState(false);

  const persistTown = (townId: string) => {
    setSelectedTownId(townId);
    try {
      window.localStorage.setItem(STORAGE_TOWN_KEY, townId);
    } catch {
      // Ignore storage errors
    }
  };

  const loadLtaData = useCallback(async () => {
    setLtaLoading(true);
    setLtaError(null);
    try {
      const healthRes = await fetch('/api/health');
      if (!healthRes.ok) {
        throw new Error('Server API unavailable');
      }
      const healthJson = (await healthRes.json()) as {
        ok?: boolean;
        ltaKeyConfigured?: boolean;
      };

      const nowLabel = new Date().toLocaleTimeString('en-SG', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      });

      if (!healthJson.ltaKeyConfigured) {
        setLtaConfigured(false);
        setLtaUpdatedAt(nowLabel);
        setIncidents([]);
        setTrainStatus(1);
        setTrainSegments([]);
        setTrainMessages([]);
        return;
      }

      setLtaConfigured(true);

      const [trainRes, trafficRes] = await Promise.all([
        fetch('/api/trainservicealerts'),
        fetch('/api/trafficincidents'),
      ]);

      const trainJson = (await trainRes.json()) as {
        configured?: boolean;
        status?: number | null;
        affectedSegments?: TrainAlertSegment[];
        messages?: TrainAlertMessage[];
        error?: string;
      };

      const trafficJson = (await trafficRes.json()) as {
        configured?: boolean;
        incidents?: TrafficIncident[];
        error?: string;
      };

      if (!trainRes.ok || !trafficRes.ok) {
        setLtaError(
          trainJson.error ||
            trafficJson.error ||
            'Live transport feed did not respond.'
        );
        return;
      }

      setTrainStatus(typeof trainJson.status === 'number' ? trainJson.status : 1);
      setTrainSegments(trainJson.affectedSegments ?? []);
      setTrainMessages(trainJson.messages ?? []);
      setIncidents(trafficJson.incidents ?? []);
      setLtaUpdatedAt(nowLabel);
    } catch {
      setLtaError('Unable to reach the live traffic & rail feed right now.');
    } finally {
      setLtaLoading(false);
    }
  }, []);

  const loadWeather = useCallback(async () => {
    setWeatherLoading(true);
    setWeatherError(null);
    try {
      const [forecastRes, rainfallRes] = await Promise.all([
        fetch('https://api-open.data.gov.sg/v2/real-time/api/two-hr-forecast'),
        fetch('/api/rainfall').catch(() => null),
      ]);

      if (!forecastRes.ok) {
        throw new Error('Weather API unavailable');
      }
      const json = (await forecastRes.json()) as {
        code?: number;
        data?: {
          items?: Array<{
            valid_period?: { start?: string; end?: string };
            forecasts?: WeatherAreaForecast[];
          }>;
        };
      };

      const latest = json.data?.items?.[0];
      if (!latest?.forecasts) {
        throw new Error('No forecast data');
      }

      setWeatherForecasts(latest.forecasts);
      if (latest.valid_period?.start && latest.valid_period?.end) {
        const fmt = (iso: string) =>
          new Date(iso).toLocaleTimeString('en-SG', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
          });
        setWeatherWindow(
          `${fmt(latest.valid_period.start)} – ${fmt(latest.valid_period.end)}`
        );
      }

      if (rainfallRes && rainfallRes.ok) {
        const rainJson = (await rainfallRes.json()) as {
          ok?: boolean;
          stations?: RainfallStation[];
        };
        if (rainJson.ok && Array.isArray(rainJson.stations)) {
          setRainfallStations(rainJson.stations);
        }
      }
    } catch {
      setWeatherError('Could not load the 2-hour weather forecast.');
    } finally {
      setWeatherLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadLtaData();
    void loadWeather();
  }, [loadLtaData, loadWeather]);

  const activeTown =
    REFERENCE_TOWNS.find((t) => t.id === selectedTownId) ?? REFERENCE_TOWNS[0];
  const userOrigin = gpsCoords ?? { lat: activeTown.lat, lng: activeTown.lng };

  const nearestOffice = useMemo(() => {
    let best = OFFICE_COORDS[0];
    let bestKm = Infinity;
    for (const office of OFFICE_COORDS) {
      const dist = haversineKm(
        userOrigin.lat,
        userOrigin.lng,
        office.lat,
        office.lng
      );
      if (dist < bestKm) {
        bestKm = dist;
        best = office;
      }
    }
    return { office: best, distanceKm: bestKm };
  }, [userOrigin.lat, userOrigin.lng]);

  const activeForecast = useMemo(() => {
    if (weatherForecasts.length === 0) return null;
    const match =
      weatherForecasts.find(
        (f) => f.area.toLowerCase() === activeTown.weatherArea.toLowerCase()
      ) ??
      weatherForecasts.find((f) => f.area.toLowerCase() === 'city') ??
      weatherForecasts[0];
    return match;
  }, [weatherForecasts, activeTown.weatherArea]);

  const nearestRainfall = useMemo(() => {
    if (rainfallStations.length === 0) return null;
    let best = rainfallStations[0];
    let bestDist = Infinity;
    for (const st of rainfallStations) {
      const d = haversineKm(
        userOrigin.lat,
        userOrigin.lng,
        st.latitude,
        st.longitude
      );
      if (d < bestDist) {
        bestDist = d;
        best = st;
      }
    }
    return best;
  }, [rainfallStations, userOrigin.lat, userOrigin.lng]);

  const handleUseGps = () => {
    if (!navigator.geolocation) {
      setGpsError('Location services are unavailable in this browser. Pick an area instead.');
      return;
    }
    setGpsLoading(true);
    setGpsError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        };
        setGpsCoords(coords);
        let closestTown = REFERENCE_TOWNS[0];
        let minDist = Infinity;
        for (const t of REFERENCE_TOWNS) {
          const d = haversineKm(coords.lat, coords.lng, t.lat, t.lng);
          if (d < minDist) {
            minDist = d;
            closestTown = t;
          }
        }
        persistTown(closestTown.id);
        setGpsLoading(false);
      },
      () => {
        setGpsError('Location access was blocked. Allow location in browser settings or select an area in the Weather dropdown.');
        setGpsLoading(false);
      },
      { enableHighAccuracy: false, timeout: 6000 }
    );
  };

  const rainy = activeForecast ? isRainyForecast(activeForecast.forecast) : false;
  const hasTrainAlert = Boolean(ltaConfigured && trainStatus !== 1);
  const affectedLineCodes = useMemo(
    () => getAffectedLineCodes(hasTrainAlert, trainSegments, trainMessages),
    [hasTrainAlert, trainSegments, trainMessages]
  );

  return (
    <section
      aria-label="Live Journey Status & Assistance"
      className="bg-slate-50/70 border-y border-slate-200/60 py-4"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          {/* 1. Live Traffic & MRT Status (#1 Visibility of System Status, #9 Error Recovery) */}
          <div className="bg-white/75 border border-slate-200/65 rounded-xl p-3.5 sm:p-4 flex flex-col justify-between gap-2.5">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-md bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                  <TrainFront className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wide text-slate-700">
                    Live Traffic & MRT Status
                  </h2>
                  <p className="text-[11px] text-slate-500 tabular-nums">
                    {ltaLoading
                      ? 'Checking updates...'
                      : ltaUpdatedAt
                      ? `Updated ${ltaUpdatedAt}`
                      : 'MRT, LRT & Expressways'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => void loadLtaData()}
                disabled={ltaLoading}
                className="p-1.5 rounded-lg text-slate-500 hover:text-[#316aa1] hover:bg-slate-100 transition-colors cursor-pointer disabled:opacity-50"
                aria-label="Refresh traffic and train status"
                title="Refresh traffic and train status"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${ltaLoading ? 'animate-spin' : ''}`}
                />
              </button>
            </div>

            {ltaLoading ? (
              <p className="text-xs text-slate-500 py-1">
                Checking MRT/LRT lines and road conditions...
              </p>
            ) : ltaConfigured === false ? (
              <div className="space-y-2.5">
                <div className="grid grid-cols-3 gap-1.5" aria-label="Individual MRT and LRT lines awaiting LTA feed">
                  {MRT_LRT_LINES.map((line) => (
                    <div
                      key={line.code}
                      title={`${line.name} — Awaiting LTA DataMall key`}
                      className="flex items-center justify-between gap-1 px-2 py-1 rounded-lg bg-slate-50 border border-slate-200 text-[11px]"
                    >
                      <span className="inline-flex items-center gap-1.5 font-bold text-slate-700">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: line.color }}
                        />
                        <span>{line.code}</span>
                      </span>
                      <span className="text-[10px] font-medium text-slate-400">
                        Pending
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Live feed not connected yet — add <code className="px-1 py-0.5 bg-slate-100 rounded text-[#142333] font-semibold">LTA_ACCOUNT_KEY</code> in server environment secrets and restart/redeploy.
                </p>
              </div>
            ) : ltaError ? (
              <div className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-lg p-2.5 space-y-2">
                <p>{ltaError}</p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void loadLtaData()}
                    className="px-2.5 py-1 bg-white border border-amber-300 rounded-md font-semibold cursor-pointer hover:bg-amber-100"
                  >
                    Retry
                  </button>
                  <a
                    href="https://onemotoring.lta.gov.sg/content/onemotoring/home/driving/traffic_information/traffic_updates_and_road_closures.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline inline-flex items-center gap-1"
                  >
                    <span>LTA OneMotoring</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                {hasTrainAlert && affectedLineCodes.size === 0 && (
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border bg-amber-50 border-amber-300 text-amber-900">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    <span>Train Service Alert Active</span>
                  </div>
                )}

                <div className="grid grid-cols-3 gap-1.5" aria-label="Individual MRT and LRT line status">
                  {MRT_LRT_LINES.map((line) => {
                    const isLineAlert = affectedLineCodes.has(line.code);
                    return (
                      <div
                        key={line.code}
                        title={`${line.name}: ${isLineAlert ? 'Service Alert' : 'Normal Service'}`}
                        className={`flex items-center justify-between gap-1 px-2 py-1 rounded-lg border text-[11px] ${
                          isLineAlert
                            ? 'bg-amber-50 border-amber-300 text-amber-950'
                            : 'bg-emerald-50/70 border-emerald-200/90 text-emerald-900'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5 font-bold">
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: line.color }}
                          />
                          <span>{line.code}</span>
                        </span>
                        <span
                          className={`text-[10px] font-semibold ${
                            isLineAlert ? 'text-amber-800' : 'text-emerald-700'
                          }`}
                        >
                          {isLineAlert ? 'Alert' : 'Normal'}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {hasTrainAlert && trainMessages[0]?.Content && (
                  <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-lg p-2 line-clamp-2">
                    {trainMessages[0].Content}
                  </p>
                )}

                <div className="flex items-center justify-between pt-0.5">
                  <button
                    type="button"
                    onClick={() => setShowIncidentsList((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#ebf2f9]/70 hover:bg-[#ebf2f9] text-xs font-semibold text-[#316aa1] transition-colors cursor-pointer tabular-nums"
                  >
                    <CarFront className="w-3.5 h-3.5" />
                    <span>{incidents.length} Road Incidents</span>
                    {showIncidentsList ? (
                      <ChevronUp className="w-3 h-3" />
                    ) : (
                      <ChevronDown className="w-3 h-3" />
                    )}
                  </button>
                </div>

                {showIncidentsList && (
                  <div className="max-h-32 overflow-y-auto border-t border-slate-100 pt-2 space-y-1.5">
                    {incidents.length === 0 ? (
                      <p className="text-xs text-slate-500">
                        No active road incidents reported.
                      </p>
                    ) : (
                      incidents.slice(0, 4).map((inc, idx) => (
                        <div key={`${inc.Type}-${idx}`} className="text-xs text-slate-600">
                          <span className="font-semibold text-[#142333]">
                            {inc.Type}:
                          </span>{' '}
                          {inc.Message}
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 2. 2-Hour Journey Weather (#7 Persisted Area, #9 Error Recovery, #10 Contextual Help) */}
          <div className="bg-white/75 border border-slate-200/65 rounded-xl p-3.5 sm:p-4 flex flex-col justify-between gap-2.5">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-md bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                  {rainy ? (
                    <CloudRain className="w-3.5 h-3.5" />
                  ) : activeForecast?.forecast.toLowerCase().includes('fair') ? (
                    <Sun className="w-3.5 h-3.5" />
                  ) : (
                    <Cloud className="w-3.5 h-3.5" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <h2 className="text-xs font-bold uppercase tracking-wide text-slate-700">
                      2-Hr Journey Weather
                    </h2>
                    <button
                      type="button"
                      onClick={() => setShowWeatherHelp((prev) => !prev)}
                      className="text-slate-400 hover:text-[#316aa1] cursor-pointer"
                      aria-label="About 2-hour weather forecast"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-500 tabular-nums">
                    {weatherWindow ? `Valid ${weatherWindow}` : 'Next 2 Hours'}
                  </p>
                </div>
              </div>

              <select
                value={selectedTownId}
                onChange={(e) => {
                  setGpsCoords(null);
                  setGpsError(null);
                  persistTown(e.target.value);
                }}
                className="px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-[#142333] focus:outline-none focus:border-[#316aa1] cursor-pointer"
                aria-label="Select Singapore area for weather and nearest office"
              >
                {REFERENCE_TOWNS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            {showWeatherHelp && (
              <p className="text-[11px] text-slate-600 bg-[#ebf2f9]/65 border border-slate-200 rounded-lg p-2">
                Live 2-hour NEA forecast for your selected Singapore area so you can plan sheltered MRT walks or allow extra bus wait time during showers.
              </p>
            )}

            {weatherLoading ? (
              <p className="text-xs text-slate-500 py-1">
                Loading 2-hour forecast...
              </p>
            ) : weatherError || !activeForecast ? (
              <div className="flex items-center justify-between gap-2 text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-lg p-2">
                <span>{weatherError || 'Forecast unavailable.'}</span>
                <button
                  type="button"
                  onClick={() => void loadWeather()}
                  className="px-2 py-1 bg-white border border-amber-300 rounded font-semibold shrink-0 cursor-pointer"
                >
                  Retry
                </button>
              </div>
            ) : (
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${
                      rainy || (nearestRainfall?.valueMm ?? 0) > 0
                        ? 'bg-amber-50 border-amber-200 text-amber-900'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        rainy || (nearestRainfall?.valueMm ?? 0) > 0
                          ? 'bg-amber-500'
                          : 'bg-emerald-500'
                      }`}
                    />
                    <span>{activeForecast.forecast}</span>
                  </span>
                  {nearestRainfall && (
                    <span className="text-xs font-semibold text-[#316aa1] tabular-nums">
                      {nearestRainfall.valueMm.toFixed(1)} mm · {nearestRainfall.name}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600">
                  {rainy || (nearestRainfall?.valueMm ?? 0) > 0
                    ? 'Allow extra commuting time and use sheltered MRT walkways.'
                    : `Dry in ${activeForecast.area} — normal bus & MRT transfers.`}
                </p>
              </div>
            )}
          </div>

          {/* 3. Nearest SimplyGo Office (#3 Clear GPS Reset, #7 GPS + Remembered Town, #10 Office Type Help) */}
          <div className="bg-white/75 border border-slate-200/65 rounded-xl p-3.5 sm:p-4 flex flex-col justify-between gap-2.5">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-md bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <h2 className="text-xs font-bold uppercase tracking-wide text-slate-700">
                      Nearest SimplyGo Office
                    </h2>
                    <button
                      type="button"
                      onClick={() => setShowOfficeHelp((prev) => !prev)}
                      className="text-slate-400 hover:text-[#316aa1] cursor-pointer"
                      aria-label="Difference between Ticket Office and Service Centre"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    {gpsCoords ? 'Using current GPS' : `Near ${activeTown.label}`}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {gpsCoords && (
                  <button
                    type="button"
                    onClick={() => setGpsCoords(null)}
                    className="p-1 rounded-lg border border-slate-200 text-slate-500 hover:text-[#142333] hover:bg-slate-100 cursor-pointer"
                    aria-label="Clear GPS location and use selected area"
                    title="Clear GPS"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleUseGps}
                  disabled={gpsLoading}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#ebf2f9] hover:bg-[#dce8f5] text-[#316aa1] text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
                >
                  <LocateFixed className="w-3.5 h-3.5" />
                  <span>{gpsLoading ? 'Locating...' : 'Use GPS'}</span>
                </button>
              </div>
            </div>

            {showOfficeHelp && (
              <p className="text-[11px] text-slate-600 bg-[#ebf2f9]/65 border border-slate-200 rounded-lg p-2">
                <strong>Ticket Offices</strong> sell EZ-Link cards & charms and handle top-ups. <strong>Service Centres</strong> assist with concession applications and lost card replacements.
              </p>
            )}

            {gpsError && (
              <div className="flex items-center justify-between gap-2 text-[11px] text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5">
                <span>{gpsError}</span>
                <button
                  type="button"
                  onClick={() => setGpsError(null)}
                  className="text-amber-700 hover:text-amber-950 shrink-0 cursor-pointer"
                  aria-label="Dismiss location notice"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}

            <div className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-sm font-bold text-[#142333] truncate">
                  {nearestOffice.office.name}
                </p>
                <span className="text-xs font-bold text-[#316aa1] tabular-nums shrink-0">
                  {nearestOffice.distanceKm.toFixed(1)} km away
                </span>
              </div>
              <p className="text-xs text-slate-600 truncate">
                {nearestOffice.office.station} ·{' '}
                {nearestOffice.office.supportsPurchase
                  ? 'Sells EZ-Link Cards & Charms'
                  : 'Concession & Card Services'}
              </p>

              <div className="flex items-center justify-between pt-1 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('locations', {
                      assistanceCategory: nearestOffice.office.category,
                    })
                  }
                  className="text-[#316aa1] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Check Stock & Operating Hours</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
                <a
                  href={`https://www.onemap.gov.sg/?lat=${nearestOffice.office.lat}&lng=${nearestOffice.office.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Get directions to ${nearestOffice.office.name}`}
                  className="text-slate-600 hover:text-[#316aa1] inline-flex items-center gap-1"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
