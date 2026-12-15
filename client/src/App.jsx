import { useEffect, useState } from "react";
import ProductForm from "./components/ProductForm.jsx";
import ProductList from "./components/ProductList.jsx";
import { addProduct, deleteProduct, getProducts } from "./api.js";

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadProducts = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      setError("Could not load products. Make sure the Express server is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleAdd = async (product) => {
    setError("");
    setNotice("");
    try {
      const saved = await addProduct(product);
      setProducts((list) => [saved, ...list]);
      setNotice(`"${saved.name}" was added to the database.`);
    } catch (err) {
      setError(err.response?.data?.message || "Could not add the product.");
    }
  };

  const handleDelete = async (id) => {
    setError("");
    setNotice("");
    try {
      const removed = products.find((item) => item._id === id);
      await deleteProduct(id);
      setProducts((list) => list.filter((item) => item._id !== id));
      setNotice(`"${removed.name}" was deleted from the database.`);
    } catch (err) {
      setError("Could not delete the product.");
    }
  };

  const totalValue = products.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="app">
      <header className="topbar">
        <div>
          <p className="eyebrow">Web Technologies · Assignment No. 4</p>
          <h1>Product Management System</h1>
          <p className="subtitle">
            React.js frontend · Node.js and Express.js API · MongoDB database
          </p>
        </div>
        <span className="status-pill">
          <span className="dot" /> MERN Stack
        </span>
      </header>

      <section className="stats">
        <div className="stat">
          <span className="stat-label">Total Products</span>
          <strong>{products.length}</strong>
        </div>
        <div className="stat">
          <span className="stat-label">Total Inventory Value</span>
          <strong>PKR {totalValue.toLocaleString()}</strong>
        </div>
        <div className="stat">
          <span className="stat-label">API Base URL</span>
          <strong className="mono">/api/products</strong>
        </div>
      </section>

      {error && <p className="alert error">{error}</p>}
      {notice && <p className="alert success">{notice}</p>}

      <main className="grid">
        <section className="card">
          <h2>Add New Product</h2>
          <ProductForm onAdd={handleAdd} />
        </section>

        <section className="card">
          <h2>Product List</h2>
          {loading ? (
            <p className="hint">Loading products from MongoDB...</p>
          ) : (
            <ProductList products={products} onDelete={handleDelete} />
          )}
        </section>
      </main>

      <footer className="footer">
        Frontend (port 3000) sends Axios requests to Express (port 5000), and
        Express reads and writes documents in MongoDB with Mongoose.
      </footer>
    </div>
  );
}
