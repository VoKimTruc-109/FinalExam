
const mongoose = require('mongoose');
const Review = require('../models/Review');
const Booking = require('../models/Booking');

// @desc    Lấy danh sách đánh giá
// @route   GET /api/reviews
// @access  Public
const getReviews = async (req, res) => {
  try {
    const filter = { isApproved: true };

    const reviews = await Review.find(filter)
      .populate('customer', 'fullName')
      .populate('tour', 'name code destination')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: reviews.length,
      data: reviews,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Không thể lấy danh sách đánh giá',
    });
  }
};


// @desc    Xem chi tiết đánh giá
// @route   GET /api/reviews/:id
// @access  Public
const getReviewById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID đánh giá không hợp lệ',
      });
    }

    const review = await Review.findOne({
      _id: id,
      isApproved: true,
    })
      .populate('customer', 'fullName')
      .populate('tour', 'name code destination')
      .populate('booking', 'bookingCode status');

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy đánh giá',
      });
    }

    res.status(200).json({
      success: true,
      data: review,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Không thể lấy thông tin đánh giá',
    });
  }
};


// @desc    Khách hàng tạo đánh giá
// @route   POST /api/reviews
// @access  Customer
const createReview = async (req, res) => {
  try {
    const { booking, rating, comment, images } = req.body;

    if (!booking || rating === undefined || !comment) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập đầy đủ thông tin đánh giá',
      });
    }

    if (!mongoose.isValidObjectId(booking)) {
      return res.status(400).json({
        success: false,
        message: 'ID đơn đặt tour không hợp lệ',
      });
    }

    const score = Number(rating);

    if (!Number.isInteger(score) || score < 1 || score > 5) {
      return res.status(400).json({
        success: false,
        message: 'Điểm đánh giá phải là số nguyên từ 1 đến 5',
      });
    }

    if (typeof comment !== 'string' || !comment.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Nội dung đánh giá không được để trống',
      });
    }

    if (comment.trim().length > 1000) {
      return res.status(400).json({
        success: false,
        message: 'Đánh giá không được vượt quá 1000 ký tự',
      });
    }

    if (images !== undefined && !Array.isArray(images)) {
      return res.status(400).json({
        success: false,
        message: 'Danh sách hình ảnh không hợp lệ',
      });
    }

    const existingBooking = await Booking.findById(booking);

    if (!existingBooking) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy đơn đặt tour',
      });
    }

    // Khách chỉ được đánh giá đơn của chính mình
    if (
      existingBooking.customer.toString() !==
      req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: 'Bạn không có quyền đánh giá đơn này',
      });
    }

    // Chỉ được đánh giá sau khi tour hoàn thành
    if (existingBooking.status !== 'completed') {
      return res.status(400).json({
        success: false,
        message: 'Chỉ được đánh giá sau khi tour hoàn thành',
      });
    }

    const existingReview = await Review.findOne({ booking });

    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: 'Đơn đặt tour này đã được đánh giá',
      });
    }

    const schedule = await require('../models/Schedule').findById(
      existingBooking.schedule
    );

    if (!schedule) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy lịch khởi hành của đơn',
      });
    }

    const review = await Review.create({
      customer: req.user._id,
      tour: schedule.tour,
      booking,
      rating: score,
      comment: comment.trim(),
      images: images || [],
      isApproved: false,
    });

    const result = await Review.findById(review._id)
      .populate('customer', 'fullName')
      .populate('tour', 'name code destination')
      .populate('booking', 'bookingCode status');

    res.status(201).json({
      success: true,
      message: 'Gửi đánh giá thành công, vui lòng chờ duyệt',
      data: result,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Đơn đặt tour này đã được đánh giá',
      });
    }

    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    res.status(500).json({
      success: false,
      message: 'Không thể tạo đánh giá',
    });
  }
};


// @desc    Cập nhật đánh giá
// @route   PUT /api/reviews/:id
// @access  Customer hoặc Admin
const updateReview = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID đánh giá không hợp lệ',
      });
    }

    const review = await Review.findById(id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy đánh giá',
      });
    }

    if (req.user.role === 'customer') {
      if (review.customer.toString() !== req.user._id.toString()) {
        return res.status(403).json({
          success: false,
          message: 'Bạn không có quyền cập nhật đánh giá này',
        });
      }

      if (req.body.isApproved !== undefined) {
        return res.status(403).json({
          success: false,
          message: 'Bạn không được phép tự duyệt đánh giá',
        });
      }

      if (req.body.rating !== undefined) {
        const score = Number(req.body.rating);

        if (!Number.isInteger(score) || score < 1 || score > 5) {
          return res.status(400).json({
            success: false,
            message: 'Điểm đánh giá phải từ 1 đến 5',
          });
        }

        review.rating = score;
      }

      if (req.body.comment !== undefined) {
        if (
          typeof req.body.comment !== 'string' ||
          !req.body.comment.trim() ||
          req.body.comment.trim().length > 1000
        ) {
          return res.status(400).json({
            success: false,
            message: 'Nội dung đánh giá không hợp lệ',
          });
        }

        review.comment = req.body.comment.trim();
      }

      if (req.body.images !== undefined) {
        if (!Array.isArray(req.body.images)) {
          return res.status(400).json({
            success: false,
            message: 'Danh sách hình ảnh không hợp lệ',
          });
        }

        review.images = req.body.images;
      }

      // Đánh giá đã chỉnh sửa cần được duyệt lại
      review.isApproved = false;
    } else {
      // Admin được duyệt hoặc ẩn đánh giá
      if (req.body.isApproved !== undefined) {
        if (typeof req.body.isApproved !== 'boolean') {
          return res.status(400).json({
            success: false,
            message: 'Trạng thái duyệt không hợp lệ',
          });
        }

        review.isApproved = req.body.isApproved;
      }

      if (req.body.rating !== undefined) {
        review.rating = req.body.rating;
      }

      if (req.body.comment !== undefined) {
        review.comment = req.body.comment;
      }

      if (req.body.images !== undefined) {
        review.images = req.body.images;
      }
    }

    await review.save();

    const updatedReview = await Review.findById(id)
      .populate('customer', 'fullName')
      .populate('tour', 'name code destination')
      .populate('booking', 'bookingCode status');

    res.status(200).json({
      success: true,
      message: 'Cập nhật đánh giá thành công',
      data: updatedReview,
    });
  } catch (error) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    res.status(500).json({
      success: false,
      message: 'Không thể cập nhật đánh giá',
    });
  }
};


// @desc    Xóa đánh giá
// @route   DELETE /api/reviews/:id
// @access  Customer hoặc Admin
const deleteReview = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID đánh giá không hợp lệ',
      });
    }

    const review = await Review.findById(id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy đánh giá',
      });
    }

    if (
      req.user.role === 'customer' &&
      review.customer.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: 'Bạn không có quyền xóa đánh giá này',
      });
    }

    await review.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Xóa đánh giá thành công',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Không thể xóa đánh giá',
    });
  }
};


module.exports = {
  getReviews,
  getReviewById,
  createReview,
  updateReview,
  deleteReview,
};
