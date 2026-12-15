
const express = require('express');
const router = express.Router();

const {
  getBookings,
  getBookingById,
  createBooking,
  updateBooking,
  deleteBooking,
} = require('../controllers/bookingController');

const {
  protect,
  authorize,
} = require('../middleware/authMiddleware');

// Lấy danh sách đơn đặt tour
router.get(
  '/',
  protect,
  authorize('admin', 'staff', 'customer'),
  getBookings
);

// Xem chi tiết đơn đặt tour
router.get(
  '/:id',
  protect,
  authorize('admin', 'staff', 'customer'),
  getBookingById
);

// Khách hàng đặt tour
router.post(
  '/',
  protect,
  authorize('customer'),
  createBooking
);

// Cập nhật đơn đặt tour
router.put(
  '/:id',
  protect,
  authorize('admin', 'staff', 'customer'),
  updateBooking
);

// Hủy đơn đặt tour
router.delete(
  '/:id',
  protect,
  authorize('admin', 'staff', 'customer'),
  deleteBooking
);

module.exports = router;
