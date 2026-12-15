
const express = require('express');
const router = express.Router();

const {
  register,
  login,
  getMe,
} = require('../controllers/authController');

const { protect } = require('../middleware/authMiddleware');

// Đăng ký tài khoản
router.post('/register', register);

// Đăng nhập
router.post('/login', login);

// Lấy thông tin tài khoản đang đăng nhập
router.get('/me', protect, getMe);

module.exports = router;
