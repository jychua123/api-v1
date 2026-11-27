interface ApiRequest {
  method?: string;
}

interface ApiResponse {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => { json: (body: unknown) => void };
}

export interface LtaAffectedSegment {
  Line?: string;
  Direction?: string;
  Stations?: string;
  FreePublicBus?: string;
  FreeMRTShuttle?: string;
  MRTShuttleDirection?: string;
}

export interface LtaTrainAlertMessage {
  Content?: string;
  CreatedDate?: string;
}

const LTA_TRAIN_ALERTS_URL =
  'https://datamall2.mytransport.sg/ltaodataservice/TrainServiceAlerts';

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
      status: null,
      affectedSegments: [],
      messages: [],
    });
  }

  try {
    const upstream = await fetch(LTA_TRAIN_ALERTS_URL, {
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
        error: `LTA DataMall TrainServiceAlerts returned status ${upstream.status}.`,
        status: null,
        affectedSegments: [],
        messages: [],
      });
    }

    const payload = (await upstream.json()) as {
      value?: {
        Status?: number;
        AffectedSegments?: LtaAffectedSegment[];
        Message?: LtaTrainAlertMessage[];
      };
    };

    const value = payload?.value ?? {};
    const parsedStatus = Number(value.Status);
    const status = Number.isFinite(parsedStatus) && parsedStatus > 0 ? parsedStatus : 1;
    const affectedSegments = Array.isArray(value.AffectedSegments)
      ? value.AffectedSegments
      : [];
    const messages = Array.isArray(value.Message) ? value.Message : [];

    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=30');
    return res.status(200).json({
      configured: true,
      fetchedAt: new Date().toISOString(),
      status,
      affectedSegments,
      messages,
    });
  } catch {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(502).json({
      configured: true,
      error: 'Unable to reach LTA DataMall TrainServiceAlerts service.',
      status: null,
      affectedSegments: [],
      messages: [],
    });
  }
}
