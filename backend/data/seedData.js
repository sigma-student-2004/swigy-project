import dotenv from "dotenv";
dotenv.config();

import Product from "../model/productModel.js";
import connectDB from "../config/db.js";

const data = [
  { name: "Tomato", price: 20, img: "img", category: "vegetables" },
  { name: "Potato", price: 30, img: "img", category: "vegetables" },
  { name: "Apple", price: 100, img: "img", category: "fruits" },
  { name: "Banana", price: 40, img: "img", category: "fruits" },
];

const seedData = async () => {
  await connectDB();

  await Product.deleteMany();
  await Product.insertMany(data);

  console.log("Data Inserted ✅");
  process.exit();
};

seedData();