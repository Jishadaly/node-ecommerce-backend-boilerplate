import { UserRepository } from '../repository/userRepository.js';
import { generateTokens, verifyRefreshToken } from '../helpers/tokenHelper.js';
import { ApiError } from '../../../utils/apiError.js';
import HttpStatusCode from '../../../config/httpStatusCode.js';

const userRepository = new UserRepository();

export class AuthService {
  async register(userData) {
    const existingUser = await userRepository.findByEmail(userData.email);
    if (existingUser) {
      throw new ApiError(HttpStatusCode.BAD_REQUEST, 'Email is already registered');
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    const user = await userRepository.createUser({ ...userData, otp, otpExpires });

    // Console output simulating SMS/Email trigger
    console.log(`[OTP SERVICE] Verification code for ${user.email}: ${otp}`);

    return { email: user.email, message: 'OTP sent to email/phone for verification' };
  }

  async verifyOtp(email, otp) {
    const user = await userRepository.findByEmail(email);
    if (!user || user.otp !== otp || user.otpExpires < Date.now()) {
      throw new ApiError(HttpStatusCode.BAD_REQUEST, 'Invalid or expired OTP');
    }

    const tokens = generateTokens({ id: user._id, role: user.role });
    await userRepository.updateUser(user._id, {
      isVerified: true,
      otp: null,
      otpExpires: null,
      refreshToken: tokens.refreshToken
    });

    return {
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
      ...tokens
    };
  }

  async login(email, password) {
    const user = await userRepository.findByEmail(email);
    if (!user || !(await user.comparePassword(password))) {
      throw new ApiError(HttpStatusCode.UNAUTHORIZED, 'Invalid email or password');
    }

    if (!user.isVerified) {
      throw new ApiError(HttpStatusCode.FORBIDDEN, 'Account not verified. Please verify OTP first');
    }

    const tokens = generateTokens({ id: user._id, role: user.role });
    await userRepository.updateUser(user._id, { refreshToken: tokens.refreshToken });

    return {
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
      ...tokens
    };
  }

  async refreshTokens(refreshToken) {
    try {
      const decoded = verifyRefreshToken(refreshToken);
      const user = await userRepository.findById(decoded.id);

      if (!user || user.refreshToken !== refreshToken) {
        throw new ApiError(HttpStatusCode.UNAUTHORIZED, 'Invalid refresh token');
      }

      const tokens = generateTokens({ id: user._id, role: user.role });
      await userRepository.updateUser(user._id, { refreshToken: tokens.refreshToken });

      return tokens;
    } catch (err) {
      throw new ApiError(HttpStatusCode.UNAUTHORIZED, 'Expired or invalid refresh token');
    }
  }
}