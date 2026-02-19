"use client";

import { useState } from "react";

interface SearchFilterProps {
  onSearch?: (term: string) => void;
  onFilterChange: (filters: {
    searchTerm: string;
    sortBy: string;
    favoriteOnly: boolean;
  }) => void;
}

export default function SearchFilter({
  onFilterChange,
}: SearchFilterProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [favoriteOnly, setFavoriteOnly] = useState(false);

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    onFilterChange({ searchTerm: value, sortBy, favoriteOnly });
  };

  const handleSortChange = (value: string) => {
    setSortBy(value);
    onFilterChange({ searchTerm, sortBy: value, favoriteOnly });
  };

  const handleFavoriteToggle = () => {
    const newValue = !favoriteOnly;
    setFavoriteOnly(newValue);
    onFilterChange({ searchTerm, sortBy, favoriteOnly: newValue });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search */}
        <div>
          <label htmlFor="search" className="block text-sm font-medium text-gray-700">
            🔍 Search Schemes
          </label>
          <input
            type="text"
            id="search"
            placeholder="Search by name or keyword..."
            value={searchTerm}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          />
        </div>

        {/* Sort */}
        <div>
          <label htmlFor="sort" className="block text-sm font-medium text-gray-700">
            📊 Sort By
          </label>
          <select
            id="sort"
            value={sortBy}
            onChange={(e) => handleSortChange(e.target.value)}
            className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          >
            <option value="name">Scheme Name</option>
            <option value="sector">Sector (Gov → Private)</option>
            <option value="processingTime">Processing Time</option>
          </select>
        </div>

        {/* Favorites */}
        <div className="flex items-end">
          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={favoriteOnly}
              onChange={handleFavoriteToggle}
              className="w-4 h-4"
            />
            <span className="ml-2 text-sm font-medium text-gray-700">❤️ Favorites Only</span>
          </label>
        </div>
      </div>
    </div>
  );
}
