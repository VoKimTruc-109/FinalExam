
const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    bookingCode: {
      type: String,
      required: [true, 'Mã đặt tour không được để trống'],
      unique: true,
      uppercase: true,
      trim: true,
    },

    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Khách hàng không được để trống'],
    },

    schedule: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Schedule',
      required: [true, 'Lịch khởi hành không được để trống'],
    },

    numberOfGuests: {
      type: Number,
      required: [true, 'Số lượng khách không được để trống'],
      min: [1, 'Phải có ít nhất 1 khách'],
    },

    totalPrice: {
      type: Number,
      required: [true, 'Tổng tiền không được để trống'],
      min: [0, 'Tổng tiền không được âm'],
    },

    contactName: {
      type: String,
      required: [true, 'Tên người liên hệ không được để trống'],
      trim: true,
    },

    contactPhone: {
      type: String,
      required: [true, 'Số điện thoại không được để trống'],
      trim: true,
    },

    note: {
      type: String,
      default: '',
      trim: true,
    },

    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled', 'completed'],
      default: 'pending',
    },

    paymentStatus: {
      type: String,
      enum: ['unpaid', 'paid', 'refunded'],
      default: 'unpaid',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Booking', bookingSchema);
