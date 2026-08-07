import { config } from '../../config/env.js';
import HttpStatusCode from '../../config/httpStatusCode.js';

export const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || HttpStatusCode.INTERNAL_SERVER;
  let message = err.message || 'Internal Server Error';

  if (err.code === 11000) {
    statusCode = HttpStatusCode.BAD_REQUEST;
    message = 'Duplicate field value entered';
  }

  res.status(statusCode).json({
    status: 'error',
    message,
    ...(config.env === 'development' && { stack: err.stack })
  });
};