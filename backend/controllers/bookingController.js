
const mongoose = require('mongoose');
const Booking = require('../models/Booking');
const Schedule = require('../models/Schedule');
const Tour = require('../models/Tour');
const User = require('../models/User');

// @desc    Lấy danh sách đơn đặt tour
// @route   GET /api/bookings
// @access  Admin, Staff hoặc Customer
const getBookings = async (req, res) => {
  try {
    let filter = {};

    // Khách hàng chỉ được xem đơn của chính mình
    if (req.user.role === 'customer') {
      filter.customer = req.user._id;
    }

    const bookings = await Booking.find(filter)
      .populate('customer', 'fullName email phone')
      .populate({
        path: 'schedule',
        populate: {
          path: 'tour',
          select: 'name code destination price',
        },
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Không thể lấy danh sách đơn đặt tour',
    });
  }
};


// @desc    Xem chi tiết đơn đặt tour
// @route   GET /api/bookings/:id
// @access  Admin, Staff hoặc chủ đơn
const getBookingById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID đơn đặt tour không hợp lệ',
      });
    }

    const booking = await Booking.findById(id)
      .populate('customer', 'fullName email phone')
      .populate({
        path: 'schedule',
        populate: {
          path: 'tour',
          select: 'name code destination price',
        },
      });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy đơn đặt tour',
      });
    }

    // Customer chỉ được xem đơn của chính mình
    if (
      req.user.role === 'customer' &&
      booking.customer._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: 'Bạn không có quyền xem đơn đặt tour này',
      });
    }

    res.status(200).json({
      success: true,
      data: booking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Không thể lấy thông tin đơn đặt tour',
    });
  }
};


 // @desc    Khách hàng đặt tour
// @route   POST /api/bookings
// @access  Customer
const createBooking = async (req, res) => {
  try {
    const {
      schedule,
      numberOfGuests,
      contactName,
      contactPhone,
      note,
    } = req.body;

    if (
      !schedule ||
      numberOfGuests === undefined ||
      !contactName ||
      !contactPhone
    ) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập đầy đủ thông tin đặt tour',
      });
    }

    if (!mongoose.isValidObjectId(schedule)) {
      return res.status(400).json({
        success: false,
        message: 'ID lịch khởi hành không hợp lệ',
      });
    }

    const guests = Number(numberOfGuests);

    if (!Number.isInteger(guests) || guests < 1) {
      return res.status(400).json({
        success: false,
        message: 'Số lượng khách phải là số nguyên lớn hơn 0',
      });
    }

    const existingSchedule = await Schedule.findById(schedule);

    if (!existingSchedule) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy lịch khởi hành',
      });
    }

    if (existingSchedule.status !== 'open') {
      return res.status(400).json({
        success: false,
        message: 'Lịch khởi hành hiện không nhận đặt tour',
      });
    }

    const tour = await Tour.findById(existingSchedule.tour);

    if (!tour || tour.status !== 'active') {
      return res.status(400).json({
        success: false,
        message: 'Tour hiện không hoạt động',
      });
    }

    const availableSeats =
      existingSchedule.capacity - existingSchedule.bookedSeats;

    if (guests > availableSeats) {
      return res.status(400).json({
        success: false,
        message: `Chỉ còn ${availableSeats} chỗ trống`,
      });
    }

    // Cập nhật số chỗ bằng điều kiện nguyên tử để tránh đặt vượt sức chứa
    const updatedSchedule = await Schedule.findOneAndUpdate(
      {
        _id: schedule,
        status: 'open',
        $expr: {
          $lte: [
            { $add: ['$bookedSeats', guests] },
            '$capacity',
          ],
        },
      },
      {
        $inc: { bookedSeats: guests },
      },
      {
        new: true,
      }
    );

    if (!updatedSchedule) {
      return res.status(400).json({
        success: false,
        message: 'Số chỗ còn lại không đủ, vui lòng thử lại',
      });
    }

    try {
      const bookingCode =
        `TD${Date.now()}${Math.floor(Math.random() * 1000)}`;

      const booking = await Booking.create({
        bookingCode,
        customer: req.user._id,
        schedule,
        numberOfGuests: guests,
        totalPrice: tour.price * guests,
        contactName: contactName.trim(),
        contactPhone: contactPhone.trim(),
        note: note || '',
        status: 'pending',
        paymentStatus: 'unpaid',
      });

      const result = await Booking.findById(booking._id)
        .populate('customer', 'fullName email phone')
        .populate({
          path: 'schedule',
          populate: {
            path: 'tour',
            select: 'name code destination price',
          },
        });

      return res.status(201).json({
        success: true,
        message: 'Đặt tour thành công',
        data: result,
      });
    } catch (error) {
      // Hoàn lại số chỗ nếu tạo đơn thất bại
      await Schedule.updateOne(
        { _id: schedule },
        { $inc: { bookedSeats: -guests } }
      );

      throw error;
    }
  } catch (error) {
    if (
      error.name === 'ValidationError' ||
      error.name === 'CastError'
    ) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    res.status(500).json({
      success: false,
      message: 'Không thể tạo đơn đặt tour',
    });
  }
};


 // @desc    Cập nhật đơn đặt tour
