const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema({
  tenThucPham: String,
  gia: Number,
  donVi: String,
  danhMuc: String,
});

module.exports = mongoose.model('Food', foodSchema);
