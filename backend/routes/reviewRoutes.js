
const express = require('express');
const router = express.Router();

const {
  getReviews,
  getReviewById,
  createReview,
  updateReview,
  deleteReview,
} = require('../controllers/reviewController');

const { protect, authorize } = require('../middleware/authMiddleware');

// Lấy danh sách đánh giá đã được duyệt
router.get('/', getReviews);

// Lấy chi tiết đánh giá
router.get('/:id', getReviewById);

// Khách hàng gửi đánh giá
router.post('/', protect, authorize('customer'), createReview);

// Khách hàng cập nhật đánh giá hoặc Admin quản lý đánh giá
router.put('/:id', protect, authorize('customer', 'admin'), updateReview);

// Khách hàng xóa đánh giá của mình hoặc Admin xóa đánh giá
router.delete('/:id', protect, authorize('customer', 'admin'), deleteReview);

module.exports = router;
