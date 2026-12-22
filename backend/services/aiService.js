const baseUrl = process.env.AI_SERVICE_URL || 'http://127.0.0.1:8000';

export async function checkAiService() {
  const response = await fetch(new URL('/health', baseUrl), {
    signal: AbortSignal.timeout(2000),
  });
  if (!response.ok) throw new Error('AI service health check failed');

  const result = await response.json();
  if (result.status !== 'ok' || result.service !== 'getfit-ai') {
    throw new Error('Unexpected AI service health response');
  }
}
