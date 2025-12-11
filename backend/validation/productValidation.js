import Joi from "joi";
import mongoose from "mongoose";

export const validateProduct = (data) => {
  const schema = Joi.object({
    name: Joi.string()
      .pattern(/^(?=.*[A-Za-z])[A-Za-z0-9\s-]{2,30}$/)
      .required()
      .messages({
        "string.base": "Name must contain letters",
        "string.empty": "Name cannot be empty",
        "string.pattern.base": "Name must contain letters and can include numbers (max 30 characters)",
        "any.required": "Name is required",
      }),

   price: Joi.alternatives()
  .try(Joi.string().pattern(/^(?!.*[eE+\-])\d+(\.\d{1,2})?$/), Joi.number())
  .required()
  .messages({
    "any.required": "Price is required",
  }),


    detail: Joi.string().allow(""),

    sku: Joi.string()
      .pattern(/^[0-9]*$/)
      .allow("")
      .messages({
        "string.pattern.base": "SKU must be numeric",
      }),

    category: Joi.string()
      .pattern(/^(?=.*[A-Za-z])[A-Za-z0-9\s-]*$/)
      .required()
      .messages({
        "string.base": "Category must be a string",
        "string.empty": "Category cannot be empty",
        "string.pattern.base": "Category must contain letters and can include numbers",
        "any.required": "Category is required",
      }),

    sizes: Joi.array()
      .items(Joi.string())
      .min(1)
      .messages({
        "array.base": "Sizes must be an array of strings",
        "array.min": "At least one size is required",
      }),

    colors: Joi.array()
      .items(Joi.string())
      .min(1)
      .messages({
        "array.base": "Colors must be an array of strings or hex codes",
        "array.min": "At least one color is required",
      }),

    tags: Joi.array()
      .items(Joi.string().pattern(/^[A-Za-z]+$/))
      .min(1)
      .messages({
        "array.base": "Tags must be an array of strings",
        "array.min": "At least one tag is required",
        "string.pattern.base": "Each tag must only contain letters",
      }),

    images: Joi.array().items(
      Joi.object({
        url: Joi.string().required().messages({
          "string.base": "Each image URL must be a string",
          "any.required": "Image URL is required",
        }),
      })
    ),

    createdBy: Joi.string().required().messages({
      "any.required": "CreatedBy is required",
      "string.base": "CreatedBy must be a string",
    }),
  });

  return schema.validate(data, { abortEarly: false });
};

export const validateProductId = (id) => {
  if (!id) return { error: "Product ID is required" };
  if (!mongoose.Types.ObjectId.isValid(id))
    return { error: "Invalid product ID format" };
  return { error: null };
};
