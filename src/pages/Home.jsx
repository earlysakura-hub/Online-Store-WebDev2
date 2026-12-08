/*
 * CPRG 306 - CoreSupply Online Store
 * Team: Xzander Perez, Adeeb Farzi, Lin Shi
 * Date: December 7, 2026
 * This file displays the product catalog on the store homepage.
 * It receives product data and loading states from the REST API hook.
 * It filters products by search text, category, availability, and maximum price.
 * It sorts the matching products by name, price, or release date.
 * It renders matching product cards or a message when no results are available.
 */

import { useState, useMemo } from 'react';
import { useProducts } from '../lib/products';
import ProductCard from '../components/ProductCard';
import SearchFilter from '../components/SearchFilter';

export default function Home() {
  const { products, loading, error } = useProducts();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [availability, setAvailability] = useState('All');
  const [sortBy, setSortBy] = useState('name-asc');
  const [priceRange, setPriceRange] = useState(null);

  // Apply the current filters and sort settings to loaded products.
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    // Category
    if (category !== 'All') {
      result = result.filter((p) => p.category === category);
    }

    // Availability
    if (availability !== 'All') {
      result = result.filter((p) => p.availability === availability);
    }

    // Price
    result = result.filter((p) => priceRange == null || p.price <= priceRange);

    // Sort
    switch (sortBy) {
      case 'name-asc':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        result.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort(
          (a, b) => new Date(b.releaseDate) - new Date(a.releaseDate)
        );
        break;
      default:
        break;
    }

    return result;
  }, [products, search, category, availability, sortBy, priceRange]);

  if (loading || error) return <p role="status" className="p-10">{error || "Loading products..."}</p>;
  const maxPrice = Math.max(300, ...products.map(p => Math.ceil(p.price)));
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero */}
      <div className="mb-8 text-center sm:text-left">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
          Discover Products
        </h1>
        <p className="text-gray-600 max-w-2xl">
          Browse our curated selection of electronics, clothing, and makeup.
          Find what you need quickly with clear details and easy filtering.
        </p>
      </div>

      {/* Filters */}
      <SearchFilter maxPrice={maxPrice} categories={[...new Set(["All", ...products.map(p => p.category)])]}
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        availability={availability}
        setAvailability={setAvailability}
        sortBy={sortBy}
        setSortBy={setSortBy}
        priceRange={priceRange ?? maxPrice}
        setPriceRange={setPriceRange}
      />

      {/* Results count */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-500">
          Showing <span className="font-medium text-gray-900">{filteredProducts.length}</span> product
          {filteredProducts.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <svg
            className="mx-auto w-16 h-16 text-gray-300 mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <h3 className="text-lg font-medium text-gray-900 mb-1">No products found</h3>
          <p className="text-gray-500">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
