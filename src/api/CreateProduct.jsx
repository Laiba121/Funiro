import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { ChromePicker } from "react-color";
import Select from "react-select";
import { ProductIcons } from "../components/ui/AppIcons";
import Cookies from "js-cookie";



const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const ProductUpload = () => {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    detail: "",
    sku: "",
  });

  const [sizes, setSizes] = useState([]);
  const [category, setCategory] = useState(null);
  const [tags, setTags] = useState([]);
  const [colors, setColors] = useState([]);
  const [colorPickerVisible, setColorPickerVisible] = useState(false);
  const [images, setImages] = useState([]);
  const [previewImages, setPreviewImages] = useState([]);
  const [message, setMessage] = useState("");

  const colorPickerRef = useRef(null);

  // Close color picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (colorPickerRef.current && !colorPickerRef.current.contains(event.target)) {
        setColorPickerVisible(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const availableSizes = ["XS", "S", "M", "L", "XL", "XXL"];

  const categoryOptions = [
    { value: "chair", label: "Chair" },
    { value: "table", label: "Table" },
    { value: "bed", label: "Bed" },
    { value: "sofa", label: "Sofa" },
    { value: "wardrobe", label: "Wardrobe" },
    { value: "lamp", label: "Lamp" },
  ];

  const tagOptions = [
    { value: "bedroom", label: "Bedroom" },
    { value: "interior", label: "Interior" },
    { value: "sofa", label: "Sofa" },
    { value: "table", label: "Table" },
    { value: "modern", label: "Modern" },
    { value: "bed", label: "Bed" },
    { value: "furniture", label: "Furniture" },
    { value: "luxury", label: "Luxury" },
  ];

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const toggleSelection = (list, setList, item) => {
    setList((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  // Multi-color handlers
  const handleColorSelect = (c) => {
    if (!colors.includes(c.hex)) {
      setColors([...colors, c.hex]);
    }
  };

  const removeColor = (hex) => {
    setColors(colors.filter((c) => c !== hex));
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    if (images.length + files.length > 5) {
      alert("You can upload up to 5 images only.");
      return;
    }
    const updated = [...images, ...files];
    setImages(updated);
    setPreviewImages(updated.map((file) => URL.createObjectURL(file)));
  };

  const removeImage = (index) => {
    const updated = images.filter((_, i) => i !== index);
    setImages(updated);
    setPreviewImages(updated.map((file) => URL.createObjectURL(file)));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!category) {
      alert("Please select a category!");
      return;
    }

    try {
      const data = new FormData();

      // Simple fields
      Object.entries(formData).forEach(([key, value]) => data.append(key, value));

      data.append("sizes", JSON.stringify(sizes));
      data.append("tags", JSON.stringify(tags.map(t => t.value)));
      data.append("colors", JSON.stringify(colors));

      data.append("category", category.value);

      // Images
      images.forEach(img => data.append("images", img));

      const token = Cookies.get("token");

      if (!token) return alert("Please log in to upload products.");

      const res = await axios.post(`${API_BASE_URL}/api/products/create`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      setMessage(res.data.message || "Product uploaded successfully!");
      setFormData({ name: "", price: "", detail: "", sku: "" });
      setSizes([]);
      setCategory(null);
      setTags([]);
      setColors([]);
      setImages([]);
      setPreviewImages([]);
    } catch (err) {
      console.error("Upload error:", err.response?.data || err.message);
      setMessage(err.response?.data?.message || "Error creating product.");
    }
  };




  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow-md rounded-lg m-10">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
        Create Product
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {["name", "price", "sku"].map((field) => (
          <input
  key={field}
  type={field === "price" ? "text" : "text"} 
  name={field}
  placeholder={
    field === "sku"
      ? "SKU"
      : `Product ${field.charAt(0).toUpperCase() + field.slice(1)}`
  }
  value={formData[field]}
  maxLength={field === "name" ? 30 : undefined} 
  onChange={(e) => {
    if (field === "price") {
      const value = e.target.value;

      if (/^[0-9]*\.?[0-9]*$/.test(value) || value === "") {
        setFormData({ ...formData, [field]: value });
      }
    } else {
      handleChange(e);
    }
  }}
  onKeyDown={(e) => {
    if (field === "price" && ["e", "E", "+", "-"].includes(e.key)) {
      e.preventDefault();
    }
  }}
  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
  required={field !== "sku"}
/>


        ))}

        {/* Product Details */}
        <textarea
          name="detail"
          placeholder="Product Details"
          value={formData.detail}
          onChange={handleChange}
          rows="3"
          className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
        ></textarea>

        {/* Sizes */}
        <div>
          <label className="font-semibold text-gray-700 block mb-2">Sizes:</label>
          <div className="flex flex-wrap gap-2">
            {availableSizes.map((size) => (
              <button
                type="button"
                key={size}
                onClick={() => toggleSelection(sizes, setSizes, size)}
                className={`px-3 py-1 rounded-md border text-sm ${sizes.includes(size)
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "border-gray-300 text-gray-700"
                  }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Category</label>
          <Select
            options={categoryOptions}
            value={category}
            onChange={(selected) => setCategory(selected)}
            placeholder="Select a category..."
            className="w-full"
            isClearable={false}
          />

        </div>

      {/* Tags */}
<div>
  <label className="block text-gray-700 font-medium mb-2">Tags</label>

  {/* Input to add custom tag */}
  <div className="flex gap-2 mb-3">
    <input
      type="text"
      placeholder="Type a tag and press Enter"
      className="flex-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
      onKeyDown={(e) => {
        if (e.key === "Enter" && e.target.value.trim() !== "") {
          e.preventDefault();
          const newTag = e.target.value.trim();
          if (!tags.some((t) => t.value === newTag)) {
            setTags([...tags, { value: newTag, label: newTag }]);
          }
          e.target.value = "";
        }
      }}
    />
  </div>

  {/* Predefined tag buttons */}
  <div className="flex flex-wrap gap-2 mb-3">
    {tagOptions.map((tag) => (
      <button
        type="button"
        key={tag.value}
        onClick={() => {
          if (!tags.some((t) => t.value === tag.value)) {
            setTags([...tags, tag]);
          }
        }}
        className={`px-3 py-1 rounded-md border text-sm ${
          tags.some((t) => t.value === tag.value)
            ? "bg-indigo-600 text-white border-indigo-600"
            : "border-gray-300 text-gray-700"
        }`}
      >
        {tag.label}
      </button>
    ))}
  </div>

  {/* Display selected tags */}
  <div className="flex flex-wrap gap-2">
    {tags.map((t) => (
      <div
        key={t.value}
        className="flex items-center gap-1 bg-indigo-100 text-indigo-700 px-2 py-1 rounded-md"
      >
        <span>{t.label}</span>
        <button
          type="button"
          onClick={() => setTags(tags.filter((tag) => tag.value !== t.value))}
          className="text-indigo-700 hover:text-indigo-900 font-bold"
        >
          ×
        </button>
      </div>
    ))}
  </div>
</div>


        {/* Colors */}
        <div className="mb-4 relative" ref={colorPickerRef}>
          <div className="flex justify-between items-center">
            <label className="font-semibold text-gray-700">Colors:</label>
            <button
              type="button"
              onClick={() => setColorPickerVisible(!colorPickerVisible)}
              className="bg-indigo-600 text-white p-2 rounded-md hover:bg-indigo-700 transition"
            >
              <ProductIcons.Color size={18} />
            </button>
          </div>

          {colorPickerVisible && (
            <div className="absolute right-0 mt-2 z-20 shadow-lg">
              <ChromePicker color="#000" onChangeComplete={handleColorSelect} />
            </div>
          )}

          <div className="flex gap-2 mt-2 flex-wrap">
            {colors.map((c) => (
              <div
                key={c}
                onClick={() => removeColor(c)}
                className="w-6 h-6 rounded-full border cursor-pointer hover:scale-110 transition"
                style={{ backgroundColor: c }}
                title="Click to remove"
              ></div>
            ))}
          </div>
        </div>

        {/* Images */}
        <div className="flex flex-wrap gap-2 mt-3">
          {previewImages.map((src, index) => (
            <div key={index} className="relative">
              <img
                src={src}
                alt={`Preview ${index + 1}`}
                className="w-20 h-20 object-cover rounded-md border"
              />
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute -top-2 -right-2 bg-black text-white rounded-full w-5 h-5 flex items-center justify-center text-sm"
              >
                ×
              </button>
            </div>
          ))}
        </div>

        <input
          type="file"
          name="images"
          multiple
          accept="image/*"
          onChange={handleImageChange}
          className="w-full"
        />

        <button
          type="submit"
          className="w-full py-2 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 transition"
        >
          Upload Product
        </button>
      </form>

      {message && <p className="mt-4 text-center text-green-600 font-medium">{message}</p>}
    </div>
  );
};

export default ProductUpload;
