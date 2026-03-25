import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import employeeRouter from "./route/employeeRoute.js";

dotenv.config();

const app = express();

app.use(express.json());

// connect database
connectDB();

const PORT = process.env.PORT || 5000;

app.use("/api", employeeRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});