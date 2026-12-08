/*
 * CPRG 306 - CoreSupply Online Store
 * Team: Xzander Perez, Adeeb Farzi, Lin Shi
 * Date: December 7, 2026
 * This file displays one product in the storefront grid.
 * It receives a product record from the product listing page.
 * It checks the stock status and reads the shopping cart action from context.
 * It provides buttons to open product details or add an available item to the cart.
 * It displays the product image, category, price, rating, and availability.
 */

import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

// Show product details and disable cart actions for unavailable items.
export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const isOutOfStock = product.availability === 'Out of Stock';
  const isLowStock = product.availability === 'Low Stock';

  return (
    <div className="product-card bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 flex flex-col">
      {/* Image */}
      <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            e.target.src = 'https://placehold.co/500x500/e2e8f0/64748b?text=No+Image';
          }}
        />
        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-white text-gray-900 text-sm font-semibold px-3 py-1 rounded-full">
              Out of Stock
            </span>
          </div>
        )}
        {isLowStock && !isOutOfStock && (
          <span className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
            Low Stock
          </span>
        )}
        <span className="absolute top-3 right-3 bg-white/90 backdrop-blur text-gray-700 text-xs font-medium px-2 py-1 rounded-full">
          {product.category}
        </span>
      </Link>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-gray-900 line-clamp-2 hover:text-indigo-600 transition-colors">
            {product.name}
          </h3>
        </Link>

        <div className="mt-1 flex items-center gap-1 text-sm text-amber-500">
          <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span className="text-gray-600">{product.rating}</span>
        </div>

        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-lg font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>
          {product.size && (
            <span className="text-xs text-gray-500">Size: {product.size}</span>
          )}
        </div>

        <div className="mt-auto pt-4 flex gap-2">
          <Link
            to={`/product/${product.id}`}
            className="flex-1 text-center text-sm font-medium text-indigo-600 border border-indigo-200 hover:bg-indigo-50 py-2 rounded-lg transition-colors"
          >
            Details
          </Link>
          <button
            onClick={() => !isOutOfStock && addToCart(product)}
            disabled={isOutOfStock}
            className={`flex-1 text-sm font-medium py-2 rounded-lg transition-colors ${
              isOutOfStock
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-indigo-600 text-white hover:bg-indigo-700'
            }`}
          >
            {isOutOfStock ? 'Unavailable' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}
