import HttpStatusCode from '../config/httpStatusCode.js';

export class ApiError extends Error {
  constructor(statusCode = HttpStatusCode.INTERNAL_SERVER, message) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}