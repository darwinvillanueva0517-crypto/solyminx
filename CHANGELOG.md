# 🌸 Solyminx Brochure - Official Version History & Changelog

Welcome to the official version history and release log for the **Solyminx Flower Brochure**. This document is built to easily track all milestones, bug fixes, feature additions, and UI updates for the public-facing flower catalog.

---

## 📜 Version History

### 🏷️ Solyminx Brochure v1.2.4 (Catalog Maintenance Mode & Luxury Floral Down Screen)
*   **Release Date:** September 1, 2026
*   **Key Changes:**
    *   **Real-Time Maintenance Mode:** Seamlessly listens to Firestore `bouquets/_catalog_status` and triggers instant state switching without needing page reload.
    *   **Luxury Floral Maintenance Page:** Designed a luxury glassmorphism maintenance screen featuring animated glowing Solyminx halo logo, floating petals background, dynamic status badge, custom store announcements, and store operating hours.
    *   **Direct Inquiry & Social CTAs:** Integrated direct contact buttons for **Facebook Messenger** and **TikTok (@solyminx)** so customers can always reach out for urgent orders while the catalog is refreshed.
    *   **Seamless Auto-Restore:** The moment the admin turns the catalog online, the full catalog view and bouquet grid instantly restore without user action.

---

### 🏷️ Solyminx Brochure v1.2.3 (Stock Availability & Sold Out Overlays)
*   **Release Date:** August 25, 2026
*   **Key Changes:**
    *   **Real-Time Stock Availability Sync:** Seamlessly reads the `isAvailable` status from the shared Firestore `bouquets` collection.
    *   **Bold Blocking Ribbon Banners:** Out of stock bouquets on the Collection Grid and Best Sellers display an eye-catching, glowing red `🚫 NOT AVAILABLE` ribbon banner with softly dimmed photos.
    *   **Product Detail Modal Unavailable Stamp:** Added a prominent `🚫 NOT AVAILABLE / CURRENTLY OUT OF STOCK` frosted center stamp overlay and warning tag on the detail modal for sold-out items while still letting customers view the bouquet stems and fillers.

---

### 🏷️ Solyminx Brochure v1.2.2 (Best Sellers Showcase Section)
*   **Release Date:** July 11, 2026
*   **Key Changes:**
    *   **Best Sellers Section:** Added a dedicated "Our Best Sellers" section between the Intro Strip and the main catalog. Displays up to 2 best-selling bouquets (configured manually via the `MANUAL_BEST_SELLERS` array in App.js) in a premium horizontal card layout with photo, name, price, and bloom details.
    *   **Manual Control:** Replaced automatic ranking logic with a hardcoded array to give full manual control over which bouquets are featured.
    *   **Interactive Cards:** Clicking a Best Seller card opens the full product detail modal, consistent with the rest of the catalog.
    *   **Visual Design:** Cards feature a pulsing 🔥 badge, hover lift animation, image zoom on hover, and a "View Details" button. Responsive — stacks vertically on mobile.

---

### 🏷️ Solyminx Brochure v1.2.1 (Catalog UI Refinements & Auto-Numbering)
*   **Release Date:** July 11, 2026
*   **Key Changes:**
    *   **Combined Title & Variant Number:** Merged the bouquet variant number directly into the main title (e.g., "Nami Bouquet 7") and wrapped the entire text within the signature light pink pill enclosure.
    *   **Smart Auto-Numbering Engine:** Fixed an issue where the catalog fallback assigned a continuous global array index. The engine now calculates the sequence specifically per bouquet name, and the "No." prefix has been removed.

---


### 🏷️ Solyminx Brochure v1.2.0 (Dynamic Badges & Sale Pricing)
*   **Release Date:** July 10, 2026
*   **Key Changes:**
    *   **Sale Price Engine:** Integrated dynamic sale pricing for the product grid and detail modal. Implemented strikethrough for the original price and a high-contrast red display for the new sale price.
    *   **Best Seller Badges:** Added a pulsing `🔥 Best Seller` badge overlay on the top-left of the bouquet thumbnail and integrated a persistent `🔥 Best Seller` badge inside the detail modal.
    *   **Brochure Independence:** Reads the `isBestSeller` flag directly from Firestore `bouquets` collection, avoiding any security rule permission issues.

---

### 🏷️ Solyminx Brochure v1.1.0 (Feature & Performance Updates)
*   **Release Date:** June 02, 2026
*   **Key Changes:**
    *   **New Bouquet Additions:** Added Nami Bouquet (8-9), Mochi Bouquet (7-8), and 5 new variations of Solace Bouquet (1 through 5) to the catalogue.
    *   **Mobile Performance Optimization:** Reduced `box-shadow` complexity on product cards to prevent scroll stuttering ("nag cucut") on mobile devices. Disabled heavy hover animations for touch devices and added `will-change: transform` to improve scroll rendering.
    *   **UI Enhancements:** Made the search bar and sort dropdown sticky to the top so they remain visible while scrolling through the catalogue.
    *   **Copy Changes:** Updated the Features section to replace "Same-Day Delivery" with "Reliable Delivery" and updated its description text.
