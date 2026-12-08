/*
 * CPRG 306 - CoreSupply Online Store
 * Team: Xzander Perez, Adeeb Farzi, Lin Shi
 * Date: December 7, 2026
 * This file tests the product REST API without changing the live database.
 * It sends sample GET, POST, PUT, and DELETE requests to an isolated test server.
 * It replaces Supabase network responses with controlled test data.
 * It checks input validation and confirms that unauthorized users cannot change products.
 * It reports passing or failing test assertions to the Node test runner.
 */

const test = require("node:test");
const assert = require("node:assert/strict");
process.env.VITE_SUPABASE_URL = "https://store.invalid";
process.env.VITE_SUPABASE_ANON_KEY = "test-only";
const app = require("./index.cjs");

// Exercise all HTTP methods and check anonymous, regular, and admin access.
test("HTTP CRUD and role boundaries with isolated Supabase transport", async t => {
  const http = global.fetch;
  const server = app.listen(0, "127.0.0.1");
  await require("node:events").once(server, "listening");
  t.after(() => server.close());
  let rows = [];
  t.mock.method(global, "fetch", async (url, options) => {
    const { pathname, searchParams } = new URL(url);
    const token = new Headers(options.headers).get("authorization");
    if (pathname === "/auth/v1/user") return token === "Bearer invalid"
      ? Response.json({ message: "invalid" }, { status: 401 })
      : Response.json({ id: "verified" });
    if (pathname.endsWith("/profiles")) {
      assert.equal(searchParams.get("id"), "eq.verified");
      return Response.json({ role: token === "Bearer admin" ? "admin" : "user" });
    }
    const method = options.method;
    if (method !== "GET") assert.equal(token, "Bearer admin");
    if (method === "POST") rows.push({ ...JSON.parse(options.body), id: 1 });
    const selected = rows.filter(r => !searchParams.has("id") || searchParams.get("id") === "eq." + r.id);
    if (method === "PATCH") Object.assign(selected[0], JSON.parse(options.body));
    if (method === "DELETE") rows = rows.filter(r => !selected.includes(r));
    return Response.json(selected);
  });
  const item = { name: "Test", category: "Books", price: 10, availability: "In Stock" };
  async function check(method, path, token, status, body) {
    const response = await http("http://127.0.0.1:" + server.address().port + "/api/products" + path, {
      method, headers: { "Content-Type": "application/json", ...(token && { Authorization: "Bearer " + token }) },
      body: JSON.stringify(body)
    });
    assert.equal(response.status, status, method + path + " " + token);
    return response.json();
  }
  for (const method of ["POST", "PUT", "DELETE"]) {
    const path = method === "POST" ? "" : "/1";
    await check(method, path, null, 401);
    await check(method, path, "invalid", 401);
    await check(method, path, "user", 403, { ...item, role: "admin" });
  }
  await check("POST", "", "admin", 400, { ...item, price: -1 });
  await check("POST", "", "admin", 201, item);
  assert.equal((await check("GET", "", null, 200)).length, 1);
  await check("PUT", "/1", "admin", 200, { ...item, price: 15 });
  assert.equal((await check("GET", "/1", null, 200)).price, 15);
  await check("DELETE", "/1", "admin", 200);
  await check("GET", "/1", null, 404);
});
