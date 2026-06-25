import { useState } from 'react';
import StarRating from './StarRating';

function getStatusClass(status) {
  switch (status) {
    case 'Want to Read': return 'want';
    case 'Reading': return 'reading';
    case 'Completed': return 'completed';
    default: return 'want';
  }
}

export default function BookDetail({ book, onClose, onEdit, onDelete, onToggleFavorite, onUpdateRating, onUpdateStatus }) {
  const [imgError, setImgError] = useState(false);

  if (!book) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  const handleStatusChange = (e) => {
    onUpdateStatus(book._id, { ...book, status: e.target.value });
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick} id="book-detail-modal">
      <div className="modal modal--large">
        <div className="modal__header">
          <h2 className="modal__title">Book Details</h2>
          <button className="modal__close" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className="modal__body">
          <div className="book-detail">
            <div className="book-detail__top">
              {!imgError && book.coverImage ? (
                <img
                  className="book-detail__cover"
                  src={book.coverImage}
                  alt={`${book.title} cover`}
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="book-detail__cover-placeholder">📖</div>
              )}

              <div className="book-detail__info">
                <h3 className="book-detail__title">{book.title}</h3>
                <p className="book-detail__author">by {book.author}</p>

                <div className="book-detail__badges">
                  <span className="book-detail__badge book-detail__badge--genre">{book.genre}</span>
                  {book.publishedYear > 0 && (
                    <span className="book-detail__badge book-detail__badge--year">{book.publishedYear}</span>
                  )}
                  {book.pageCount > 0 && (
                    <span className="book-detail__badge book-detail__badge--pages">{book.pageCount} pages</span>
                  )}
                </div>

                <div className="book-detail__rating-section">
                  <div className="book-detail__rating-label">Your Rating</div>
                  <StarRating
                    rating={book.rating}
                    onRate={(rating) => onUpdateRating(book._id, rating)}
                  />
                </div>

                <div className="book-detail__status-section">
                  <div className="book-detail__rating-label">Reading Status</div>
                  <select
                    className="book-detail__status-select"
                    value={book.status}
                    onChange={handleStatusChange}
                  >
                    <option value="Want to Read">📘 Want to Read</option>
                    <option value="Reading">📖 Reading</option>
                    <option value="Completed">✅ Completed</option>
                  </select>
                </div>

                <button
                  className="btn btn--sm"
                  onClick={() => onToggleFavorite(book._id)}
                  style={{
                    background: book.isFavorite ? 'rgba(239, 68, 68, 0.15)' : 'rgba(255,255,255,0.06)',
                    color: book.isFavorite ? '#ef4444' : 'var(--text-secondary)',
                    border: `1px solid ${book.isFavorite ? 'rgba(239,68,68,0.3)' : 'var(--border-subtle)'}`,
                    alignSelf: 'flex-start'
                  }}
                >
                  {book.isFavorite ? '❤️ Favorited' : '🤍 Add to Favorites'}
                </button>
              </div>
            </div>

            {book.description && (
              <div className="book-detail__description">
                <div className="book-detail__desc-label">Description</div>
                <p className="book-detail__desc-text">{book.description}</p>
              </div>
            )}

            <div className="book-detail__actions">
              <button className="btn btn--secondary" onClick={() => onEdit(book)} id="detail-edit-btn">
                ✏️ Edit
              </button>
              <button className="btn btn--danger" onClick={() => onDelete(book)} id="detail-delete-btn">
                🗑️ Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
