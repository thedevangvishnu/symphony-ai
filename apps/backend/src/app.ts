import cors from 'cors';
import express, { Express, Response } from 'express';
import helmet from 'helmet';
import { pool } from './db/client';

const app: Express = express();

app.use(express.json({ limit: '20mb' }));
app.use(
  cors({
    // TO DO: add the frontend url
    origin: '',
  })
);
app.use(helmet());

app.get('/', async (_, res: Response) => {
  try {
    const client = await pool.connect();
    try {
      await client.query('SELECT 1');

      return res.status(200).json({
        healthy: true,
        service: 'api',
        databaseHealthy: true,
        message: 'API service is up and running',
      });
    } catch (error) {
      console.error('Error in database service', error);
      return res.status(500).json({
        healthy: false,
        service: 'api',
        databaseHealthy: false,
        error: (error as Error).message,
      });
    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Error in API service', error);
    return res.status(500).json({
      healthy: false,
      service: 'api',
      databaseHealthy: false,
      error: (error as Error).message,
    });
  }
});

// TO DO: add a global error handler middleware from all the 404s and other 500s

export default app;
