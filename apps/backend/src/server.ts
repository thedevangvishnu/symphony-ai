import app from './app';
import { API_SERVER_PORT } from './config';
import { pool } from './db/client';

const server = app.listen(API_SERVER_PORT, () => {
  console.log(`API Server running on port ${API_SERVER_PORT}`);
});

const httpTerminator = require('lil-http-terminator')({ server });

async function shutdown(signal: string) {
  console.log(`Signal ${signal} received in API server. Terminating service...`);

  const { success, code, message, error } = await httpTerminator.terminate();
  if (!success) {
    if (code === 'TIMED_OUT') console.log(message);
    if (code === 'SERVER_ERROR') console.error(message, error);
    if (code === 'INTERNAL_ERROR') console.error(message, error);
  }

  console.log(`HTTP server closure result: ${success} ${code} ${message} ${error || ''}`);

  // TO DO: close the db pool before exiting
  await pool.end();
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
