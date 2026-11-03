# 🌸 Solyminx Brochure - Official Version History & Changelog

Welcome to the official version history and release log for the **Solyminx Flower Brochure**. This document is built to easily track all milestones, bug fixes, feature additions, and UI updates for the public-facing flower catalog.

---

## 📜 Version History

### 🏷️ Solyminx Brochure v1.3.0 (November 1 Collection Archive)
*   **Release Date:** November 3, 2026
*   **Key Changes:**
    *   **Seasonal Collection Removed:** Removes the completed November 1 showcase from the public brochure.
    *   **Archived Products Hidden:** Bouquets marked for November 1 no longer appear in Best Sellers or the regular public collection.
    *   **Images Preserved:** No bouquet record or image is deleted; archived arrangements remain available inside Solyminx Orders.

### 🏷️ Solyminx Brochure v1.2.9 (Adaptive Laptop Performance & Responsive Preview)
*   **Release Date:** October 30, 2026
*   **Key Changes:**
    *   **Low-Spec Laptop Protection:** Detects common compact 8 GB laptop configurations before mounting the hero video and immediately switches them to the lighter static-image experience.
    *   **Desktop FPS Fallback:** Extends frame-rate monitoring beyond phones and tablets, reacting quickly to severe or sustained laptop/desktop rendering slowdown.
    *   **Lightweight Catalog Rendering:** Reduces blur, shadow, hover and animation work in Low Mode while deferring off-screen bouquet cards for smoother scrolling.
    *   **Compact Laptop Layout:** Adds a polished responsive treatment for 1366×768 screens and Windows display scaling without shrinking or blurring the entire website.
    *   **Local Responsive Preview:** Restores development-only PC, 1366×768 Laptop, Mobile and Low Mode preview controls while keeping the deployed catalog free of the preview toolbar.
    *   **Focused Halloween Spider Detail:** Keeps one spider attached to the upper-right hero web and removes repeated spiders from lower product cards and the product modal.
    *   **Regression Coverage:** Adds tests for the single-spider rule, responsive laptop preview, forced Low Mode, capable desktop behavior, and 4 GB/8 GB laptop detection.

### 🏷️ Solyminx Brochure v1.2.8 (November Poster Image Fit)
*   **Release Date:** October 25, 2026
*   **Key Changes:**
    *   **Complete Promotional Images:** November 1 card artwork now uses a taller contained frame so embedded text and bouquet details are no longer cropped.
    *   **Halloween-Only Treatment:** Cream poster framing, restrained hover zoom, and responsive image heights apply only while the October Halloween theme is active.

---

### 🏷️ Solyminx Brochure v1.2.7 (Unlimited November 1 Collection)
*   **Release Date:** October 25, 2026
*   **Key Changes:**
    *   **No Feature Limit:** Every bouquet marked for November 1 in Solyminx Orders now appears in the Flowers of Remembrance section.
    *   **Responsive Expansion:** The memorial grid continues wrapping cleanly as more arrangements are selected.

---

### 🏷️ Solyminx Brochure v1.2.6 (November 1 Memorial Collection)
*   **Release Date:** October 25, 2026
*   **Key Changes:**
    *   **Flowers of Remembrance:** Adds a dedicated, respectful November 1 showcase above Best Sellers with up to four featured arrangements.
    *   **Live Catalog Selection:** Reads the `isNovemberFeatured` flag from Firestore, so products can be added or removed from the section through Catalog Manager without editing code.
    *   **Ready-to-Fill Display:** The November 1 area remains visible as an elegant blank showcase until arrangements are selected in Catalog Manager.
    *   **Halloween Theme Integration:** During October, the memorial showcase uses the same midnight-plum, candlelight-gold palette as the surrounding seasonal catalog, while keeping its normal memorial design outside Halloween season.
    *   **Unified Plum Card Theme:** All four seasonal cards use the same rich plum surface, rose-copper double frame, peach price treatment, centered ivory typography, and matching outlined call to action.
    *   **Catalog-Wide Theme System:** Extends the same plum, rose-copper, peach and ivory product treatment to Best Sellers, every main Collection card, and the product-detail modal—not only the November 1 showcase.
    *   **Framed Bouquet Photography:** Insets every November product image inside its gold border with consistent rounded clipping and visible plum breathing space, including a tighter mobile treatment.
    *   **Responsive Presentation:** Adds polished two-column mobile cards, accessible product buttons, lazy-loaded images, sale pricing, availability labels, and reduced-motion support.
    *   **Centered Showcase Cards:** Gives every November arrangement equal visual importance with dominant imagery, centered typography, floating price pills, refined gold framing, and a stronger full-width call to action.

---

### 🏷️ Solyminx Brochure v1.2.5 (Midnight Bloom Halloween Theme)
*   **Release Date:** October 24, 2026
*   **Key Changes:**
    *   **Seasonal Midnight Garden Design:** Adds a plum, amber, cream and muted sage October palette while preserving the existing bouquet photos and Solyminx identity.
    *   **Original Catalog Copy Preserved:** Keeps the existing hero, best-seller and collection wording while applying the seasonal visual treatment.
    *   **Automatic Season Timing:** The Halloween styling appears during October and returns to the regular look in November.
    *   **Responsive Styling:** Preserves the catalog's mobile layout and honors reduced-motion preferences.
    *   **Low-Mode Lightweight Slideshow:** Replaces the fixed low-performance hero still with a slow four-image rotation that keeps only one image mounted, preloads only the next image, and uses a short opacity fade without restoring video or continuous animation.

---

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
