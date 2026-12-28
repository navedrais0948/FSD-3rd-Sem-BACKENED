import React, { useEffect, useState } from "react";

const emptyForm = {
  name: "",
  category: "",
  price: "",
  stock: "",
  description: "",
};

export default function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState({ type: "", text: "" });

  async function loadProducts(searchTerm = search) {
    setLoading(true);
    try {
      const query = searchTerm.trim()
        ? `?search=${encodeURIComponent(searchTerm.trim())}`
        : "";
      const res = await fetch(`/api/products${query}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to load products");
      setProducts(json.data);
    } catch (err) {
      setFeedback({ type: "error", text: err.message });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts("");
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function startEdit(product) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
      description: product.description || "",
    });
    setFeedback({ type: "", text: "" });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFeedback({ type: "", text: "" });

    const payload = {
      name: form.name,
      category: form.category,
      price: Number(form.price),
      stock: Number(form.stock),
      description: form.description,
    };

    try {
      const url = editingId ? `/api/products/${editingId}` : "/api/products";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Operation failed");

      setFeedback({ type: "success", text: json.message });
      cancelEdit();
      await loadProducts();
    } catch (err) {
      setFeedback({ type: "error", text: err.message });
    }
  }

  async function handleDelete(id) {
    setFeedback({ type: "", text: "" });
    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to delete product");
      setFeedback({ type: "success", text: json.message });
      await loadProducts();
    } catch (err) {
      setFeedback({ type: "error", text: err.message });
    }
  }

  return (
    <>
      <header className="header">
        <h1>Product Catalog</h1>
        <p>Assignment 2 &mdash; Express REST API + React (Vite) Frontend</p>
      </header>
      <main className="container">
        {feedback.text && (
          <div
            className={`banner ${feedback.type}`}
            role={feedback.type === "error" ? "alert" : "status"}
            aria-live="polite"
          >
            {feedback.text}
          </div>
        )}

        <section className="card">
          <h2>{editingId ? `Edit Product #${editingId}` : "Add New Product"}</h2>
          <form className="form-grid" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="prod-name">Product Name *</label>
              <input
                id="prod-name"
                name="name"
                placeholder="Wireless Mouse"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="prod-category">Category *</label>
              <input
                id="prod-category"
                name="category"
                placeholder="Electronics"
                value={form.category}
                onChange={handleChange}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="prod-price">Price (INR) *</label>
              <input
                id="prod-price"
                name="price"
                type="number"
                min="1"
                step="0.01"
                placeholder="999"
                value={form.price}
                onChange={handleChange}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="prod-stock">Stock *</label>
              <input
                id="prod-stock"
                name="stock"
                type="number"
                min="0"
                step="1"
                placeholder="10"
                value={form.stock}
                onChange={handleChange}
                required
              />
            </div>
            <div className="field full">
              <label htmlFor="prod-desc">Description</label>
              <textarea
                id="prod-desc"
                name="description"
                rows="2"
                placeholder="Short description"
                value={form.description}
                onChange={handleChange}
              />
            </div>
            <div className="actions full">
              <button type="submit" className="btn-primary">
                {editingId ? "Update Product" : "Add Product"}
              </button>
              {editingId && (
                <button type="button" className="btn-secondary" onClick={cancelEdit}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="card">
          <h2>Products ({products.length})</h2>
          <div className="toolbar">
            <input
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button type="button" className="btn-primary" onClick={() => loadProducts(search)}>
              Search
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setSearch("");
                loadProducts("");
              }}
            >
              Reset
            </button>
          </div>

          {loading ? (
            <p className="muted" style={{ marginTop: "1rem" }}>Loading products...</p>
          ) : products.length === 0 ? (
            <p className="muted" style={{ marginTop: "1rem" }}>No products found.</p>
          ) : (
            <div className="product-grid">
              {products.map((product) => (
                <article key={product.id} className="product-card">
                  <span className="badge">{product.category}</span>
                  <h3>{product.name}</h3>
                  <div className="price">&#8377;{product.price}</div>
                  <p className="muted">Stock: {product.stock} units</p>
                  <p className="muted">{product.description || "No description"}</p>
                  <div className="actions" style={{ marginTop: "auto", paddingTop: "0.5rem" }}>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => startEdit(product)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn-danger"
                      onClick={() => handleDelete(product.id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </>
  );
}
