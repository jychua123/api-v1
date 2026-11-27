interface ApiRequest {
  method?: string;
}

interface ApiResponse {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => { json: (body: unknown) => void };
}

export interface LtaTrafficIncident {
  Type: string;
  Latitude: number;
  Longitude: number;
  Message: string;
}

const LTA_TRAFFIC_INCIDENTS_URL =
  'https://datamall2.mytransport.sg/ltaodataservice/TrafficIncidents';

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method && req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const accountKey = (
    process.env.LTA_ACCOUNT_KEY ||
    process.env.LTA_DATAMALL_API_KEY ||
    process.env.LTA_DATAMALL_KEY ||
    process.env.LTA_API_KEY
  )?.trim();
  if (!accountKey) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(503).json({
      configured: false,
      error: 'LTA_ACCOUNT_KEY is not configured in server environment variables.',
      incidents: [],
    });
  }

  try {
    const upstream = await fetch(LTA_TRAFFIC_INCIDENTS_URL, {
      method: 'GET',
      headers: {
        AccountKey: accountKey,
        accept: 'application/json',
      },
      signal: AbortSignal.timeout(8000),
    });

    if (!upstream.ok) {
      res.setHeader('Cache-Control', 'no-store');
      return res.status(502).json({
        configured: true,
        error: `LTA DataMall TrafficIncidents returned status ${upstream.status}.`,
        incidents: [],
      });
    }

    const payload = (await upstream.json()) as { value?: LtaTrafficIncident[] };
    const incidents = Array.isArray(payload?.value) ? payload.value : [];

    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=30');
    return res.status(200).json({
      configured: true,
      fetchedAt: new Date().toISOString(),
      incidents,
    });
  } catch {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(502).json({
      configured: true,
      error: 'Unable to reach LTA DataMall TrafficIncidents service.',
      incidents: [],
    });
  }
}
