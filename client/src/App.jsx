import { useState, useCallback } from 'react';
import { useBooks } from './hooks/useBooks';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import SearchBar from './components/SearchBar';
import FilterBar from './components/FilterBar';
import BookList from './components/BookList';
import BookForm from './components/BookForm';
import BookDetail from './components/BookDetail';
import ConfirmDialog from './components/ConfirmDialog';

function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div className="toast-container">
      <div className={`toast toast--${toast.type}`}>
        {toast.type === 'success' ? '✓' : '✕'} {toast.message}
      </div>
    </div>
  );
}

export default function App() {
  const {
    books,
    stats,
    loading,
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
    updateBook,
    toggleFavorite,
    updateRating,
    deleteBook,
    refreshBooks,
  } = useBooks();

  const [activeTab, setActiveTab] = useState('library');
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [selectedBook, setSelectedBook] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  // Handle selecting a book for detail view
  const handleSelectBook = useCallback((book) => {
    setSelectedBook(book);
  }, []);

  // Handle opening edit form
  const handleEditBook = useCallback((book) => {
    setSelectedBook(null);
    setEditingBook(book);
    setShowForm(true);
  }, []);

  // Handle form submission (create or update)
  const handleFormSubmit = useCallback(async (bookData) => {
    try {
      if (editingBook) {
        const updated = await updateBook(editingBook._id, bookData);
        // Update the selected book if it was being viewed
        if (selectedBook && selectedBook._id === editingBook._id) {
          setSelectedBook(updated);
        }
      } else {
        await createBook(bookData);
      }
      setShowForm(false);
      setEditingBook(null);
    } catch {
      // Error handled in hook
    }
  }, [editingBook, selectedBook, updateBook, createBook]);

  // Handle closing form
  const handleCloseForm = useCallback(() => {
    setShowForm(false);
    setEditingBook(null);
  }, []);

  // Handle delete initiation
  const handleDeleteInitiate = useCallback((book) => {
    setSelectedBook(null);
    setConfirmDelete(book);
  }, []);

  // Handle delete confirmation
  const handleDeleteConfirm = useCallback(async () => {
    if (confirmDelete) {
      await deleteBook(confirmDelete._id);
      setConfirmDelete(null);
    }
  }, [confirmDelete, deleteBook]);

  // Handle favorite toggle (updates selected book if open)
  const handleToggleFavorite = useCallback(async (id) => {
    const updatedBook = await toggleFavorite(id);
    if (selectedBook && selectedBook._id === id) {
      setSelectedBook(updatedBook);
    }
  }, [selectedBook, toggleFavorite]);

  // Handle rating update (updates selected book if open)
  const handleUpdateRating = useCallback(async (id, rating) => {
    const updatedBook = await updateRating(id, rating);
    if (selectedBook && selectedBook._id === id) {
      setSelectedBook(updatedBook);
    }
  }, [selectedBook, updateRating]);

  // Handle status update from detail view
  const handleUpdateStatus = useCallback(async (id, bookData) => {
    const updatedBook = await updateBook(id, bookData);
    if (selectedBook && selectedBook._id === id) {
      setSelectedBook(updatedBook);
    }
  }, [selectedBook, updateBook]);

  // Handle add new book
  const handleAddNew = useCallback(() => {
    setEditingBook(null);
    setShowForm(true);
  }, []);

  return (
    <div className="app" id="readhub-app">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="main-content">
        {activeTab === 'dashboard' ? (
          <Dashboard stats={stats} />
        ) : (
          <>
            <div className="library-header">
              <h1 className="library-header__title">
                My Library
                <span className="library-header__count">({books.length} books)</span>
              </h1>
              <SearchBar value={search} onChange={setSearch} />
            </div>

            <FilterBar
              genre={genre}
              status={status}
              sort={sort}
              onGenreChange={setGenre}
              onStatusChange={setStatus}
              onSortChange={setSort}
              onClear={clearFilters}
            />

            <BookList
              books={books}
              loading={loading}
              onToggleFavorite={handleToggleFavorite}
              onSelectBook={handleSelectBook}
            />
          </>
        )}
      </main>

      {/* Floating Action Button */}
      <button className="fab" onClick={handleAddNew} id="add-book-fab" aria-label="Add new book">
        +
      </button>

      {/* Book Form Modal */}
      {showForm && (
        <BookForm
          book={editingBook}
          onSubmit={handleFormSubmit}
          onClose={handleCloseForm}
        />
      )}

      {/* Book Detail Modal */}
      {selectedBook && (
        <BookDetail
          book={selectedBook}
          onClose={() => setSelectedBook(null)}
          onEdit={handleEditBook}
          onDelete={handleDeleteInitiate}
          onToggleFavorite={handleToggleFavorite}
          onUpdateRating={handleUpdateRating}
          onUpdateStatus={handleUpdateStatus}
        />
      )}

      {/* Confirm Delete Dialog */}
      {confirmDelete && (
        <ConfirmDialog
          title="Delete Book"
          message={`Are you sure you want to delete "${confirmDelete.title}"? This action cannot be undone.`}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setConfirmDelete(null)}
        />
      )}

      {/* Toast Notifications */}
      <Toast toast={toast} />
    </div>
  );
}
