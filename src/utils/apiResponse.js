import HttpStatusCode from '../config/httpStatusCode.js';

export const sendSuccess = (res, message, data = {}, statusCode = HttpStatusCode.OK) => {
  return res.status(statusCode).json({
    status: 'success',
    message,
    data
  });
};