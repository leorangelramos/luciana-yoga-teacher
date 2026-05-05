# Luciana Gomes - Yoga & Ayurveda

A highly optimized, single-page application (SPA) built entirely with native web technologies (HTML5, CSS3, Vanilla JavaScript). This project serves as a digital presence for Yoga classes, Ayurveda therapies, and Bach Flower remedies in São Paulo.

## 🚀 Technical Stack

- **Markup & Styling:** Pure HTML5 and CSS3 (No external CSS frameworks used, utilizing CSS Variables, Flexbox, and backdrop-filters for a glassmorphism UI).
- **Scripting:** Vanilla JavaScript (ES6+).
- **Hosting Integration:** Ready for deployment on Netlify.

## 📁 Project Structure

- `index.html`: The main entry point containing all semantic markup, JSON-LD for SEO, and inline styling/scripts.
- `manifest.json`: Web App Manifest defining the PWA installation parameters.
- `sw.js`: Service Worker handling asset caching for offline support.
- `robots.txt` & `sitemap.xml`: SEO optimization files.
- `/image/`: Directory containing all graphical assets optimized for the web.

## ⚙️ Features


- **Service Worker Caching:** Critical assets are cached upon first visit, improving subsequent load times and providing basic offline resilience.
- **Intersection Observer API:** Used for performant scroll-reveal animations without heavy external libraries.
- **Google Translate Integration:** Native DOM manipulation for multi-language support.
