import morgan from 'morgan';
import { config } from '../../config/env.js';

export const configureLogger = (app) => {
  const logFormat = config.env === 'development' ? 'dev' : 'combined';
  app.use(morgan(logFormat));
};