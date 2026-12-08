
"use client";

import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

interface Product {
  id: number;
  name: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  size: string;
  release_date: string | null;
  image_url: string;
}

const emptyForm = {
  name: "",
  description: "",
  category: "",
  price: "",
  stock: "0",
  size: "",
  release_date: "",
  image_url: "",
};

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [ready, setReady] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadProducts = async () => {
    const response = await fetch("/api/products");
    const data = await response.json();

    if (response.ok) {
      setProducts(data);
    } else {
      setError(data.error || "Failed to load products.");
    }
  };

  useEffect(() => {
    const loadPage = async () => {
      const { data: { session } } = await supabase.auth.getSession();

      setSession(session);

      if (session) {
        const { data } = await supabase
          .from("admins")
          .select("user_id")
          .eq("user_id", session.user.id);

        setIsAdmin(data !== null && data.length > 0);
      }

      await loadProducts();
      setReady(true);
    };

    loadPage();
  }, []);

  const saveProduct = async () => {
    if (!session || !isAdmin) {
      setError("Admin access required.");
      return;
    }

    setMessage("");
    setError("");

    const product = {
      name: form.name,
      description: form.description,
      category: form.category,
      price: Number(form.price),
      stock: Number(form.stock),
      size: form.size,
      release_date: form.release_date,
      image_url: form.image_url,
    };

    const url = editingId === null
      ? "/api/products"
      : "/api/products/" + editingId;

    const method = editingId === null ? "POST" : "PUT";

    const response = await fetch(url, {
      method: method,
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + session.access_token,
      },
      body: JSON.stringify(product),
    });

    const data = await response.json();

    if (response.ok) {
      setMessage("Product saved successfully.");
      setForm(emptyForm);
      setEditingId(null);
      await loadProducts();
    } else {
      setError(data.error || "Failed to save product.");
    }
  };

  const editProduct = (product: Product) => {
    setEditingId(product.id);

    setForm({
      name: product.name,
      description: product.description,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
      size: product.size,
      release_date: product.release_date || "",
      image_url: product.image_url,
    });

    setMessage("");
    setError("");
  };

  const deleteProduct = async (id: number) => {
    if (!session || !isAdmin) {
      setError("Admin access required.");
      return;
    }

    if (!window.confirm("Delete this product?")) {
      return;
    }

    setMessage("");
    setError("");

    const response = await fetch("/api/products/" + id, {
      method: "DELETE",
      headers: {
        Authorization: "Bearer " + session.access_token,
      },
    });

    const data = await response.json();

    if (response.ok) {
      setMessage("Product deleted successfully.");
      await loadProducts();
    } else {
      setError(data.error || "Failed to delete product.");
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
  };

  if (!ready) {
    return (
      <main className="p-8">
        <p>Loading...</p>
      </main>
    );
  }

  if (!session) {
    return (
      <main className="p-8">
        <h1 className="text-3xl font-bold mb-4">
          Admin - Product Management
        </h1>
        <p>Please log in to continue.</p>
        <a href="/login" className="text-blue-600 underline">
          Go to Login
        </a>
      </main>
    );
  }

  if (!isAdmin) {
    return (
      <main className="p-8">
        <h1 className="text-3xl font-bold mb-4">
          Admin - Product Management
        </h1>
        <p>Access denied. Administrators only.</p>
      </main>
    );
  }

  return (
    <main className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Admin - Product Management
      </h1>

      <div className="bg-white border rounded-lg p-6 mb-8 text-black">
        <h2 className="text-xl font-bold mb-4">
          {editingId === null ? "Add Product" : "Edit Product"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            className="border rounded p-2"
            placeholder="Product Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            className="border rounded p-2"
            placeholder="Category"
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value })
            }
          />

          <input
            className="border rounded p-2"
            type="number"
            min="0"
            step="0.01"
            placeholder="Price"
            value={form.price}
            onChange={(e) =>
              setForm({ ...form, price: e.target.value })
            }
          />

          <input
            className="border rounded p-2"
            type="number"
            min="0"
            step="1"
            placeholder="Stock"
            value={form.stock}
            onChange={(e) =>
              setForm({ ...form, stock: e.target.value })
            }
          />

          <input
            className="border rounded p-2"
            placeholder="Size"
            value={form.size}
            onChange={(e) =>
              setForm({ ...form, size: e.target.value })
            }
          />

          <input
            className="border rounded p-2"
            type="date"
            value={form.release_date}
            onChange={(e) =>
              setForm({ ...form, release_date: e.target.value })
            }
          />

          <input
            className="border rounded p-2 md:col-span-2"
            placeholder="Image URL"
            value={form.image_url}
            onChange={(e) =>
              setForm({ ...form, image_url: e.target.value })
            }
          />

          <textarea
            className="border rounded p-2 md:col-span-2"
            placeholder="Description"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />
        </div>

        <div className="flex gap-3 mt-4">
          <button
            onClick={saveProduct}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            {editingId === null ? "Add Product" : "Save Changes"}
          </button>

          {editingId !== null && (
            <button
              onClick={cancelEdit}
              className="bg-gray-500 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
          )}
        </div>

        {message && (
          <p className="text-green-600 mt-4">{message}</p>
        )}

        {error && (
          <p className="text-red-600 mt-4">{error}</p>
        )}
      </div>

      <h2 className="text-2xl font-bold mb-4">
        Product List
      </h2>

      <div className="space-y-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white text-black border rounded-lg p-4"
          >
            <h3 className="text-xl font-bold">{product.name}</h3>

            <p>Category: {product.category}</p>
            <p>Price: ${product.price}</p>
            <p>Stock: {product.stock}</p>
            <p>{product.description}</p>

            <div className="flex gap-3 mt-4">
              <button
                onClick={() => editProduct(product)}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => deleteProduct(product.id)}
                className="bg-red-600 text-white px-4 py-2 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
