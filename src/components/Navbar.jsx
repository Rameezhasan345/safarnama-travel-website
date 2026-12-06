import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Compass, Heart, Menu, X } from 'lucide-react';

export default function Navbar({ favoritesCount }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Destinations', path: '/destinations' },
    { name: 'Book Trip', path: '/booking' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-brand-700 text-white flex items-center justify-center shadow-md group-hover:bg-brand-600 transition-colors">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <span className="font-serif text-2xl font-bold tracking-tight text-slate-900 block leading-none">
                SAFARNAMA
              </span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-brand-700 font-semibold">
                Curated Journeys
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors py-1 border-b-2 ${
                    isActive
                      ? 'text-brand-700 border-brand-600 font-semibold'
                      : 'text-slate-600 border-transparent hover:text-brand-700'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/destinations?saved=true"
              className="relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium text-slate-700 bg-slate-100 hover:bg-rose-50 hover:text-rose-600 transition-colors"
              title="View Saved Destinations"
            >
              <Heart className={`w-4 h-4 ${favoritesCount > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
              <span>Wishlist</span>
              {favoritesCount > 0 && (
                <span className="ml-0.5 px-1.5 py-0.2 text-xs font-bold rounded-full bg-rose-500 text-white">
                  {favoritesCount}
                </span>
              )}
            </Link>

            <Link
              to="/booking"
              className="px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-brand-700 hover:bg-brand-800 shadow-sm transition-all hover:shadow"
            >
              Plan My Trip
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 md:hidden">
            <Link
              to="/destinations?saved=true"
              className="relative p-2 rounded-lg text-slate-700 hover:bg-slate-100"
              aria-label="Wishlist"
            >
              <Heart className={`w-5 h-5 ${favoritesCount > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
              {favoritesCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 text-[10px] font-bold flex items-center justify-center rounded-full bg-rose-500 text-white">
                  {favoritesCount}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 pt-3 pb-5 space-y-2 shadow-lg">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block px-3.5 py-2.5 rounded-xl text-base font-medium ${
                  isActive
                    ? 'bg-brand-50 text-brand-700 font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
          <div className="pt-2">
            <Link
              to="/booking"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center px-4 py-3 rounded-xl font-semibold text-white bg-brand-700 hover:bg-brand-800"
            >
              Plan My Trip
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
