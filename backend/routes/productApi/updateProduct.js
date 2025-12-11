import express from "express";
import multer from "multer";
import { updateProduct, removeProductImage } from "../../controllers/productController.js";
import protect from "../../middleware/authMiddleware.js";
import upload from "../../middleware/uploadMiddleware.js";

const router = express.Router();

// Multer handler
const handleMulterError = (req, res, next) => {
  upload.array("images", 5)(req, res, (err) => {
    if (err instanceof multer.MulterError)
      return res.status(400).json({ success: false, message: err.message });
    if (err) return res.status(400).json({ success: false, message: err.message });
    next();
  });
};

// Update product by ID
router.put("/update/:id", protect, handleMulterError, updateProduct);

// Remove image
router.post("/:id/remove-image", protect, express.json(), removeProductImage);

export default router;
