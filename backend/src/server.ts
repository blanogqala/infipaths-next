import { app } from './app.js';
import { env } from './config/env.js';

// The API listens independently from Vite; deploy it on a backend-capable host.
app.listen(env.PORT, '0.0.0.0', () => {
  console.info(`InfiPaths API listening on port ${env.PORT}`);
});