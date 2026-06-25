import { useState } from 'react';

export default function StarRating({ rating = 0, onRate, readonly = false, size = 'md' }) {
  const [hovered, setHovered] = useState(0);

  const sizeClass = size === 'sm' ? 'book-card__star' : 'star-rating__star';

  if (readonly) {
    return (
      <div className={size === 'sm' ? 'book-card__rating' : 'star-rating'}>
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={`${sizeClass} ${star <= rating ? `${sizeClass}--filled` : ''}`}
          >
            ★
          </span>
        ))}
      </div>
    );
  }

  return (
    <div
      className="star-rating"
      onMouseLeave={() => setHovered(0)}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          className={`star-rating__star ${
            star <= (hovered || rating) ? 'star-rating__star--filled' : ''
          } ${star <= hovered && star > rating ? 'star-rating__star--hovered' : ''}`}
          onMouseEnter={() => setHovered(star)}
          onClick={() => onRate && onRate(star)}
          aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
        >
          ★
        </button>
      ))}
    </div>
  );
}
