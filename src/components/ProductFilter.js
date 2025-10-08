// ===== src/components/ProductFilter.js (Child Component) - Fixed =====
import React from 'react';
import PropTypes from 'prop-types';
import { Filter, ChevronDown } from 'lucide-react';

const ProductFilter = ({
  categories = [], // default empty array
  selectedCategory,
  onFilterChange,
  products = [] // default empty array
}) => {
  const getProductCountByCategory = (category) => {
    if (!products || products.length === 0) return 0;
    if (category === 'All') {
      return products.length;
    }
    return products.filter((p) => p.category === category).length;
  };

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-white p-4 rounded-lg shadow-md">
      <div className="flex items-center gap-2">
        <Filter className="h-5 w-5 text-pink-500" />
        <span className="text-gray-700 font-medium">Filter by Category:</span>
      </div>
      
      {/* Category Buttons - Desktop/Tablet */}
      <div className="hidden sm:flex flex-wrap gap-2">
        {(categories ?? []).map((category) => (
          <button
            key={category}
            onClick={() => onFilterChange(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-pink-400 to-pink-500 text-white shadow-md transform scale-105'
                : 'bg-pink-50 text-pink-600 hover:bg-pink-100 hover:text-pink-700 hover:shadow-sm'
            }`}
          >
            {category}
            <span
              className={`ml-1 text-xs ${
                selectedCategory === category ? 'text-pink-100' : 'text-pink-400'
              }`}
            >
              ({getProductCountByCategory(category)})
            </span>
          </button>
        ))}
      </div>

      {/* Dropdown for Mobile */}
      <div className="relative sm:hidden w-full">
        <select
          value={selectedCategory}
          onChange={(e) => onFilterChange(e.target.value)}
          className="appearance-none w-full bg-white border-2 border-pink-200 rounded-lg px-4 py-2 pr-10 focus:border-pink-400 focus:outline-none transition-colors duration-300 cursor-pointer"
        >
          {(categories ?? []).map((category) => (
            <option key={category} value={category}>
              {category} ({getProductCountByCategory(category)} items)
            </option>
          ))}
        </select>
        
        <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
      </div>

      {/* Clear Filter Button */}
      {selectedCategory !== 'All' && (
        <button
          onClick={() => onFilterChange('All')}
          className="text-pink-500 hover:text-pink-600 text-sm font-medium transition-colors duration-300 underline hover:no-underline px-2 py-1 rounded hover:bg-pink-50"
        >
          Clear Filter
        </button>
      )}

      {/* Results Count */}
      <div className="text-sm text-gray-500 bg-pink-50 px-3 py-1 rounded-full">
        {selectedCategory === 'All' ? (
          <span>📦 Showing all {products.length} products</span>
        ) : (
          <span>
            🔍 {getProductCountByCategory(selectedCategory)} products in "{selectedCategory}"
          </span>
        )}
      </div>
    </div>
  );
};

ProductFilter.propTypes = {
  categories: PropTypes.arrayOf(PropTypes.string),
  selectedCategory: PropTypes.string.isRequired,
  onFilterChange: PropTypes.func.isRequired,
  products: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      category: PropTypes.string.isRequired
    })
  )
};

export default ProductFilter;
