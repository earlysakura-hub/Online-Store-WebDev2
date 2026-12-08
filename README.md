# SAIT Online Store — Frontend

A clean, responsive online store frontend built with **React**, **Tailwind CSS**, and **React Router**.

This implements the frontend portion of the Web Development 2 class assignment:

- Product catalog with images, prices, sizes, availability, and release dates
- Search & filter (name, category, price, availability)
- Sorting options
- Individual product detail pages
- Shopping cart (add / remove / update quantity) with localStorage persistence
- Fully responsive design (mobile + desktop)

## Features

| Feature              | Status |
|----------------------|--------|
| Product list / grid  | ✅     |
| Search               | ✅     |
| Category filter      | ✅     |
| Availability filter  | ✅     |
| Price range filter   | ✅     |
| Sort (name / price / newest) | ✅ |
| Product detail pages | ✅     |
| Add to cart          | ✅     |
| Cart page + quantity | ✅     |
| Responsive layout    | ✅     |
| LocalStorage cart    | ✅     |

## Tech Stack

- React 19
- Vite
- Tailwind CSS v4
- React Router DOM

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

## Project Structure

```
store-app/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── ProductCard.jsx
│   │   └── SearchFilter.jsx
│   ├── context/
│   │   └── CartContext.jsx
│   ├── data/
│   │   └── products.js          # Sample product data
│   ├── pages/
│   │   ├── Home.jsx             # Catalog + filters
│   │   ├── ProductDetail.jsx
│   │   └── Cart.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Notes

- No real checkout or backend is included (as specified in the outline).
- Product images are loaded from Unsplash (placeholder-friendly).
- Cart data persists in the browser via `localStorage`.
- Built as a student project for SAIT Web Development 2.
