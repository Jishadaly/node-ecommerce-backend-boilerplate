import { ApiError } from '../../utils/apiError.js';
import HttpStatusCode from '../../config/httpStatusCode.js';

export const validate = (schema) => (req, res, next) => {
  try {
    const parsed = schema.parse({
      body: req.body,
      query: req.query,
      params: req.params
    });
    req.body = parsed.body;
    req.query = parsed.query;
    req.params = parsed.params;
    next();
  } catch (error) {
    if (error.name === 'ZodError') {
      const msg = error.errors.map((e) => `${e.path.join('.')}: ${e.message}`).join(', ');
      return next(new ApiError(HttpStatusCode.BAD_REQUEST, `Validation Error: ${msg}`));
    }
    next(error);
  }
};