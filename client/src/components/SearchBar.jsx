import { useEffect, useRef } from 'react';

export default function SearchBar({ value, onChange }) {
  const inputRef = useRef(null);

  useEffect(() => {
    function handleKeyDown(e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="search-bar" id="search-bar">
      <input
        ref={inputRef}
        id="search-input"
        className="search-bar__input"
        type="text"
        placeholder="Search by title or author... (Ctrl+K)"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <span className="search-bar__icon">🔍</span>
      {value && (
        <button
          className="search-bar__clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
}
