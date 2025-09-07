import React, { useState, useEffect } from 'react';
import { useUI } from '../contexts/UIContext';
import { useNavigate } from 'react-router-dom';

const SearchModal: React.FC = () => {
  const { isSearchOpen, closeSearch } = useUI();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!isSearchOpen) setQuery('');
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      navigate(`/search?q=${encodeURIComponent(trimmed)}`);
      closeSearch();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={closeSearch}
      role="dialog"
      aria-modal="true"
    >
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-lg w-11/12 max-w-md"
      >
        <h2 className="text-xl font-semibold mb-4">Search Products</h2>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type and press Enter..."
          autoFocus
          className="w-full p-3 border border-gray-300 rounded mb-4"
        />
        <div className="flex justify-end space-x-2">
          <button
            type="button"
            onClick={closeSearch}
            className="px-4 py-2 rounded border"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-primary-600 text-white rounded"
          >
            Search
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchModal;
