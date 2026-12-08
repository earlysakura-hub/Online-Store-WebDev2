/*
 * CPRG 306 - CoreSupply Online Store
 * Team: Xzander Perez, Adeeb Farzi, Lin Shi
 * Date: December 7, 2026
 * This file displays details for the selected product.
 * It receives the product ID from the route and loads its record through the API hook.
 * It checks availability and manages the quantity selected by the visitor.
 * It calls the shared cart action when an available product is added.
 * It renders the image, description, price, rating, stock status, and cart controls.
 */

import { useParams, Link } from 'react-router-dom';
import { useProducts } from '../lib/products';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

export default function ProductDetail() {
  const { id } = useParams();
  const { products: [product], loading, error } = useProducts(id);
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (loading || error) return <p role="status" className="p-10">{error || "Loading products..."}</p>;
  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h2>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-medium"
        >
          ← Back to products
        </Link>
      </div>
    );
  }

  const isOutOfStock = product.availability === 'Out of Stock';

  // Save the chosen quantity in the shared shopping cart.
  const handleAdd = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm">
        <ol className="flex items-center gap-2 text-gray-500">
          <li>
            <Link to="/" className="hover:text-indigo-600">
              Products
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link
              to={`/?category=${product.category}`}
              className="hover:text-indigo-600"
            >
              {product.category}
            </Link>
          </li>
          <li>/</li>
          <li className="text-gray-900 font-medium truncate max-w-[200px]">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Image */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full aspect-square object-cover"
            onError={(e) => {
              e.target.src = 'https://placehold.co/600x600/e2e8f0/64748b?text=No+Image';
            }}
          />
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <span className="inline-block self-start text-xs font-semibold uppercase tracking-wide text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full mb-3">
            {product.category}
          </span>

          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            {product.name}
          </h1>

          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center text-amber-500">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-current' : 'fill-gray-200'}`}
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-sm text-gray-600">{product.rating} rating</span>
          </div>

          <p className="text-3xl font-bold text-gray-900 mb-4">
            ${product.price.toFixed(2)}
          </p>

          <p className="text-gray-600 mb-6 leading-relaxed">
            {product.description}
          </p>

          {/* Specs */}
          <div className="bg-gray-50 rounded-xl p-4 mb-6 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Availability</span>
              <span
                className={`font-medium ${
                  product.availability === 'In Stock'
                    ? 'text-green-600'
                    : product.availability === 'Low Stock'
                    ? 'text-amber-600'
                    : 'text-red-600'
                }`}
              >
                {product.availability}
              </span>
            </div>
            {product.size && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Size</span>
                <span className="font-medium text-gray-900">{product.size}</span>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Release Date</span>
              <span className="font-medium text-gray-900">
                {!product.releaseDate ? "N/A" : new Date(product.releaseDate + "T00:00:00").toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            </div>
          </div>

          {/* Quantity + Add */}
          {!isOutOfStock && (
            <div className="flex items-center gap-4 mb-4">
              <label className="text-sm font-medium text-gray-700">Quantity</label>
              <div className="flex items-center border border-gray-200 rounded-lg">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-l-lg"
                >
                  −
                </button>
                <span className="px-4 py-2 text-sm font-medium min-w-[3rem] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-r-lg"
                >
                  +
                </button>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 mt-auto">
            <button
              onClick={handleAdd}
              disabled={isOutOfStock}
              className={`flex-1 py-3 px-6 rounded-xl font-semibold text-sm transition-all ${
                isOutOfStock
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : added
                  ? 'bg-green-600 text-white'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}
            >
              {isOutOfStock
                ? 'Out of Stock'
                : added
                ? '✓ Added to Cart'
                : 'Add to Cart'}
            </button>
            <Link
              to="/cart"
              className="flex-1 py-3 px-6 rounded-xl font-semibold text-sm text-center border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors"
            >
              View Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
