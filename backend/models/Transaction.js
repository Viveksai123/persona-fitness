const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true,
    minlength: 3,
  },
  amount: {
    type: Number,
    required: [true, 'Please add an amount'],
    min: [-1000000, 'Amount too small'],
    max: [1000000, 'Amount too large'],
  },
  date: {
    type: Date,
    required: [true, 'Please add a date'],
    default: Date.now,
  },
  category: {
    type: String,
    required: true,
    enum: ['Food', 'Transport', 'Rent', 'Salary', 'Entertainment', 'Others'],
  },
}, { timestamps: true });

module.exports = mongoose.model('Transaction', TransactionSchema);
