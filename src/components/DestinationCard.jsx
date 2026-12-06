import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Clock, Star, ArrowRight } from 'lucide-react';

export default function DestinationCard({ destination, isFavorite, onToggleFavorite }) {
  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
      {/* Image Container */}
      <div className="relative h-56 overflow-hidden bg-slate-200">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />

        {/* Category Badge */}
        <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/95 text-slate-800 shadow-sm">
          {destination.category}
        </span>

        {/* Wishlist Heart Button */}
        <button
          type="button"
          onClick={() => onToggleFavorite(destination.id)}
          aria-label={isFavorite ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/95 hover:bg-white flex items-center justify-center shadow-md transition-transform active:scale-90"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isFavorite ? 'fill-rose-500 text-rose-500' : 'text-slate-600 hover:text-rose-500'
            }`}
          />
        </button>

        {/* Bottom Overlay Info */}
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white text-xs">
          <span className="inline-flex items-center gap-1 font-medium">
            <MapPin className="w-3.5 h-3.5 text-brand-300" />
            {destination.region}
          </span>
          <span className="inline-flex items-center gap-1 bg-slate-900/70 backdrop-blur-sm px-2 py-0.5 rounded-md font-semibold">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            {destination.rating} ({destination.reviewsCount})
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
          <Clock className="w-3.5 h-3.5 text-brand-600" />
          <span>{destination.duration}</span>
          <span>•</span>
          <span>{destination.difficulty}</span>
        </div>

        <h3 className="font-serif text-xl font-bold text-slate-900 group-hover:text-brand-700 transition-colors mb-2">
          <Link to={`/destinations/${destination.id}`}>{destination.name}</Link>
        </h3>

        <p className="text-sm text-slate-600 line-clamp-2 mb-5 flex-1">
          {destination.shortDesc}
        </p>

        {/* Footer Price & CTA */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block">Starting from</span>
            <span className="text-lg font-bold text-slate-900">${destination.price}</span>
            <span className="text-xs text-slate-500"> / person</span>
          </div>

          <Link
            to={`/destinations/${destination.id}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-brand-700 bg-brand-50 hover:bg-brand-700 hover:text-white transition-colors"
          >
            <span>Explore</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
