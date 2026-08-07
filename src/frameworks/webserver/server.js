import { createExpressApp } from './express.js';
import { connectDB } from './connection.js';
import { config } from '../../config/env.js';

const startServer = async () => {
  await connectDB();
  const app = createExpressApp();
  app.listen(config.port, () => {
    console.log(`Server running in ${config.env} mode on port ${config.port}`);
  });
};

startServer();