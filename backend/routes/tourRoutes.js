
const express = require('express');
const router = express.Router();

const {
  getTours,
  getTourById,
  createTour,
  updateTour,
  deleteTour,
} = require('../controllers/tourController');

const {
  protect,
  authorize,
} = require('../middleware/authMiddleware');

// Lấy danh sách tour
router.get('/', getTours);

// Xem chi tiết tour
router.get('/:id', getTourById);

// Thêm tour (chỉ admin và staff)
router.post(
  '/',
  protect,
  authorize('admin', 'staff'),
  createTour
);

// Cập nhật tour (chỉ admin và staff)
router.put(
  '/:id',
  protect,
  authorize('admin', 'staff'),
  updateTour
);

// Xóa tour (chỉ admin)
router.delete(
  '/:id',
  protect,
  authorize('admin'),
  deleteTour
);

module.exports = router;
