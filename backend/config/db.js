
const mongoose = require('mongoose');

// Kết nối MongoDB Atlas
const connectDB = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGO_URI);

    console.log(
      `MongoDB đã kết nối thành công: ${connection.connection.host}`
    );
  } catch (error) {
    console.error('Lỗi kết nối MongoDB:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
