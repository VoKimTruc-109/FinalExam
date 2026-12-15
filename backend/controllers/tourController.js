
const mongoose = require('mongoose');
const Tour = require('../models/Tour');

// 1. Lấy danh sách tour
const getTours = async (req, res) => {
  try {
    const tours = await Tour.find()
      .populate('createdBy', 'fullName email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tours.length,
      data: tours,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Không thể lấy danh sách tour',
    });
  }
};

// 2. Lấy chi tiết một tour
const getTourById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID tour không hợp lệ',
      });
    }

    const tour = await Tour.findById(id)
      .populate('createdBy', 'fullName email');

    if (!tour) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy tour',
      });
    }

    res.status(200).json({
      success: true,
      data: tour,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Không thể lấy thông tin tour',
    });
  }
};

// 3. Thêm tour mới
const createTour = async (req, res) => {
  try {
    const {
      name,
      code,
      description,
      destination,
      duration,
      price,
      image,
      status,
    } = req.body;

    if (
      !name ||
      !code ||
      !destination ||
      !duration ||
      price === undefined ||
      price === null ||
      price === ''
    ) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập đầy đủ tên, mã, điểm đến, thời lượng và giá tour',
      });
    }

    const numericPrice = Number(price);

    if (!Number.isFinite(numericPrice) || numericPrice < 0) {
      return res.status(400).json({
        success: false,
        message: 'Giá tour phải là số hợp lệ và không được âm',
      });
    }

    const existingTour = await Tour.findOne({
      code: String(code).trim().toUpperCase(),
    });

    if (existingTour) {
      return res.status(409).json({
        success: false,
        message: 'Mã tour đã tồn tại',
      });
    }

    const tour = await Tour.create({
      name,
      code,
      description,
      destination,
      duration,
      price: numericPrice,
      image,
      status,
      createdBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: 'Thêm tour thành công',
      data: tour,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'Mã tour đã tồn tại',
      });
    }

    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    res.status(500).json({
      success: false,
      message: 'Không thể thêm tour',
    });
  }
};

// 4. Cập nhật tour
const updateTour = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID tour không hợp lệ',
      });
    }

    const allowedFields = [
      'name',
      'code',
      'description',
      'destination',
      'duration',
      'price',
      'image',
      'status',
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng cung cấp thông tin cần cập nhật',
      });
    }

    if (
      updates.price !== undefined &&
      (
        updates.price === '' ||
        !Number.isFinite(Number(updates.price)) ||
        Number(updates.price) < 0
      )
    ) {
      return res.status(400).json({
        success: false,
        message: 'Giá tour phải là số hợp lệ và không được âm',
      });
    }

    if (updates.price !== undefined) {
      updates.price = Number(updates.price);
    }

    const tour = await Tour.findByIdAndUpdate(
      id,
      updates,
      {
        new: true,
        runValidators: true,
      }
    ).populate('createdBy', 'fullName email');

    if (!tour) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy tour',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Cập nhật tour thành công',
      data: tour,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'Mã tour đã tồn tại',
      });
    }

    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    res.status(500).json({
      success: false,
      message: 'Không thể cập nhật tour',
    });
  }
};

// 5. Xóa tour
const deleteTour = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID tour không hợp lệ',
      });
    }

    const tour = await Tour.findByIdAndDelete(id);

    if (!tour) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy tour',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Xóa tour thành công',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Không thể xóa tour',
    });
  }
};

module.exports = {
  getTours,
  getTourById,
  createTour,
  updateTour,
  deleteTour,
};
