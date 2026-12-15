
const mongoose = require('mongoose');

const tourSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Tên tour không được để trống'],
      trim: true,
    },

    code: {
      type: String,
      required: [true, 'Mã tour không được để trống'],
      unique: true,
      uppercase: true,
      trim: true,
    },

    description: {
      type: String,
      default: '',
      trim: true,
    },

    destination: {
      type: String,
      required: [true, 'Điểm đến không được để trống'],
      trim: true,
    },

    duration: {
      type: String,
      required: [true, 'Thời lượng tour không được để trống'],
      trim: true,
    },

    price: {
      type: Number,
      required: [true, 'Giá tour không được để trống'],
      min: [0, 'Giá tour không được âm'],
    },

    image: {
      type: String,
      default: '',
    },

    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active',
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

module.exports = mongoose.model('Tour', tourSchema);
