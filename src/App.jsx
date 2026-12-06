import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import DestinationDetails from './pages/DestinationDetails';
import BookingForm from './pages/BookingForm';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('safarnama_wishlist');
      return saved ? JSON.parse(saved) : ['hunza-valley'];
    } catch {
      return ['hunza-valley'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('safarnama_wishlist', JSON.stringify(favorites));
    } catch {
      // Ignore storage quota errors
    }
  }, [favorites]);

  const handleToggleFavorite = (destinationId) => {
    setFavorites((prev) =>
      prev.includes(destinationId)
        ? prev.filter((id) => id !== destinationId)
        : [...prev, destinationId]
    );
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar favoritesCount={favorites.length} />
        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={<Home favorites={favorites} onToggleFavorite={handleToggleFavorite} />}
            />
            <Route
              path="/destinations"
              element={
                <Destinations favorites={favorites} onToggleFavorite={handleToggleFavorite} />
              }
            />
            <Route
              path="/destinations/:id"
              element={
                <DestinationDetails
                  favorites={favorites}
                  onToggleFavorite={handleToggleFavorite}
                />
              }
            />
            <Route path="/booking" element={<BookingForm />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
