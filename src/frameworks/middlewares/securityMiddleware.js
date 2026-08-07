import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { config } from '../../config/env.js';

export const configureSecurity = (app) => {
  app.use(helmet());
  app.use(cors({ origin: config.corsOrigin, credentials: true }));
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200,
    message: 'Too many requests, please try again later.'
  });
  app.use('/api', limiter);
};