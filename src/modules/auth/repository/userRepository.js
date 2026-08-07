import { User } from '../models/userModel.js';

export class UserRepository {
  async findByEmail(email) {
    return await User.findOne({ email }).select('+password +otp +otpExpires +refreshToken');
  }

  async findById(id) {
    return await User.findById(id).select('+refreshToken');
  }

  async createUser(userData) {
    return await User.create(userData);
  }

  async updateUser(id, updateData) {
    return await User.findByIdAndUpdate(id, updateData, { new: true });
  }
}