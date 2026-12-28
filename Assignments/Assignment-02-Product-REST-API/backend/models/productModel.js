/**
 * Product Data Model (in-memory store for Assignment 2).
 * Keeps CRUD logic clean and isolated from Express request/response code.
 */

const initialProducts = [
  {
    id: 1,
    name: "Wireless Mechanical Keyboard",
    category: "Electronics",
    price: 3499,
    stock: 18,
    description: "Compact 75% tactile keyboard with USB-C and Bluetooth.",
  },
  {
    id: 2,
    name: "Ergonomic Laptop Stand",
    category: "Accessories",
    price: 1299,
    stock: 32,
    description: "Adjustable aluminum stand for better posture.",
  },
  {
    id: 3,
    name: "Full Stack Development Handbook",
    category: "Books",
    price: 699,
    stock: 25,
    description: "Practical guide to Node.js, Express, React, and MongoDB.",
  },
];

let nextId = 4;
let products = initialProducts.map((p) => ({ ...p }));

function resetProducts() {
  nextId = 4;
  products = initialProducts.map((p) => ({ ...p }));
}

function validateProductInput(data, { partial = false } = {}) {
  const errors = [];
  const has = (key) => data && data[key] !== undefined;

  if (!partial || has("name")) {
    if (typeof data?.name !== "string" || data.name.trim().length < 2) {
      errors.push("'name' must be a string with at least 2 characters.");
    }
  }
  if (!partial || has("category")) {
    if (typeof data?.category !== "string" || !data.category.trim()) {
      errors.push("'category' must be a non-empty string.");
    }
  }
  if (!partial || has("price")) {
    if (typeof data?.price !== "number" || !Number.isFinite(data.price) || data.price <= 0) {
      errors.push("'price' must be a positive number.");
    }
  }
  if (!partial || has("stock")) {
    if (typeof data?.stock !== "number" || !Number.isInteger(data.stock) || data.stock < 0) {
      errors.push("'stock' must be a non-negative integer.");
    }
  }
  if (has("description") && typeof data.description !== "string") {
    errors.push("'description' must be a string.");
  }

  return errors;
}

function findAll({ category, search } = {}) {
  let result = [...products];
  if (category && category.trim()) {
    const normalized = category.trim().toLowerCase();
    result = result.filter((p) => p.category.toLowerCase() === normalized);
  }
  if (search && search.trim()) {
    const q = search.trim().toLowerCase();
    result = result.filter(
      (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    );
  }
  return result;
}

function findById(id) {
  return products.find((p) => p.id === id) || null;
}

function create(data) {
  const product = {
    id: nextId++,
    name: data.name.trim(),
    category: data.category.trim(),
    price: data.price,
    stock: data.stock,
    description: (data.description || "").trim(),
  };
  products.push(product);
  return product;
}

function update(id, data) {
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return null;

  const existing = products[index];
  const updated = {
    ...existing,
    name: data.name !== undefined ? data.name.trim() : existing.name,
    category: data.category !== undefined ? data.category.trim() : existing.category,
    price: data.price !== undefined ? data.price : existing.price,
    stock: data.stock !== undefined ? data.stock : existing.stock,
    description: data.description !== undefined ? data.description.trim() : existing.description,
  };
  products[index] = updated;
  return updated;
}

function remove(id) {
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return null;
  const [deleted] = products.splice(index, 1);
  return deleted;
}

module.exports = {
  resetProducts,
  validateProductInput,
  findAll,
  findById,
  create,
  update,
  remove,
};
