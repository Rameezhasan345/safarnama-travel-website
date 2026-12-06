# SAFARNAMA — Curated Travel & Expedition Web Application

**Course:** Full Stack Development — Assignment 03  
**Student Name:** Syed Rameez Hasan  
**CSS Framework:** Tailwind CSS  
**Tech Stack:** React.js (Vite), React Router DOM, Tailwind CSS, Lucide React Icons

## Project Overview
**SAFARNAMA** is a responsive, frontend-only multi-page travel web application built with React.js. Users can browse curated travel destinations, filter trips by region/category/budget, save favorite trips to a persistent wishlist, inspect day-by-day itineraries, calculate live trip quotes, and submit validated booking reservations.

## Pages & Routes (React Router)
1. **Home (`/`)** — Hero banner with quick destination search, value propositions, featured journeys, and traveler testimonials.
2. **Destinations (`/destinations`)** — Interactive catalog with live keyword search, category pills (`All`, `Mountains`, `Coastal`, `Heritage`, `Adventure`), maximum budget slider, price/rating sorting, and Wishlist-only filter.
3. **Destination Details (`/destinations/:id`)** — Interactive multi-photo gallery, trip highlights, expandable day-by-day itinerary accordion, and direct booking link.
4. **Booking Form (`/booking`)** — Validated reservation form with traveler counter (`+`/`-`), experience tier selector (`Standard`, `Comfort`, `Luxury`), real-time fare calculation, and instant booking confirmation receipt.
5. **Contact (`/contact`)** — Interactive inquiry form with feedback banner, office details, and expandable FAQ accordion.
6. **404 Not Found (`*`)** — Fallback route for invalid URLs.

## Installation & Running Locally
1. Extract the ZIP folder and open it in VS Code.
2. Open the VS Code terminal and install dependencies:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Open the local URL shown in the terminal (usually `http://localhost:5173`) in your browser.
