/**
 * Product Controller — handles HTTP logic for /api/products endpoints.
 */

const Product = require("../models/productModel");

function parseId(rawId) {
  if (!/^\d+$/.test(String(rawId))) return null;
  return Number(rawId);
}

function getAllProducts(req, res) {
  const { category, search, sortBy } = req.query;
  const items = Product.findAll({ category, search });

  if (sortBy === "price") {
    items.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price_desc") {
    items.sort((a, b) => b.price - a.price);
  } else if (sortBy === "name") {
    items.sort((a, b) => a.name.localeCompare(b.name));
  }

  return res.status(200).json({ success: true, count: items.length, data: items });
}

function getProductById(req, res) {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ success: false, error: "Invalid product ID. Must be a positive integer." });
  }
  const product = Product.findById(id);
  if (!product) {
    return res.status(404).json({ success: false, error: `Product with ID ${id} not found.` });
  }
  return res.status(200).json({ success: true, data: product });
}

function createProduct(req, res) {
  const errors = Product.validateProductInput(req.body, { partial: false });
  if (errors.length > 0) {
    return res.status(400).json({ success: false, error: errors.join(" ") });
  }
  const created = Product.create(req.body);
  return res.status(201).json({ success: true, message: "Product created successfully.", data: created });
}

function updateProduct(req, res) {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ success: false, error: "Invalid product ID. Must be a positive integer." });
  }

  const allowed = ["name", "category", "price", "stock", "description"];
  const hasAny = allowed.some((k) => req.body && req.body[k] !== undefined);
  if (!hasAny) {
    return res.status(400).json({
      success: false,
      error: "Provide at least one field to update (name, category, price, stock, description).",
    });
  }

  const errors = Product.validateProductInput(req.body, { partial: true });
  if (errors.length > 0) {
    return res.status(400).json({ success: false, error: errors.join(" ") });
  }

  const updated = Product.update(id, req.body);
  if (!updated) {
    return res.status(404).json({ success: false, error: `Product with ID ${id} not found.` });
  }
  return res.status(200).json({ success: true, message: "Product updated successfully.", data: updated });
}

function deleteProduct(req, res) {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ success: false, error: "Invalid product ID. Must be a positive integer." });
  }
  const deleted = Product.remove(id);
  if (!deleted) {
    return res.status(404).json({ success: false, error: `Product with ID ${id} not found.` });
  }
  return res.status(200).json({ success: true, message: "Product deleted successfully.", data: deleted });
}

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
