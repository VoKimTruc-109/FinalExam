
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const mongoose = require('mongoose');

require('dotenv').config();

const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const tourRoutes = require('./routes/tourRoutes');
const scheduleRoutes = require('./routes/scheduleRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const reviewRoutes = require('./routes/reviewRoutes');

const {
  notFound,
  errorHandler,
} = require('./middleware/errorMiddleware');

const app = express();

// Middleware bảo mật và xử lý request
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));


// API trang chủ
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'TOUR DESK API đang hoạt động!',
    version: '1.0.0',
  });
});

// API kiểm tra sức khỏe hệ thống
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Backend hoạt động bình thường',
    database:
      mongoose.connection.readyState === 1
        ? 'Đã kết nối'
        : 'Chưa kết nối',
    timestamp: new Date(),
  });
});

// Nhóm API xác thực
app.use('/api/auth', authRoutes);

// Nhóm API quản lý tour
app.use('/api/tours', tourRoutes);

// Nhóm API quản lý lịch khởi hành
app.use('/api/schedules', scheduleRoutes);

// Nhóm API quản lý đơn đặt tour
app.use('/api/bookings', bookingRoutes);

app.use('/api/reviews', reviewRoutes);

// Xử lý API không tồn tại
app.use(notFound);

// Xử lý lỗi chung
app.use(errorHandler);

// Khởi động server sau khi kết nối MongoDB
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(
        `TOUR DESK Backend đang chạy tại http://localhost:${PORT}`
      );
    });
  } catch (error) {
    console.error('Không thể khởi động Backend:', error.message);
    process.exit(1);
  }
};

startServer();

module.exports = app;
