import api from "../api.js";

// all products
export const getAllProducts = async () => {
  const res = await api.get("/products");
  return res.data;
};

// category wise
export const getProductsByCategory = async (category) => {
  const res = await api.get(`/products/${category}`);
  return res.data;
};