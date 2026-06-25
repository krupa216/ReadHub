const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
  },
  author: {
    type: String,
    required: [true, 'Author is required'],
    trim: true,
  },
  genre: {
    type: String,
    required: [true, 'Genre is required'],
    enum: [
      'Fiction',
      'Non-Fiction',
      'Sci-Fi',
      'Fantasy',
      'Mystery',
      'Romance',
      'Biography',
      'Self-Help',
      'History',
      'Technology',
    ],
  },
  status: {
    type: String,
    enum: ['Want to Read', 'Reading', 'Completed'],
    default: 'Want to Read',
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0,
  },
  isFavorite: {
    type: Boolean,
    default: false,
  },
  coverImage: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    default: '',
  },
  pageCount: {
    type: Number,
    default: 0,
  },
  publishedYear: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

// Text index for search
bookSchema.index({ title: 'text', author: 'text' });

module.exports = mongoose.model('Book', bookSchema);
