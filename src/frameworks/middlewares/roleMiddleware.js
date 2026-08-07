import { ApiError } from '../../utils/apiError.js';
import HttpStatusCode from '../../config/httpStatusCode.js';

export const requireRole = (allowedRoles = []) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return next(new ApiError(HttpStatusCode.FORBIDDEN, 'Forbidden: Insufficient permissions'));
    }
    next();
  };
};