import express from 'express';
import { disconnectDatabase } from './config/database.js';
import healthRoutes from './routes/healthRoutes.js';

const app = express();
const host = process.env.HOST || '127.0.0.1';
const port = Number(process.env.PORT || 3001);

app.disable('x-powered-by');
app.use(express.json());
app.use('/api', healthRoutes);

const server = app.listen(port, host, () => {
  console.log(`GetFit API listening at http://${host}:${server.address().port}`);
});

function shutdown() {
  server.close(() => {
    disconnectDatabase().catch((error) => {
      console.error('MongoDB shutdown failed:', error.message);
      process.exitCode = 1;
    });
  });
}

process.once('SIGINT', shutdown);
process.once('SIGTERM', shutdown);
