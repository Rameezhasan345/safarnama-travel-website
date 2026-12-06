import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShieldCheck, Compass, Sparkles, ArrowRight, Quote } from 'lucide-react';
import { destinations, testimonials } from '../data/destinationsData';
import DestinationCard from '../components/DestinationCard';

export default function Home({ favorites, onToggleFavorite }) {
  const [heroSearch, setHeroSearch] = useState('');
  const navigate = useNavigate();

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const query = heroSearch.trim();
    navigate(query ? `/destinations?q=${encodeURIComponent(query)}` : '/destinations');
  };

  const featuredDestinations = destinations.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1800&q=85"
          alt="Mountain landscape"
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-slate-900/30" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/20 border border-brand-400/30 text-brand-200 text-xs font-semibold uppercase tracking-wider mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              Your Story Begins Beyond the Horizon
            </span>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Write Your Own <span className="text-brand-400 italic">Safarnama</span> Across the World
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-8">
              From the towering peaks of Hunza and Skardu to the cliffside sunsets of Santorini and Kyoto—discover handcrafted journeys tailored for unforgettable memories.
            </p>

            {/* Quick Search Bar */}
            <form
              onSubmit={handleQuickSearch}
              className="bg-white p-2 rounded-2xl shadow-2xl flex flex-col sm:flex-row gap-2 max-w-xl"
            >
              <div className="flex items-center gap-2.5 px-3.5 py-2.5 flex-1 text-slate-800">
                <Search className="w-5 h-5 text-brand-600 shrink-0" />
                <input
                  type="text"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder="Where do you want to go? (e.g., Hunza, Kyoto, Coastal)"
                  className="w-full text-sm bg-transparent focus:outline-none placeholder:text-slate-400"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold text-sm transition-colors shrink-0"
              >
                Search Trips
              </button>
            </form>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/15 max-w-lg">
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-white">8+</p>
                <p className="text-xs text-slate-300 mt-0.5">Curated Regions</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-white">4.9★</p>
                <p className="text-xs text-slate-300 mt-0.5">Traveler Rating</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-white">100%</p>
                <p className="text-xs text-slate-300 mt-0.5">Flexible Plans</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Travel With Safarnama */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center mb-4">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-bold text-slate-900 mb-2">Handcrafted Itineraries</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every day-by-day route is balanced between iconic landmarks, local hidden gems, and unhurried exploration.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-bold text-slate-900 mb-2">Transparent Pricing</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Instant cost calculation based on group size and package tier with zero hidden booking surcharges.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-bold text-slate-900 mb-2">Local Expert Guides</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Travel alongside seasoned regional hosts who bring history, culture, and mountain trails to life.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-700">
              Editor's Picks
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
              Featured Journeys
            </h2>
          </div>
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-800"
          >
            <span>Explore all {destinations.length} destinations</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredDestinations.map((dest) => (
            <DestinationCard
              key={dest.id}
              destination={dest}
              isFavorite={favorites.includes(dest.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      </section>

      {/* Traveler Stories / Testimonials */}
      <section className="bg-brand-900 text-white py-16 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-300">
              Traveler Chronicles
            </span>
            <h2 className="font-serif text-3xl font-bold mt-2">
              Stories From Fellow Explorers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((item) => (
              <div
                key={item.id}
                className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-8 h-8 text-brand-300 mb-4 opacity-80" />
                  <p className="text-sm text-slate-100 leading-relaxed mb-6">
                    "{item.quote}"
                  </p>
                </div>
                <div className="border-t border-white/10 pt-4">
                  <p className="font-semibold text-white text-sm">{item.name}</p>
                  <p className="text-xs text-brand-200">
                    {item.location} • {item.trip}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
