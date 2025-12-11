import Product from "../models/productModel.js";
import { validateProduct } from "../validation/productValidation.js";

import mongoose from "mongoose";


export const createProduct = async (req, res) => {
  try {
    const parsedBody = {
      ...req.body,
      sizes: req.body.sizes ? JSON.parse(req.body.sizes) : [],
      colors: req.body.colors ? JSON.parse(req.body.colors) : [],
      tags: req.body.tags ? JSON.parse(req.body.tags) : [],
      name: req.body.name?.trim() || "",
      detail: req.body.detail?.trim() || "",
      sku: req.body.sku?.trim() || "",
      category: req.body.category?.trim() || "",
      price: req.body.price ? Number(req.body.price) : 0,
    };

    const imagePaths = req.files
  ? req.files.map((f) => ({
      url: `uploads/${f.filename}`,
    }))
  : [];

    const createdBy = req.user?._id?.toString();

    if (!createdBy)
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Please log in again.",
      });

    const productData = { ...parsedBody, createdBy, images: imagePaths };

  const { error } = validateProduct(productData);
if (error) {
  const errors = error.details.map((d) => d.message); 
  return res.status(400).json({
    success: false,
    errors,
  });
    }

    const product = new Product(productData);
    await product.save();

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });
  } catch (err) {
    console.error("Error creating product:", err);
    res.status(500).json({
      success: false,
      message: "Error creating product",
      error: err.message,
    });
  }
};



export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid product ID" });
    }

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    if (product.createdBy.toString() !== req.user.id.toString()) {
      return res.status(401).json({ success: false, message: "Not authorized to delete this product" });
    }

    await Product.findByIdAndDelete(id);
    res.status(200).json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).json({
      success: false,
      message: "Error deleting product",
      error: error.message,
    });
  }
};


export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);
    if (!product)
      return res.status(404).json({ success: false, message: "Product not found" });

    const parsedBody = {
      ...req.body,
      sizes: req.body.sizes ? JSON.parse(req.body.sizes) : product.sizes,
      colors: req.body.colors ? JSON.parse(req.body.colors) : product.colors,
      tags: req.body.tags ? JSON.parse(req.body.tags) : product.tags,
      name: req.body.name?.trim() || product.name,
      detail: req.body.detail?.trim() || product.detail,
      sku: req.body.sku?.trim() || product.sku,
      category: req.body.category?.trim() || product.category,
      price: req.body.price ? Number(req.body.price) : product.price,
    };

    const imagePaths = req.files
      ? req.files.map((f) => ({ url: `uploads/${f.filename}` }))
      : [];

    const updatedImages = [...product.images, ...imagePaths];

    const updatedData = { 
      ...parsedBody, 
      images: updatedImages,
      createdBy: req.user._id.toString(), 
    };

    const { error } = validateProduct(updatedData);
    if (error) {
      const errors = error.details.map((d) => d.message);
      return res.status(400).json({ success: false, errors });
    }

    Object.assign(product, updatedData);
    await product.save();

    res.json({
      success: true,
      message: "Product updated successfully",
      data: product,
    });
  } catch (err) {
    console.error("Error updating product:", err);
    res.status(500).json({
      success: false,
      message: "Error updating product",
      error: err.message,
    });
  }
};



export const removeProductImage = async (req, res) => {
  try {
    const { id } = req.params;
    const { imageUrl } = req.body;

    if (!imageUrl) return res.status(400).json({ success: false, message: "Image URL is required." });

    const product = await Product.findById(id);
    if (!product) return res.status(404).json({ success: false, message: "Product not found." });

    product.images = product.images.filter(img => {
      if (typeof img === "string") return img !== imageUrl && img !== imageUrl.replace(/^https?:\/\/[^/]+\/?/, "");
      if (typeof img === "object" && img.url) return img.url !== imageUrl && img.url !== imageUrl.replace(/^https?:\/\/[^/]+\/?/, "");
      return true;
    });

    await product.save();
    res.status(200).json({ success: true, message: "Image removed successfully." });
  } catch (error) {
    console.error("Error removing image:", error);
    res.status(500).json({ success: false, message: "Error removing image from database." });
  }
};




export const getAllProducts = async (req, res) => {
  try {
    const { search, category, size, tag } = req.query; 

    let query = {};

    if (search) {
      query.$or = [
        { name: new RegExp(search, "i") },
        { category: new RegExp(search, "i") },
        { tags: { $in: [new RegExp(search, "i")] } },
        { sizes: { $in: [new RegExp(search, "i")] } },
      ];
    }

    if (category) {
      query.category = new RegExp(category, "i");
    }

    if (size) {
      query.sizes = { $in: [new RegExp(size, "i")] };
    }

    if (tag) {
      query.tags = { $in: [new RegExp(tag, "i")] };
    }

    const products = await Product.find(query).populate("createdBy", "email");

    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching products",
      error: error.message,
    });
  }
};


export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("createdBy", "email name role");

    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    res.status(200).json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching product",
      error: error.message,
    });
  }
};

export const getProductBySlug = async (req, res) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug }).populate("createdBy", "email name role");

    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    res.status(200).json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching product",
      error: error.message,
    });
  }
};


