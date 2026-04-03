import express from "express";
import {getAllProducts,getProductsByCategory} from "../controller/productController.js";

const router = express.Router();

router.get("/", getAllProducts);
router.get("/:category", getProductsByCategory);

export default router;