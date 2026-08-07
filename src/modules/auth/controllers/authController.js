import { AuthService } from '../service/authService.js';
import { sendSuccess } from '../../../utils/apiResponse.js';
import HttpStatusCode from '../../../config/httpStatusCode.js';

const authService = new AuthService();

export const register = async (req, res, next) => {
  try {
    const result = await authService.register(req.body);
    sendSuccess(res, 'User registered. Please verify OTP.', result, HttpStatusCode.CREATED);
  } catch (error) {
    next(error);
  }
};

export const verifyOtp = async (req, res, next) => {
  try {
    const { email, otp } = req.body;
    const result = await authService.verifyOtp(email, otp);
    sendSuccess(res, 'OTP verified successfully', result, HttpStatusCode.OK);
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const result = await authService.login(email, password);
    sendSuccess(res, 'Login successful', result, HttpStatusCode.OK);
  } catch (error) {
    next(error);
  }
};

export const refresh = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    const tokens = await authService.refreshTokens(refreshToken);
    sendSuccess(res, 'Tokens refreshed successfully', tokens, HttpStatusCode.OK);
  } catch (error) {
    next(error);
  }
};