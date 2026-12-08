# Team Retail - CoreSupply - Online Store — Frontend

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
=======
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
>>>>>>> 2ed7117b7c92f1de403134ce8154eddefb907db9
