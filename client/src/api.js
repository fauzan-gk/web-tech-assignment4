import axios from "axios";

// All calls go to /api, which Vite proxies to the Express server on port 5000
const api = axios.create({ baseURL: "/api" });

export const getProducts = () => api.get("/products").then((res) => res.data);

export const addProduct = (product) =>
  api.post("/products", product).then((res) => res.data);

export const deleteProduct = (id) =>
  api.delete(`/products/${id}`).then((res) => res.data);
