import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
            </Routes>
          </main>
          <footer className="bg-white border-t border-gray-100 py-6 mt-12">
            <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-500">
              <p>
                SAIT Web Development 2 — Online Store Demo · Frontend only (React +
                Tailwind CSS)
              </p>
              <p className="mt-1">
                Products are sample data. No real transactions.
              </p>
            </div>
          </footer>
        </div>
      </CartProvider>
    </BrowserRouter>
  );
}
