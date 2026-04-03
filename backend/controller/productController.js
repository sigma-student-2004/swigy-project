import Product from "../models/productModel.js";

// all products
export const getAllProducts = async (req, res) => {
  const data = await Product.find();
  res.json(data);
};

// category wise
export const getProductsByCategory = async (req, res) => {
  const { category } = req.params;

  const data = await Product.find({
    category: { $regex: category, $options: "i" }
  });

  res.json(data);
};