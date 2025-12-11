import express from "express";
import { deleteProduct } from "../../controllers/productController.js";
import protect from "../../middleware/authMiddleware.js";

const router = express.Router();
router.delete("/:id", protect, deleteProduct);

export default router;

