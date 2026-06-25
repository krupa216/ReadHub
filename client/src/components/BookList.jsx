import BookCard from './BookCard';

export default function BookList({ books, loading, onToggleFavorite, onSelectBook }) {
  if (loading) {
    return (
      <div className="book-grid" id="book-grid">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="skeleton-card">
            <div className="skeleton skeleton-card__cover"></div>
            <div className="skeleton-card__body">
              <div className="skeleton skeleton-card__title"></div>
              <div className="skeleton skeleton-card__author"></div>
              <div className="skeleton skeleton-card__meta"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!books || books.length === 0) {
    return (
      <div className="empty-state" id="empty-state">
        <div className="empty-state__icon">📚</div>
        <h2 className="empty-state__title">No books found</h2>
        <p className="empty-state__text">
          Try adjusting your search or filters, or add a new book to your collection.
        </p>
      </div>
    );
  }

  return (
    <div className="book-grid" id="book-grid">
      {books.map((book, index) => (
        <BookCard
          key={book._id}
          book={book}
          index={index}
          onToggleFavorite={onToggleFavorite}
          onSelect={onSelectBook}
        />
      ))}
    </div>
  );
}
