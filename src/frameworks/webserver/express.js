import express from 'express';
import { configureSecurity } from '../middlewares/securityMiddleware.js';
import { configureLogger } from '../middlewares/loggerMiddleware.js';
import { errorHandler } from '../middlewares/errorMiddleware.js';
import indexRouter from '../routes/index.js';

export const createExpressApp = () => {
  const app = express();

  app.use(express.json({ limit: '10kb' }));
  app.use(express.urlencoded({ extended: true }));

  configureLogger(app);
  configureSecurity(app);

  app.use('/api/v1', indexRouter);
  app.use(errorHandler);

  return app;
};