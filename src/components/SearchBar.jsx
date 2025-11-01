import React, { useState } from 'react';

const SearchBar = ({ onSearch, onSearchTypeChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchType, setSearchType] = useState('ingredient');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm.trim(), searchType);
    }
  };

  const handleTypeChange = (type) => {
    setSearchType(type);
    onSearchTypeChange(type);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex gap-4 mb-4">
        <button
          onClick={() => handleTypeChange('ingredient')}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
            searchType === 'ingredient'
              ? 'bg-orange-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          By Ingredient
        </button>
        <button
          onClick={() => handleTypeChange('name')}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
            searchType === 'name'
              ? 'bg-orange-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          By Recipe Name
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={
            searchType === 'ingredient'
              ? 'Enter ingredient (e.g., chicken, tomato)...'
              : 'Enter recipe name (e.g., pasta, curry)...'
          }
          className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
        />
        <button
          type="submit"
          className="px-6 py-3 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600 transition-colors"
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchBar;