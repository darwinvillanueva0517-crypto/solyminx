# Changelog

All notable changes to this project will be documented in this file.

## [v1.1.0] - 2026-06-02 - Feature & Performance Updates

### Added
- **New Bouquet Additions to Catalogue (`src/App.js`):**
  - Added Nami Bouquet (8) and Nami Bouquet (9).
  - Added Mochi Bouquet (7) and Mochi Bouquet (8).
  - Added 5 new variations of Solace Bouquet (1 through 5).

### Changed
- **Mobile Performance Optimization (`src/App.css`):**
  - Reduced `box-shadow` complexity on product cards to prevent scroll stuttering ("nag cucut") on mobile devices.
  - Disabled heavy hover animations for touch devices.
  - Added `will-change: transform` to `.products-section` to improve scroll rendering.
- **UI Enhancements (`src/App.css`):**
  - Made the search bar and sort dropdown (`.controls-container`) sticky to the top so they remain visible while scrolling through the catalogue.
- **Copy Changes (`src/App.js`):**
  - Updated the Features section: Replaced "Same-Day Delivery" with "Reliable Delivery" and updated its description text.
