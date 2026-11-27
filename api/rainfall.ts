interface ApiRequest {
  method?: string;
}

interface ApiResponse {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => { json: (body: unknown) => void };
}

interface RainfallStationRaw {
  id: string;
  name: string;
  location?: {
    latitude?: number;
    longitude?: number;
  };
}

interface RainfallReadingRaw {
  stationId: string;
  value: number;
}

export interface RainfallStationReading {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  valueMm: number;
}

const DATA_GOV_RAINFALL_URL =
  'https://api-open.data.gov.sg/v2/real-time/api/rainfall';

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method && req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  try {
    const upstream = await fetch(DATA_GOV_RAINFALL_URL, {
      method: 'GET',
      headers: {
        accept: 'application/json',
      },
      signal: AbortSignal.timeout(8000),
    });

    if (!upstream.ok) {
      res.setHeader('Cache-Control', 'no-store');
      return res.status(502).json({
        ok: false,
        error: `Data.gov.sg rainfall API returned status ${upstream.status}.`,
        stations: [],
      });
    }

    const payload = (await upstream.json()) as {
      code?: number;
      data?: {
        readingUnit?: string;
        stations?: RainfallStationRaw[];
        readings?: Array<{
          timestamp?: string;
          data?: RainfallReadingRaw[];
        }>;
      };
    };

    const rawStations = Array.isArray(payload?.data?.stations)
      ? payload.data.stations
      : [];
    const latestReading = payload?.data?.readings?.[0];
    const readingValues = Array.isArray(latestReading?.data)
      ? latestReading.data
      : [];

    const valueByStation = new Map<string, number>();
    for (const r of readingValues) {
      if (typeof r.stationId === 'string' && typeof r.value === 'number') {
        valueByStation.set(r.stationId, r.value);
      }
    }

    const stations: RainfallStationReading[] = rawStations
      .filter(
        (s) =>
          typeof s.location?.latitude === 'number' &&
          typeof s.location?.longitude === 'number'
      )
      .map((s) => ({
        id: s.id,
        name: s.name,
        latitude: s.location!.latitude!,
        longitude: s.location!.longitude!,
        valueMm: valueByStation.get(s.id) ?? 0,
      }));

    let rainingCount = 0;
    let maxRainfallMm = 0;
    for (const s of stations) {
      if (s.valueMm > 0) rainingCount += 1;
      if (s.valueMm > maxRainfallMm) maxRainfallMm = s.valueMm;
    }

    res.setHeader('Cache-Control', 's-maxage=120, stale-while-revalidate=60');
    return res.status(200).json({
      ok: true,
      readingUnit: payload?.data?.readingUnit ?? 'mm',
      timestamp: latestReading?.timestamp ?? new Date().toISOString(),
      fetchedAt: new Date().toISOString(),
      rainingCount,
      maxRainfallMm,
      stations,
    });
  } catch {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(502).json({
      ok: false,
      error: 'Unable to reach Data.gov.sg rainfall service.',
      stations: [],
    });
  }
}
