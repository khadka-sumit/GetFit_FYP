export const healthChecks = [
  { name: 'Express API', path: '/api/health' },
  { name: 'MongoDB', path: '/api/ready' },
  { name: 'FastAPI service', path: '/api/ai/health' },
];

export async function checkService(path, signal) {
  const response = await fetch(path, { signal });
  return response.ok;
}
