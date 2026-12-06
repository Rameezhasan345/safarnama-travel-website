import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Heart, RotateCcw } from 'lucide-react';
import { destinations, categories } from '../data/destinationsData';
import DestinationCard from '../components/DestinationCard';

export default function Destinations({ favorites, onToggleFavorite }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [maxPrice, setMaxPrice] = useState(1500);
  const [sortBy, setSortBy] = useState('recommended');
  const [showSavedOnly, setShowSavedOnly] = useState(searchParams.get('saved') === 'true');

  useEffect(() => {
    const q = searchParams.get('q');
    const cat = searchParams.get('category');
    const saved = searchParams.get('saved');
    if (q !== null) setSearchQuery(q);
    if (cat && categories.includes(cat)) setSelectedCategory(cat);
    setShowSavedOnly(saved === 'true');
  }, [searchParams]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setMaxPrice(1500);
    setSortBy('recommended');
    setShowSavedOnly(false);
    setSearchParams({});
  };

  const filteredDestinations = destinations
    .filter((dest) => {
      const matchesSearch =
        dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || dest.category === selectedCategory;
      const matchesPrice = dest.price <= maxPrice;
      const matchesSaved = !showSavedOnly || favorites.includes(dest.id);
      return matchesSearch && matchesCategory && matchesPrice && matchesSaved;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page Header */}
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-700">
          Explore the World
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
          All Travel Destinations
        </h1>
        <p className="text-slate-600 mt-2 max-w-2xl text-sm sm:text-base">
          Filter by landscape, budget, or saved wishlist items to find your next curated adventure.
        </p>
      </div>

      {/* Filter & Search Control Bar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm mb-8 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Search Input */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search destination or country..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/15"
            />
          </div>

          {/* Max Budget Slider */}
          <div className="md:col-span-4 px-2">
            <div className="flex justify-between text-xs font-medium text-slate-600 mb-1.5">
              <span>Max Budget per Person</span>
              <span className="font-bold text-brand-700">${maxPrice}</span>
            </div>
            <input
              type="range"
              min="400"
              max="1500"
              step="50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-brand-700 cursor-pointer"
            />
          </div>

          {/* Sort Dropdown */}
          <div className="md:col-span-3 flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-brand-600"
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Category Pills & Wishlist Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  selectedCategory === category
                    ? 'bg-brand-700 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowSavedOnly(!showSavedOnly)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                showSavedOnly
                  ? 'bg-rose-50 border-rose-200 text-rose-600'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${showSavedOnly ? 'fill-rose-500 text-rose-500' : ''}`} />
              <span>Saved Only ({favorites.length})</span>
            </button>

            {(searchQuery || selectedCategory !== 'All' || maxPrice < 1500 || showSavedOnly) && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium text-slate-500 hover:text-slate-800 hover:bg-slate-100"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6 text-sm text-slate-500">
        Showing <span className="font-semibold text-slate-900">{filteredDestinations.length}</span>{' '}
        {filteredDestinations.length === 1 ? 'destination' : 'destinations'}
      </div>

      {/* Destination Cards Grid or Empty State */}
      {filteredDestinations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map((dest) => (
            <DestinationCard
              key={dest.id}
              destination={dest}
              isFavorite={favorites.includes(dest.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-lg mx-auto my-8">
          <h3 className="font-serif text-xl font-bold text-slate-900 mb-2">
            No matching journeys found
          </h3>
          <p className="text-sm text-slate-600 mb-6">
            Try adjusting your search keywords, increasing the maximum budget slider, or clearing your filters.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="px-5 py-2.5 rounded-xl bg-brand-700 text-white text-sm font-semibold hover:bg-brand-800 transition-colors"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
}