// @route   PUT /api/bookings/:id
// @access  Admin, Staff hoặc chủ đơn
const updateBooking = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID đơn đặt tour không hợp lệ',
      });
    }

    const booking = await Booking.findById(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy đơn đặt tour',
      });
    }

    if (['cancelled', 'completed'].includes(booking.status)) {
      return res.status(400).json({
        success: false,
        message: 'Không thể cập nhật đơn đã hủy hoặc hoàn thành',
      });
    }

    // Customer chỉ được sửa thông tin liên hệ của đơn mình

    // Customer chỉ được sửa thông tin liên hệ của đơn mình
    if (req.user.role === 'customer') {
      if (booking.customer.toString() !== req.user._id.toString()) {
        return res.status(403).json({
          success: false,
          message: 'Bạn không có quyền cập nhật đơn này',
        });
      }

      // Customer không được thay đổi các trường quản lý
      if (
        req.body.status !== undefined ||
        req.body.paymentStatus !== undefined ||
        req.body.numberOfGuests !== undefined ||
        req.body.totalPrice !== undefined ||
        req.body.schedule !== undefined
      ) {
        return res.status(403).json({
          success: false,
          message: 'Bạn không được phép thay đổi thông tin này',
        });
      }

      if (req.body.contactName !== undefined) {
        booking.contactName = req.body.contactName;
      }

      if (req.body.contactPhone !== undefined) {
        booking.contactPhone = req.body.contactPhone;
      }

      if (req.body.note !== undefined) {
        booking.note = req.body.note;
      }
    } else {
      // Admin và Staff được cập nhật các thông tin quản lý
      const allowedFields = [
        'paymentStatus',
        'contactName',
        'contactPhone',
        'note',
      ];

      for (const field of allowedFields) {
        if (req.body[field] !== undefined) {
          booking[field] = req.body[field];
        }
      }

      // Chỉ cho phép chuyển trạng thái theo đúng quy trình
      if (req.body.status !== undefined) {
        const validTransitions = {
          pending: ['confirmed'],
          confirmed: ['completed'],
        };

        const allowedStatuses = validTransitions[booking.status] || [];

        if (!allowedStatuses.includes(req.body.status)) {
          return res.status(400).json({
            success: false,
            message: 'Không thể chuyển sang trạng thái đơn đặt tour này',
          });
        }

        booking.status = req.body.status;
      }

      // Không cho phép thay đổi số khách, tổng tiền hoặc lịch khởi hành
      if (
        req.body.numberOfGuests !== undefined ||
        req.body.totalPrice !== undefined ||
        req.body.schedule !== undefined ||
        req.body.customer !== undefined ||
        req.body.bookingCode !== undefined
      ) {
        return res.status(400).json({
          success: false,
          message: 'Không được phép thay đổi thông tin đặt tour này',
        });
      }
    }


    await booking.save();

    const updatedBooking = await Booking.findById(id)
      .populate('customer', 'fullName email phone')
      .populate({
        path: 'schedule',
        populate: {
          path: 'tour',
          select: 'name code destination price',
        },
      });

    res.status(200).json({
      success: true,
      message: 'Cập nhật đơn đặt tour thành công',
      data: updatedBooking,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    res.status(500).json({
      success: false,
      message: 'Không thể cập nhật đơn đặt tour',
    });
  }
};


// @desc    Hủy đơn đặt tour và hoàn lại số chỗ
// @route   DELETE /api/bookings/:id
// @access  Admin, Staff hoặc chủ đơn
const deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID đơn đặt tour không hợp lệ',
      });
    }

    const booking = await Booking.findById(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy đơn đặt tour',
      });
    }

    // Customer chỉ được hủy đơn của chính mình
    if (
      req.user.role === 'customer' &&
      booking.customer.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: 'Bạn không có quyền hủy đơn này',
      });
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'Đơn đặt tour đã được hủy trước đó',
      });
    }

    if (booking.status === 'completed') {
      return res.status(400).json({
        success: false,
        message: 'Không thể hủy đơn đã hoàn thành',
      });
    }

    // Đổi trạng thái đơn
    booking.status = 'cancelled';
    await booking.save();

    // Hoàn lại số chỗ cho lịch khởi hành
    const updatedSchedule = await Schedule.findOneAndUpdate(
      {
        _id: booking.schedule,
        bookedSeats: { $gte: booking.numberOfGuests },
      },
      {
        $inc: {
          bookedSeats: -booking.numberOfGuests,
        },
      },
      {
        new: true,
      }
    );

    if (!updatedSchedule) {
      // Khôi phục trạng thái nếu không thể hoàn chỗ
      booking.status = 'pending';
      await booking.save();

      return res.status(500).json({
        success: false,
        message: 'Không thể hoàn lại số chỗ cho lịch khởi hành',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Hủy đơn đặt tour thành công',
      data: {
        bookingId: booking._id,
        bookingCode: booking.bookingCode,
        status: booking.status,
        numberOfGuests: booking.numberOfGuests,
        refundedSeats: booking.numberOfGuests,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Không thể hủy đơn đặt tour',
    });
  }
};

module.exports = {
  getBookings,
  getBookingById,
  createBooking,
  updateBooking,
  deleteBooking,
};
