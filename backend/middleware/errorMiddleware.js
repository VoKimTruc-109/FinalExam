
const notFound = (req, res, next) => {
  const error = new Error(
    `Không tìm thấy API: ${req.originalUrl}`
  );

  res.status(404);
  next(error);
};

const errorHandler = (err, req, res, next) => {
  const statusCode =
    res.statusCode && res.statusCode !== 200
      ? res.statusCode
      : 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || 'Đã xảy ra lỗi từ máy chủ',
    stack:
      process.env.NODE_ENV === 'development'
        ? err.stack
        : undefined,
  });
};

module.exports = {
  notFound,
  errorHandler,
};
