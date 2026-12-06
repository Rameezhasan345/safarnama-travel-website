import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-brand-600 text-white flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <span className="font-serif text-2xl font-bold text-white tracking-tight">
                SAFARNAMA
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Every journey tells a story. Safarnama curates authentic mountain expeditions,
              coastal escapes, and cultural trails designed for thoughtful explorers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-brand-400 transition-colors">Home</Link></li>
              <li><Link to="/destinations" className="hover:text-brand-400 transition-colors">All Destinations</Link></li>
              <li><Link to="/booking" className="hover:text-brand-400 transition-colors">Book a Package</Link></li>
              <li><Link to="/contact" className="hover:text-brand-400 transition-colors">Contact & FAQ</Link></li>
            </ul>
          </div>

          {/* Top Categories */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Travel Styles
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/destinations?category=Mountains" className="hover:text-brand-400 transition-colors">Mountain Expeditions</Link></li>
              <li><Link to="/destinations?category=Coastal" className="hover:text-brand-400 transition-colors">Coastal & Island Retreats</Link></li>
              <li><Link to="/destinations?category=Heritage" className="hover:text-brand-400 transition-colors">Cultural & Heritage Trails</Link></li>
              <li><Link to="/destinations?category=Adventure" className="hover:text-brand-400 transition-colors">High-Altitude Adventures</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Get in Touch
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
                <span>Shahrah-e-Faisal, Karachi, Pakistan</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-400 shrink-0" />
                <span>+92 (21) 3555-0194</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-400 shrink-0" />
                <span>hello@safarnama.travel</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} SAFARNAMA Travel & Tours. Frontend Demonstration Project.</p>
          <p>Crafted with React.js, React Router & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
