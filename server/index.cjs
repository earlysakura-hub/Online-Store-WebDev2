/*
 * CPRG 306 - CoreSupply Online Store
 * Team: Xzander Perez, Adeeb Farzi, Lin Shi
 * Date: December 7, 2026
 * This file provides the Express REST API for the online store.
 * It receives HTTP requests, product data, and optional user login tokens.
 * It validates product fields with Zod and checks administrator roles before writes.
 * It uses the caller's Supabase permissions when reading or changing database records.
 * It returns product data or HTTP error messages as JSON.
 */

const express = require("express");
const dotenv = require("dotenv");
const { createClient } = require("@supabase/supabase-js");
const { z } = require("zod");

dotenv.config({ path: ".env.local" });

const app = express();
app.use(express.json());

const url = process.env.VITE_SUPABASE_URL;
const key = process.env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(url, key);

// Validate submitted products against the database fields.
const productSchema = z.object({
  name: z.string().trim().min(1, "Name is required."),
  category: z.string().trim().min(1, "Category is required."),
  price: z.number().min(0),
  size: z.string().nullable().optional(),
  availability: z.enum([
    "In Stock",
    "Low Stock",
    "Out of Stock",
  ]),
  release_date: z.iso.date().nullable().optional(),
  image: z.string().default(""),
  description: z.string().default(""),
  rating: z.number().min(0).max(5).nullable().optional(),
});

// Public endpoint: list the products in ID order.
app.get("/api/products", async (req, res) => {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("id");

  if (error) {
    return res.status(500).json({
      error: "Could not load products.",
    });
  }

  return res.json(data);
});

// Protect write requests by verifying the session and admin profile.
async function admin(req, res, next) {
  const authHeader = req.headers.authorization || "";
  const match = authHeader.match(/^Bearer (.+)$/i);

  if (!match) {
    return res.status(401).json({
      error: "Please log in first.",
    });
  }

  const token = match[1];

  const { data: authData, error: authError } =
    await supabase.auth.getUser(token);

  if (authError || !authData.user) {
    return res.status(401).json({
      error: "Invalid login session.",
    });
  }

  const db = createClient(url, key, {
    global: {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  const { data: profile, error: profileError } = await db
    .from("profiles")
    .select("role")
    .eq("id", authData.user.id)
    .single();

  if (profileError || profile?.role !== "admin") {
    return res.status(403).json({
      error: "Admin access required.",
    });
  }


  res.locals.db = db;
  next();
}

// Reject malformed product identifiers before querying Supabase.
function validId(req, res, next) {
  if (!/^[1-9]\d{0,18}$/.test(req.params.id) && !z.uuid().safeParse(req.params.id).success)
    return res.status(400).json({ error: "Invalid product ID." });
  next();
}

// Return one database result, including not-found and permission errors.
async function sendOne(res, query, status = 200) {
  const { data, error } = await query.maybeSingle();
  if (error) return res.status(error.code === "42501" ? 403 : 500)
    .json({ error: "Product request failed." });
  if (!data) return res.status(404).json({ error: "Product not found." });
  return res.status(status).json(data);
}

// Public endpoint: retrieve the selected product.
app.get("/api/products/:id", validId, (req, res) =>
  sendOne(res, supabase.from("products").select("*").eq("id", req.params.id)));

// Validate and save a product for an authenticated administrator.
function save(req, res) {
  const result = productSchema.safeParse(req.body);
  if (!result.success) return res.status(400).json({ error: result.error.issues[0].message });
  const table = res.locals.db.from("products");
  if (req.method === "POST") return sendOne(res, table.insert(result.data).select(), 201);
  return sendOne(res, table.update(result.data).eq("id", req.params.id).select());
}

// Admin endpoints: create, update, or delete product records.
app.post("/api/products", admin, save);
app.put("/api/products/:id", admin, validId, save);
app.delete("/api/products/:id", admin, validId, (req, res) =>
  sendOne(res, res.locals.db.from("products").delete().eq("id", req.params.id).select("id")));

// Convert unexpected request errors into JSON responses.
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status === 400 ? 400 : 500;
  res.status(status).json({ error: status === 400 ? "Invalid JSON." : "Request failed." });
});

module.exports = app;
if (require.main === module) {
  const port = Number(process.env.PORT || 3001);
  app.listen(port, "127.0.0.1", () => console.log("Store API on port", port));
}
