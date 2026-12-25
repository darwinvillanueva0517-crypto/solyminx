# Solyminx — Public Floral Catalog & Digital Brochure

**Solyminx** is a responsive digital flower catalog and product brochure web app for a floral business. It showcases curated bouquet collections, best sellers, and seasonal arrangements while syncing with **Solyminx Orders** via Firebase.

---

## Key Features

- **Curated Bouquet Showcase:** Browse floral collections, best sellers, and product detail modals with high-resolution imagery.
- **Firebase-Backed Catalog Sync:** Dynamically loads catalog updates and archived seasonal collections coordinated with [SolyminxOrders](https://github.com/darwinvillanueva0517-crypto/SolyminxOrders).
- **Adaptive Performance & Low-Spec Device Protection:** Automatically detects low-spec laptops/devices and frame-rate drops to switch heavy hero media and animations into a lightweight rendering mode for smooth scrolling.
- **Responsive Design:** Tuned across mobile, tablet, compact `1366×768` laptop displays, and desktop viewports.
- **Automated CI/CD Deployment:** Configured with Firebase Hosting and GitHub Actions workflows, with full version history tracked in [`CHANGELOG.md`](CHANGELOG.md).

---

## Tech Stack

- **Frontend:** React 19, JavaScript, CSS
- **Backend & Hosting:** Firebase (Firestore, Firebase Hosting), GitHub Actions
- **Testing:** React Testing Library / Jest

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm start

# Build for production
npm run build

# Run tests
npm test
```
