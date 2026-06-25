const express = require('express');
const router = express.Router();
const Book = require('../models/Book');

// GET /api/books/stats — Dashboard statistics
router.get('/stats', async (req, res) => {
  try {
    const [total, favorites, reading, completed] = await Promise.all([
      Book.countDocuments(),
      Book.countDocuments({ isFavorite: true }),
      Book.countDocuments({ status: 'Reading' }),
      Book.countDocuments({ status: 'Completed' }),
    ]);
    res.json({ total, favorites, reading, completed });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/books — Get all books (with search, filter, sort)
router.get('/', async (req, res) => {
  try {
    const { search, genre, status, sort, favorite } = req.query;
    let query = {};

    // Search by title or author
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { author: { $regex: search, $options: 'i' } },
      ];
    }

    // Filter by genre
    if (genre && genre !== 'All') {
      query.genre = genre;
    }

    // Filter by status
    if (status && status !== 'All') {
      query.status = status;
    }

    // Filter favorites only
    if (favorite === 'true') {
      query.isFavorite = true;
    }

    // Sort options
    let sortOption = { createdAt: -1 }; // default: newest first
    if (sort === 'title') sortOption = { title: 1 };
    else if (sort === 'author') sortOption = { author: 1 };
    else if (sort === 'rating') sortOption = { rating: -1 };
    else if (sort === 'year') sortOption = { publishedYear: -1 };

    const books = await Book.find(query).sort(sortOption);
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/books/:id — Get single book
router.get('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/books — Create new book
router.post('/', async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json(book);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT /api/books/:id — Update book
router.put('/:id', async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.json(book);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PATCH /api/books/:id/favorite — Toggle favorite
router.patch('/:id/favorite', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    book.isFavorite = !book.isFavorite;
    await book.save();
    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PATCH /api/books/:id/rating — Update rating
router.patch('/:id/rating', async (req, res) => {
  try {
    const { rating } = req.body;
    if (rating < 0 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 0 and 5' });
    }
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { rating },
      { new: true, runValidators: true }
    );
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE /api/books/:id — Delete book
router.delete('/:id', async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.json({ message: 'Book deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
