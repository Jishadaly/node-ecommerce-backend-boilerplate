import { verifyAccessToken } from '../../modules/auth/helpers/tokenHelper.js';
import { ApiError } from '../../utils/apiError.js';
import HttpStatusCode from '../../config/httpStatusCode.js';

export const protect = (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return next(new ApiError(HttpStatusCode.UNAUTHORIZED, 'Unauthorized: Access token missing'));
  }

  try {
    req.user = verifyAccessToken(token);
    next();
  } catch (err) {
    next(new ApiError(HttpStatusCode.UNAUTHORIZED, 'Unauthorized: Invalid or expired token'));
  }
};