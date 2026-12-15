
const mongoose = require('mongoose');

const scheduleSchema = new mongoose.Schema(
  {
    tour: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Tour',
      required: [true, 'Tour không được để trống'],
    },

    departureDate: {
      type: Date,
      required: [true, 'Ngày khởi hành không được để trống'],
    },

    returnDate: {
      type: Date,
      required: [true, 'Ngày kết thúc không được để trống'],
    },

    departureLocation: {
      type: String,
      required: [true, 'Điểm khởi hành không được để trống'],
      trim: true,
    },

    capacity: {
      type: Number,
      required: [true, 'Sức chứa không được để trống'],
      min: [1, 'Sức chứa phải lớn hơn 0'],
    },

    bookedSeats: {
      type: Number,
      default: 0,
      min: [0, 'Số chỗ đã đặt không được âm'],
    },

    guide: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },

    status: {
      type: String,
      enum: ['open', 'full', 'cancelled', 'completed'],
      default: 'open',
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Kiểm tra ngày kết thúc phải sau ngày khởi hành
scheduleSchema.pre('validate', function () {
  if (
    this.departureDate &&
    this.returnDate &&
    this.returnDate <= this.departureDate
  ) {
    this.invalidate(
      'returnDate',
      'Ngày kết thúc phải sau ngày khởi hành'
    );
  }

  if (this.bookedSeats > this.capacity) {
    this.invalidate(
      'bookedSeats',
      'Số chỗ đã đặt không được vượt quá sức chứa'
    );
  }
});

module.exports = mongoose.model('Schedule', scheduleSchema);
