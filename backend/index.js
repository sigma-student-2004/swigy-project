import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import employeeRouter from "./route/employeeRoute.js";
import otpRouter from "./route/otpRoute.js";
import cors from "cors";
import router from "./route/productRoute.js";


dotenv.config();

const app = express();

// middleware
app.use(express.json());

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

// DB connect
connectDB();

// routes
app.use("/api", employeeRouter);
app.use("/api", otpRouter);
app.use("/api/products",router)

// server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});