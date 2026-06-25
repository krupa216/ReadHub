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

export default function BookCard({ book, onToggleFavorite, onSelect, index = 0 }) {
  const [imgError, setImgError] = useState(false);
  const [favAnimating, setFavAnimating] = useState(false);

  const handleFavorite = (e) => {
    e.stopPropagation();
    setFavAnimating(true);
    onToggleFavorite(book._id);
    setTimeout(() => setFavAnimating(false), 600);
  };

  return (
    <article
      className="book-card"
      id={`book-card-${book._id}`}
      onClick={() => onSelect(book)}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="book-card__cover-wrapper">
        {!imgError && book.coverImage ? (
          <img
            className="book-card__cover"
            src={book.coverImage}
            alt={`${book.title} cover`}
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <div className="book-card__cover-placeholder">📖</div>
        )}

        <span className={`book-card__status-badge book-card__status-badge--${getStatusClass(book.status)}`}>
          {book.status}
        </span>

        <button
          className={`book-card__favorite ${favAnimating ? 'book-card__favorite--active' : ''}`}
          onClick={handleFavorite}
          aria-label={book.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {book.isFavorite ? '❤️' : '🤍'}
        </button>
      </div>

      <div className="book-card__body">
        <h3 className="book-card__title" title={book.title}>{book.title}</h3>
        <p className="book-card__author" title={book.author}>{book.author}</p>
        <div className="book-card__meta">
          <span className="book-card__genre">{book.genre}</span>
          {book.rating > 0 && (
            <StarRating rating={book.rating} readonly size="sm" />
          )}
        </div>
      </div>
    </article>
  );
}
