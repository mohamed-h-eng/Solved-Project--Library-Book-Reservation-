// use timestamps instead of adddedAt key (following best practice)
// store mongoose model in a variable to make code readable, clean
const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  author: {
    type: String,
    required: true,
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
  // addedAt: {
  //   type: Date,
  //   default: Date.now(),
  // },
},{timestamps:true});

const Book = mongoose.model("Book", bookSchema);
module.exports = Book;
