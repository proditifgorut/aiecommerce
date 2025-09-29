import React, { useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';

interface FilterPanelProps {
  isVisible: boolean;
  onClose: () => void;
  onFiltersChange: (filters: FilterState) => void;
}

export interface FilterState {
  search: string;
  category: string;
  country: string;
  minCommission: number;
  maxCommission: number;
  sortBy: string;
}

const categories = [
  'All Categories',
  'Health & Wellness',
  'Technology',
  'Fashion',
  'Home & Garden',
  'Sports & Fitness',
  'Beauty',
  'Travel',
  'Food & Beverage',
];

const countries = [
  'All Countries',
  'United States',
  'United Kingdom',
  'Canada',
  'Australia',
  'Germany',
  'France',
  'Japan',
  'Singapore',
];

const sortOptions = [
  { value: 'commission_desc', label: 'Highest Commission' },
  { value: 'commission_asc', label: 'Lowest Commission' },
  { value: 'orders_desc', label: 'Most Orders' },
  { value: 'clicks_desc', label: 'Most Clicks' },
  { value: 'newest', label: 'Newest' },
];

export const FilterPanel: React.FC<FilterPanelProps> = ({ 
  isVisible, 
  onClose, 
  onFiltersChange 
}) => {
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    category: 'All Categories',
    country: 'All Countries',
    minCommission: 0,
    maxCommission: 100,
    sortBy: 'commission_desc',
  });

  const handleFilterChange = (key: keyof FilterState, value: string | number) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  if (!isVisible) return null;

  return (
    <div className="w-80 bg-slate-800 border-l border-slate-700 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-700">
        <div className="flex items-center space-x-2">
          <SlidersHorizontal className="w-5 h-5 text-primary-400" />
          <h3 className="font-medium text-white">Filters</h3>
        </div>
        <button
          onClick={onClose}
          className="p-1 hover:bg-slate-700 rounded-lg transition-colors"
        >
          <X className="w-4 h-4 text-slate-400" />
        </button>
      </div>

      {/* Filter Content */}
      <div className="flex-1 p-4 space-y-6 overflow-y-auto">
        {/* Search */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Search Products
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Product name"
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-primary-500"
            />
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Category
          </label>
          <select
            value={filters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
            className="w-full p-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-primary-500"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Country */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Country
          </label>
          <select
            value={filters.country}
            onChange={(e) => handleFilterChange('country', e.target.value)}
            className="w-full p-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-primary-500"
          >
            {countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>

        {/* Commission Range */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Commission Range (%)
          </label>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <input
                type="number"
                placeholder="Min"
                value={filters.minCommission}
                onChange={(e) => handleFilterChange('minCommission', Number(e.target.value))}
                className="flex-1 p-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-primary-500"
              />
              <span className="text-slate-400">-</span>
              <input
                type="number"
                placeholder="Max"
                value={filters.maxCommission}
                onChange={(e) => handleFilterChange('maxCommission', Number(e.target.value))}
                className="flex-1 p-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-primary-500"
              />
            </div>
            <div className="relative">
              <input
                type="range"
                min="0"
                max="100"
                value={filters.maxCommission}
                onChange={(e) => handleFilterChange('maxCommission', Number(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #0ea5ff 0%, #0ea5ff ${filters.maxCommission}%, #475569 ${filters.maxCommission}%, #475569 100%)`
                }}
              />
            </div>
          </div>
        </div>

        {/* Sort By */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Sort By
          </label>
          <select
            value={filters.sortBy}
            onChange={(e) => handleFilterChange('sortBy', e.target.value)}
            className="w-full p-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-primary-500"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Reset Filters */}
      <div className="p-4 border-t border-slate-700">
        <button
          onClick={() => {
            const resetFilters: FilterState = {
              search: '',
              category: 'All Categories',
              country: 'All Countries',
              minCommission: 0,
              maxCommission: 100,
              sortBy: 'commission_desc',
            };
            setFilters(resetFilters);
            onFiltersChange(resetFilters);
          }}
          className="w-full py-2 px-4 text-sm text-slate-400 hover:text-white border border-slate-600 hover:border-slate-500 rounded-lg transition-colors"
        >
          Reset Filters
        </button>
      </div>
    </div>
  );
};
