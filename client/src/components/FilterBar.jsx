const GENRES = ['All', 'Fiction', 'Non-Fiction', 'Sci-Fi', 'Fantasy', 'Mystery', 'Romance', 'Biography', 'Self-Help', 'History', 'Technology'];
const STATUSES = ['All', 'Want to Read', 'Reading', 'Completed'];
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'title', label: 'Title A-Z' },
  { value: 'author', label: 'Author A-Z' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'year', label: 'Year Published' },
];

export default function FilterBar({ genre, status, sort, onGenreChange, onStatusChange, onSortChange, onClear }) {
  const hasActiveFilters = genre !== 'All' || status !== 'All' || sort !== 'newest';

  return (
    <div className="filter-bar" id="filter-bar">
      <div className="filter-bar__group">
        <span className="filter-bar__label">Genre</span>
        <select
          id="filter-genre"
          className="filter-bar__select"
          value={genre}
          onChange={(e) => onGenreChange(e.target.value)}
        >
          {GENRES.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
      </div>

      <div className="filter-bar__group">
        <span className="filter-bar__label">Status</span>
        <div className="filter-pills">
          {STATUSES.map((s) => (
            <button
              key={s}
              className={`filter-pill ${status === s ? 'filter-pill--active' : ''}`}
              onClick={() => onStatusChange(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-bar__group">
        <span className="filter-bar__label">Sort</span>
        <select
          id="filter-sort"
          className="filter-bar__select"
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {hasActiveFilters && (
        <button className="filter-bar__clear" onClick={onClear}>
          ✕ Clear Filters
        </button>
      )}
    </div>
  );
}
