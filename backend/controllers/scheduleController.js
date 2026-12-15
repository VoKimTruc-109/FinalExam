
const mongoose = require('mongoose');
const Schedule = require('../models/Schedule');

// @desc    Lấy danh sách lịch khởi hành
// @route   GET /api/schedules
// @access  Public
const getSchedules = async (req, res) => {
  try {
    const schedules = await Schedule.find()
      .populate('tour', 'name code destination price')
      .populate('guide', 'fullName email phone')
      .populate('createdBy', 'fullName email')
      .sort({ departureDate: 1 });

    res.status(200).json({
      success: true,
      count: schedules.length,
      data: schedules,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Không thể lấy danh sách lịch khởi hành',
    });
  }
};

// @desc    Xem chi tiết lịch khởi hành
// @route   GET /api/schedules/:id
// @access  Public
const getScheduleById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID lịch khởi hành không hợp lệ',
      });
    }

    const schedule = await Schedule.findById(id)
      .populate('tour', 'name code destination price')
      .populate('guide', 'fullName email phone')
      .populate('createdBy', 'fullName email');

    if (!schedule) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy lịch khởi hành',
      });
    }

    res.status(200).json({
      success: true,
      data: schedule,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Không thể lấy thông tin lịch khởi hành',
    });
  }
};


// @desc    Tạo lịch khởi hành mới
// @route   POST /api/schedules
// @access  Admin, Staff
const createSchedule = async (req, res) => {
  try {
    const {
      tour,
      departureDate,
      returnDate,
      departureLocation,
      capacity,
      guide,
    } = req.body;

    if (
      !tour ||
      !departureDate ||
      !returnDate ||
      !departureLocation ||
      capacity === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập đầy đủ thông tin lịch khởi hành',
      });
    }

    if (!mongoose.isValidObjectId(tour)) {
      return res.status(400).json({
        success: false,
        message: 'ID tour không hợp lệ',
      });
    }

    if (guide && !mongoose.isValidObjectId(guide)) {
      return res.status(400).json({
        success: false,
        message: 'ID hướng dẫn viên không hợp lệ',
      });
    }

    const Tour = require('../models/Tour');
    const User = require('../models/User');

    const existingTour = await Tour.findById(tour);

    if (!existingTour) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy tour',
      });
    }

    if (existingTour.status !== 'active') {
      return res.status(400).json({
        success: false,
        message: 'Tour hiện không hoạt động',
      });
    }

    if (guide) {
      const existingGuide = await User.findOne({
        _id: guide,
        role: 'guide',
        isActive: true,
      });

      if (!existingGuide) {
        return res.status(400).json({
          success: false,
          message: 'Hướng dẫn viên không hợp lệ',
        });
      }
    }

    const schedule = await Schedule.create({
      tour,
      departureDate,
      returnDate,
      departureLocation,
      capacity,
      guide: guide || null,
      createdBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: 'Tạo lịch khởi hành thành công',
      data: schedule,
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
      message: 'Không thể tạo lịch khởi hành',
    });
  }
};


 // @desc    Cập nhật lịch khởi hành
// @route   PUT /api/schedules/:id
// @access  Admin, Staff
const updateSchedule = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID lịch khởi hành không hợp lệ',
      });
    }

    const schedule = await Schedule.findById(id);

    if (!schedule) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy lịch khởi hành',
      });
    }

    const allowedFields = [
      'tour',
      'departureDate',
      'returnDate',
      'departureLocation',
      'capacity',
      'guide',
      'status',
    ];

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        schedule[field] = req.body[field];
      }
    }

    if (
      schedule.tour &&
      !mongoose.isValidObjectId(schedule.tour)
    ) {
      return res.status(400).json({
        success: false,
        message: 'ID tour không hợp lệ',
      });
    }

    if (schedule.guide) {
      if (!mongoose.isValidObjectId(schedule.guide)) {
        return res.status(400).json({
          success: false,
          message: 'ID hướng dẫn viên không hợp lệ',
        });
      }

      const User = require('../models/User');

      const guideExists = await User.findOne({
        _id: schedule.guide,
        role: 'guide',
        isActive: true,
      });

      if (!guideExists) {
        return res.status(400).json({
          success: false,
          message: 'Hướng dẫn viên không hợp lệ',
        });
      }
    }

    await schedule.save();

    const updatedSchedule = await Schedule.findById(id)
      .populate('tour', 'name code destination price')
      .populate('guide', 'fullName email phone')
      .populate('createdBy', 'fullName email');

    res.status(200).json({
      success: true,
      message: 'Cập nhật lịch khởi hành thành công',
      data: updatedSchedule,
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
      message: 'Không thể cập nhật lịch khởi hành',
    });
  }
};


 // @desc    Xóa lịch khởi hành
// @route   DELETE /api/schedules/:id
// @access  Admin
const deleteSchedule = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID lịch khởi hành không hợp lệ',
      });
    }

    const schedule = await Schedule.findById(id);

    if (!schedule) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy lịch khởi hành',
      });
    }

    // Không xóa lịch đã có khách đặt
    if (schedule.bookedSeats > 0) {
      return res.status(400).json({
        success: false,
        message: 'Không thể xóa lịch đã có khách đặt',
      });
    }

    await schedule.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Xóa lịch khởi hành thành công',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Không thể xóa lịch khởi hành',
    });
  }
};

module.exports = {
  getSchedules,
  getScheduleById,
  createSchedule,
  updateSchedule,
  deleteSchedule,
};