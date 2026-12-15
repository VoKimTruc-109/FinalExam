
require('dotenv').config();

const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');

const createAdmin = async () => {
  try {
    const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

    if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error('Thiếu thông tin ADMIN trong file .env');
    }

    if (ADMIN_PASSWORD.length < 12) {
      throw new Error('Mật khẩu Admin phải có ít nhất 12 ký tự');
    }

    await connectDB();

    const email = ADMIN_EMAIL.trim().toLowerCase();
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      throw new Error(
        'Email này đã tồn tại. Không tự động thay đổi quyền tài khoản.'
      );
    }

    const admin = await User.create({
      fullName: ADMIN_NAME,
      email,
      password: ADMIN_PASSWORD,
      role: 'admin',
      isActive: true,
    });

    console.log('Tạo tài khoản Admin thành công!');
    console.log('Họ tên:', admin.fullName);
    console.log('Email:', admin.email);
    console.log('Quyền:', admin.role);
  } catch (error) {
    console.error('Lỗi tạo Admin:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
