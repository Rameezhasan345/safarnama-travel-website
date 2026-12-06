import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  Clock,
  Star,
  Calendar,
  Mountain,
  Heart,
  CheckCircle2,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { destinations } from '../data/destinationsData';

export default function DestinationDetails({ favorites, onToggleFavorite }) {
  const { id } = useParams();
  const destination = destinations.find((d) => d.id === id);

  const [activeImage, setActiveImage] = useState(0);
  const [openDay, setOpenDay] = useState(0);

  if (!destination) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h2 className="font-serif text-3xl font-bold text-slate-900 mb-3">Destination Not Found</h2>
        <p className="text-slate-600 mb-6">
          We couldn't find the travel package you were looking for.
        </p>
        <Link
          to="/destinations"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-700 text-white font-semibold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Destinations
        </Link>
      </div>
    );
  }

  const isFavorite = favorites.includes(destination.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb Back Link */}
      <Link
        to="/destinations"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-brand-700 mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Destinations</span>
      </Link>

      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2.5 text-xs font-semibold text-brand-700 uppercase tracking-wider mb-1">
            <span>{destination.category}</span>
            <span>•</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              {destination.region}
            </span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
            {destination.name}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onToggleFavorite(destination.id)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
              isFavorite
                ? 'bg-rose-50 border-rose-200 text-rose-600'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
            <span>{isFavorite ? 'Saved to Wishlist' : 'Save to Wishlist'}</span>
          </button>
        </div>
      </div>

      {/* Interactive Image Gallery */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-10">
        <div className="lg:col-span-9 rounded-2xl overflow-hidden h-72 sm:h-[440px] bg-slate-200 shadow-sm">
          <img
            src={destination.gallery[activeImage] || destination.image}
            alt={destination.name}
            className="w-full h-full object-cover transition-all duration-300"
          />
        </div>
        <div className="lg:col-span-3 flex lg:flex-col gap-3">
          {destination.gallery.map((imgUrl, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveImage(idx)}
              className={`relative rounded-xl overflow-hidden h-20 sm:h-28 lg:h-1/3 flex-1 border-2 transition-all ${
                activeImage === idx
                  ? 'border-brand-600 ring-2 ring-brand-600/30'
                  : 'border-transparent opacity-75 hover:opacity-100'
              }`}
            >
              <img src={imgUrl} alt={`Preview ${idx + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* Main Content & Sticky Booking Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Details Column */}
        <div className="lg:col-span-8 space-y-8">
          {/* Quick Specs Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-white p-5 rounded-2xl border border-slate-200/80">
            <div>
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-brand-600" /> Duration
              </span>
              <p className="text-sm font-semibold text-slate-900 mt-1">{destination.duration}</p>
            </div>
            <div>
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <Mountain className="w-3.5 h-3.5 text-brand-600" /> Pace
              </span>
              <p className="text-sm font-semibold text-slate-900 mt-1">{destination.difficulty}</p>
            </div>
            <div>
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-brand-600" /> Best Season
              </span>
              <p className="text-sm font-semibold text-slate-900 mt-1">{destination.bestSeason}</p>
            </div>
            <div>
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-amber-500" /> Rating
              </span>
              <p className="text-sm font-semibold text-slate-900 mt-1">
                {destination.rating} ({destination.reviewsCount} reviews)
              </p>
            </div>
          </div>

          {/* Overview */}
          <div>
            <h2 className="font-serif text-2xl font-bold text-slate-900 mb-3">Journey Overview</h2>
            <p className="text-slate-600 leading-relaxed">{destination.description}</p>
          </div>

          {/* Highlights */}
          <div>
            <h2 className="font-serif text-2xl font-bold text-slate-900 mb-4">Trip Highlights</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {destination.highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 bg-white p-3.5 rounded-xl border border-slate-200/70"
                >
                  <CheckCircle2 className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Day-by-Day Itinerary Accordion */}
          <div>
            <h2 className="font-serif text-2xl font-bold text-slate-900 mb-4">
              Day-by-Day Itinerary
            </h2>
            <div className="space-y-3">
              {destination.itinerary.map((step, index) => {
                const isOpen = openDay === index;
                return (
                  <div
                    key={index}
                    className="bg-white rounded-xl border border-slate-200/90 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenDay(isOpen ? -1 : index)}
                      className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="px-2.5 py-1 rounded-lg bg-brand-50 text-brand-700 text-xs font-bold">
                          {step.day}
                        </span>
                        <span className="font-semibold text-slate-900 text-sm sm:text-base">
                          {step.title}
                        </span>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-slate-500" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-500" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 pt-1 text-sm text-slate-600 border-t border-slate-100">
                        {step.detail}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Booking Card */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 bg-white p-6 rounded-2xl border border-slate-200 shadow-lg space-y-5">
            <div>
              <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                All-Inclusive Package
              </span>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="text-3xl font-bold text-slate-900">${destination.price}</span>
                <span className="text-sm text-slate-500">/ traveler</span>
              </div>
            </div>

            <ul className="space-y-2.5 text-sm text-slate-600 border-y border-slate-100 py-4">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-600" />
                Boutique hotel & breakfast included
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-600" />
                Private local transport & guided tours
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-600" />
                Free date reschedule up to 7 days prior
              </li>
            </ul>

            <Link
              to={`/booking?destination=${destination.id}`}
              className="block w-full text-center py-3.5 px-6 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold text-sm shadow-md transition-colors"
            >
              Book This Journey
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
