
const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Khách hàng không được để trống'],
    },

    tour: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Tour',
      required: [true, 'Tour không được để trống'],
    },

    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Booking',
      required: [true, 'Đơn đặt tour không được để trống'],
    },

    rating: {
      type: Number,
      required: [true, 'Điểm đánh giá không được để trống'],
      min: [1, 'Điểm đánh giá thấp nhất là 1'],
      max: [5, 'Điểm đánh giá cao nhất là 5'],
    },

    comment: {
      type: String,
      required: [true, 'Nội dung đánh giá không được để trống'],
      trim: true,
      maxlength: [1000, 'Đánh giá không được vượt quá 1000 ký tự'],
    },

    images: {
      type: [String],
      default: [],
    },

    isApproved: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Mỗi đơn đặt tour chỉ được đánh giá một lần
reviewSchema.index({ booking: 1 }, { unique: true });

module.exports = mongoose.model('Review', reviewSchema);
