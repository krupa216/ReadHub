import { useState, useEffect } from 'react';

const GENRES = ['Fiction', 'Non-Fiction', 'Sci-Fi', 'Fantasy', 'Mystery', 'Romance', 'Biography', 'Self-Help', 'History', 'Technology'];
const STATUSES = ['Want to Read', 'Reading', 'Completed'];

const emptyForm = {
  title: '',
  author: '',
  genre: 'Fiction',
  status: 'Want to Read',
  coverImage: '',
  description: '',
  pageCount: '',
  publishedYear: '',
};

export default function BookForm({ book, onSubmit, onClose }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  const isEditing = Boolean(book);

  useEffect(() => {
    if (book) {
      setForm({
        title: book.title || '',
        author: book.author || '',
        genre: book.genre || 'Fiction',
        status: book.status || 'Want to Read',
        coverImage: book.coverImage || '',
        description: book.description || '',
        pageCount: book.pageCount || '',
        publishedYear: book.publishedYear || '',
      });
    } else {
      setForm(emptyForm);
    }
  }, [book]);

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = 'Title is required';
    if (!form.author.trim()) newErrors.author = 'Author is required';
    if (!form.genre) newErrors.genre = 'Genre is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const bookData = {
      ...form,
      pageCount: form.pageCount ? Number(form.pageCount) : 0,
      publishedYear: form.publishedYear ? Number(form.publishedYear) : 0,
    };

    onSubmit(bookData);
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick} id="book-form-modal">
      <div className="modal">
        <div className="modal__header">
          <h2 className="modal__title">{isEditing ? 'Edit Book' : 'Add New Book'}</h2>
          <button className="modal__close" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <form className="modal__body" onSubmit={handleSubmit}>
          <div className="form__group">
            <label className="form__label" htmlFor="form-title">Title *</label>
            <input
              id="form-title"
              className="form__input"
              name="title"
              type="text"
              placeholder="Enter book title"
              value={form.title}
              onChange={handleChange}
            />
            {errors.title && <span className="form__error">{errors.title}</span>}
          </div>

          <div className="form__group">
            <label className="form__label" htmlFor="form-author">Author *</label>
            <input
              id="form-author"
              className="form__input"
              name="author"
              type="text"
              placeholder="Enter author name"
              value={form.author}
              onChange={handleChange}
            />
            {errors.author && <span className="form__error">{errors.author}</span>}
          </div>

          <div className="form__row">
            <div className="form__group">
              <label className="form__label" htmlFor="form-genre">Genre *</label>
              <select
                id="form-genre"
                className="form__select"
                name="genre"
                value={form.genre}
                onChange={handleChange}
              >
                {GENRES.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>

            <div className="form__group">
              <label className="form__label" htmlFor="form-status">Reading Status</label>
              <select
                id="form-status"
                className="form__select"
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form__row">
            <div className="form__group">
              <label className="form__label" htmlFor="form-pages">Page Count</label>
              <input
                id="form-pages"
                className="form__input"
                name="pageCount"
                type="number"
                placeholder="e.g. 320"
                value={form.pageCount}
                onChange={handleChange}
                min="0"
              />
            </div>

            <div className="form__group">
              <label className="form__label" htmlFor="form-year">Published Year</label>
              <input
                id="form-year"
                className="form__input"
                name="publishedYear"
                type="number"
                placeholder="e.g. 2024"
                value={form.publishedYear}
                onChange={handleChange}
                min="0"
              />
            </div>
          </div>

          <div className="form__group">
            <label className="form__label" htmlFor="form-cover">Cover Image URL</label>
            <input
              id="form-cover"
              className="form__input"
              name="coverImage"
              type="url"
              placeholder="https://example.com/cover.jpg"
              value={form.coverImage}
              onChange={handleChange}
            />
          </div>

          <div className="form__group">
            <label className="form__label" htmlFor="form-desc">Description</label>
            <textarea
              id="form-desc"
              className="form__textarea"
              name="description"
              placeholder="Enter book description..."
              value={form.description}
              onChange={handleChange}
              rows={4}
            />
          </div>

          <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
            <button type="submit" className="btn btn--primary btn--full" id="form-submit">
              {isEditing ? '💾 Save Changes' : '➕ Add Book'}
            </button>
            <button type="button" className="btn btn--secondary" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
