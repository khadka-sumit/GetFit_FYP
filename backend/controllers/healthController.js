import { connectDatabase } from '../config/database.js';
import { checkAiService } from '../services/aiService.js';

export function getHealth(_request, response) {
  response.json({ status: 'ok', service: 'getfit-api' });
}

export async function getReadiness(_request, response) {
  try {
    const connection = await connectDatabase();
    await connection.db.command({ ping: 1 });
    response.json({ status: 'ready', database: 'connected' });
  } catch {
    response.status(503).json({ status: 'unavailable', database: 'disconnected' });
  }
}

export async function getAiHealth(_request, response) {
  try {
    await checkAiService();
    response.json({ status: 'ok', service: 'getfit-ai' });
  } catch {
    response.status(503).json({ status: 'unavailable', service: 'getfit-ai' });
  }
}
