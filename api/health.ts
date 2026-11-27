interface ApiRequest {
  method?: string;
}

interface ApiResponse {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => { json: (body: unknown) => void };
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method && req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  res.setHeader('Cache-Control', 'no-store');
  const ltaKeyConfigured = Boolean(
    (
      process.env.LTA_ACCOUNT_KEY ||
      process.env.LTA_DATAMALL_API_KEY ||
      process.env.LTA_DATAMALL_KEY ||
      process.env.LTA_API_KEY
    )?.trim()
  );

  return res.status(200).json({
    ok: true,
    service: 'simplygo-lta-datamall-proxy',
    ltaKeyConfigured,
    endpoints: [
      '/api/health',
      '/api/rainfall',
      '/api/trafficincidents',
      '/api/trainservicealerts',
    ],
    timestamp: new Date().toISOString(),
  });
}
