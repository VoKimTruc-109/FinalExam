
const express = require('express');
const router = express.Router();

const {
  getSchedules,
  getScheduleById,
  createSchedule,
  updateSchedule,
  deleteSchedule,
} = require('../controllers/scheduleController');

const {
  protect,
  authorize,
} = require('../middleware/authMiddleware');

// Lấy danh sách lịch khởi hành
router.get('/', getSchedules);

// Xem chi tiết lịch khởi hành
router.get('/:id', getScheduleById);

// Tạo lịch (chỉ Admin và Staff)
router.post(
  '/',
  protect,
  authorize('admin', 'staff'),
  createSchedule
);

// Cập nhật lịch (chỉ Admin và Staff)
router.put(
  '/:id',
  protect,
  authorize('admin', 'staff'),
  updateSchedule
);

// Xóa lịch (chỉ Admin)
router.delete(
  '/:id',
  protect,
  authorize('admin'),
  deleteSchedule
);

module.exports = router;
