import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import healthHandler from './api/health.ts';
import rainfallHandler from './api/rainfall.ts';
import trafficIncidentsHandler from './api/trafficincidents.ts';
import trainServiceAlertsHandler from './api/trainservicealerts.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  const app = express();

  app.all('/api/health', (req, res) => {
    void healthHandler(req, res);
  });

  app.all('/api/rainfall', (req, res) => {
    void rainfallHandler(req, res);
  });

  app.all('/api/trafficincidents', (req, res) => {
    void trafficIncidentsHandler(req, res);
  });

  app.all('/api/trainservicealerts', (req, res) => {
    void trainServiceAlertsHandler(req, res);
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
