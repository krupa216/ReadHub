import { useState, useEffect, useCallback } from 'react';
import * as api from '../api/bookApi';

export function useBooks() {
  const [books, setBooks] = useState([]);
  const [stats, setStats] = useState({ total: 0, favorites: 0, reading: 0, completed: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);

  // Filters
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('All');
  const [status, setStatus] = useState('All');
  const [sort, setSort] = useState('newest');

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  // Fetch books with current filters
  const loadBooks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.fetchBooks({ search, genre, status, sort });
      setBooks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [search, genre, status, sort]);

  // Fetch stats
  const loadStats = useCallback(async () => {
    try {
      const data = await api.fetchStats();
      setStats(data);
    } catch (err) {
      console.error('Failed to load stats:', err);
    }
  }, []);

  // Load books when filters change
  useEffect(() => {
    loadBooks();
  }, [loadBooks]);

  // Load stats on mount + when books change
  useEffect(() => {
    loadStats();
  }, [books.length, loadStats]);

  // Create book
  const createBook = useCallback(async (bookData) => {
    try {
      const newBook = await api.createBook(bookData);
      setBooks(prev => [newBook, ...prev]);
      showToast('Book added successfully!');
      return newBook;
    } catch (err) {
      showToast(err.message, 'error');
      throw err;
    }
  }, [showToast]);

  // Update book
  const updateBookHandler = useCallback(async (id, bookData) => {
    try {
      const updatedBook = await api.updateBook(id, bookData);
      setBooks(prev => prev.map(b => (b._id === id ? updatedBook : b)));
      showToast('Book updated successfully!');
      return updatedBook;
    } catch (err) {
      showToast(err.message, 'error');
      throw err;
    }
  }, [showToast]);

  // Toggle favorite
  const toggleFavorite = useCallback(async (id) => {
    try {
      const updatedBook = await api.toggleFavorite(id);
      setBooks(prev => prev.map(b => (b._id === id ? updatedBook : b)));
      showToast(updatedBook.isFavorite ? 'Added to favorites!' : 'Removed from favorites');
      return updatedBook;
    } catch (err) {
      showToast(err.message, 'error');
    }
  }, [showToast]);

  // Update rating
  const updateRating = useCallback(async (id, rating) => {
    try {
      const updatedBook = await api.updateRating(id, rating);
      setBooks(prev => prev.map(b => (b._id === id ? updatedBook : b)));
      showToast(`Rated ${rating} stars`);
      return updatedBook;
    } catch (err) {
      showToast(err.message, 'error');
    }
  }, [showToast]);

  // Delete book
  const deleteBookHandler = useCallback(async (id) => {
    try {
      await api.deleteBook(id);
      setBooks(prev => prev.filter(b => b._id !== id));
      showToast('Book deleted');
      return true;
    } catch (err) {
      showToast(err.message, 'error');
      return false;
    }
  }, [showToast]);

  // Clear all filters
  const clearFilters = useCallback(() => {
    setSearch('');
    setGenre('All');
    setStatus('All');
    setSort('newest');
  }, []);

  return {
    books,
    stats,
    loading,
    error,
    toast,
    search,
    genre,
    status,
    sort,
    setSearch,
    setGenre,
    setStatus,
    setSort,
    clearFilters,
    createBook,
    updateBook: updateBookHandler,
    toggleFavorite,
    updateRating,
    deleteBook: deleteBookHandler,
    refreshBooks: loadBooks,
    refreshStats: loadStats,
  };
}
