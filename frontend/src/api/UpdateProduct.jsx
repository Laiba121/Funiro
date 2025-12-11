import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Select from "react-select";
import { ChromePicker } from "react-color";
import { ProductIcons } from "../components/ui/AppIcons";
import Cookies from "js-cookie";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const UpdateProduct = () => {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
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
  const [existingImages, setExistingImages] = useState([]);
  const [previewImages, setPreviewImages] = useState([]);
  const [message, setMessage] = useState("");

  const colorPickerRef = useRef(null);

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

  // Close color picker when clicked outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (colorPickerRef.current && !colorPickerRef.current.contains(e.target)) {
        setColorPickerVisible(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch product details
  useEffect(() => {
    const fetchProduct = async () => {
      const { data } = await axios.get(`${API_BASE_URL}/api/products/slug/${slug}`);
      if (data.success) {
        const p = data.data;
        setProduct(p);
        setFormData({
          name: p.name || "",
          price: p.price || "",
          detail: p.detail || "",
          sku: p.sku || "",
        });
        setSizes(p.sizes || []);
        setColors(p.colors || []);
        setTags((p.tags || []).map((t) => ({ value: t, label: t })));
        setCategory(p.category ? { value: p.category, label: p.category } : null);

        // Prepare existing images
        const urls = (p.images || []).map((img) => {
          const imagePath = img.url ? img.url : img;
          return imagePath.startsWith("http") ? imagePath : `${API_BASE_URL}/${imagePath}`;
        });
        setExistingImages(urls);
        setPreviewImages(urls);
      }
    };
    fetchProduct();
  }, [slug]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const toggleSelection = (list, setList, item) => {
    setList((prev) => (prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]));
  };

  const handleColorSelect = (c) => {
    if (!colors.includes(c.hex)) setColors([...colors, c.hex]);
  };

  const removeColor = (hex) => setColors(colors.filter((c) => c !== hex));

  // Handle new image uploads
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    const totalCount = existingImages.length + images.length + files.length;

    if (totalCount > 5) {
      alert(`You can upload up to 5 images in total (current total: ${existingImages.length + images.length})`);
      return;
    }

    const newImages = files.map((file) => ({ file, preview: URL.createObjectURL(file) }));
    setImages((prev) => [...prev, ...newImages]);
    setPreviewImages((prev) => [...prev, ...newImages.map((i) => i.preview)]);
  };

  // Remove image 
  const removeImage = async (index) => {
    const imageToRemove = previewImages[index];

    if (existingImages.includes(imageToRemove)) {
      try {
        const token = Cookies.get("token");
        await axios.post(
          `${API_BASE_URL}/api/products/${product._id}/remove-image`,
          { imageUrl: imageToRemove },
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );
        setExistingImages(existingImages.filter((img) => img !== imageToRemove));
      } catch (err) {
        console.error("Error removing image from DB:", err.response?.data || err.message);
      }
    } else {
      setImages(images.filter((imgObj) => imgObj.preview !== imageToRemove));
    }

    setPreviewImages(previewImages.filter((_, i) => i !== index));
  };

  // Submit form
const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const token = Cookies.get("token");
    const data = new FormData();

    Object.entries(formData).forEach(([k, v]) => data.append(k, v));
    data.append("sizes", JSON.stringify(sizes));
    data.append("tags", JSON.stringify(tags.map((t) => t.value)));
    data.append("colors", JSON.stringify(colors));
    data.append("category", category?.value || "");

    images.forEach((imgObj) => data.append("images", imgObj.file));

    const res = await axios.put(
      `${API_BASE_URL}/api/products/update/${product._id}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );

    if (res.data.success) setMessage("Product updated successfully!");
    else setMessage("Failed to update product.");
  } catch (err) {
    console.error("Update error:", err.response?.data || err.message);
    setMessage("Error updating product.");
  }
};


  if (!product) return <p className="text-center mt-10">Loading product...</p>;

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow-md rounded-lg m-10">
      <h2 className="text-2xl font-bold mb-6 text-center">Update Product</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {["name", "price", "sku"].map((field) => (
          <input
            key={field}
            type="text"
            name={field}
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            value={formData[field]}
            maxLength={field === "name" ? 30 : undefined}
            onChange={(e) => {
              if (field === "price") {
                const value = e.target.value;
                if (/^[0-9]*\.?[0-9]*$/.test(value) || value === "") {
                  setFormData({ ...formData, [field]: value });
                }
              } else handleChange(e);
            }}
            onKeyDown={(e) => {
              if (field === "price" && ["e", "E", "+", "-"].includes(e.key)) e.preventDefault();
            }}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required={field !== "sku"}
          />
        ))}

        <textarea
          name="detail"
          value={formData.detail}
          onChange={handleChange}
          placeholder="Product details"
          className="w-full px-4 py-2 border rounded-md"
          rows="3"
        />

        {/* sizes */}
        <div>
          <label className="font-semibold">Sizes:</label>
          <div className="flex flex-wrap gap-2 mt-2">
            {availableSizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => toggleSelection(sizes, setSizes, s)}
                className={`px-3 py-1 border rounded-md ${
                  sizes.includes(s) ? "bg-indigo-600 text-white" : "text-gray-700"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* category and tags */}
        <Select options={categoryOptions} value={category} onChange={setCategory} placeholder="Select category" />
       {/* Tags (Editable + Predefined) */}
<div className="mt-4">
  <label className="block text-gray-700 font-medium mb-2">Tags</label>

  {/* Input to add custom tags */}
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

  {/* Predefined tags */}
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

  {/* Selected tags */}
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


        {/* colors */}
        <div className="mb-4 relative" ref={colorPickerRef}>
          <div className="flex justify-between items-center">
            <label>Colors:</label>
            <button
              type="button"
              onClick={() => setColorPickerVisible(!colorPickerVisible)}
              className="bg-indigo-600 text-white p-2 rounded-md"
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
                className="w-6 h-6 rounded-full border cursor-pointer"
                style={{ backgroundColor: c }}
              ></div>
            ))}
          </div>
        </div>

        {/* image preview */}
        <div className="flex flex-wrap gap-2 mt-3">
          {previewImages.map((src, i) => (
            <div key={i} className="relative">
              <img src={src} alt={`Preview ${i}`} className="w-20 h-20 object-cover rounded-md border" />
              <button
                type="button"
                onClick={() => removeImage(i)}
                className="absolute -top-2 -right-2 bg-black text-white rounded-full w-5 h-5"
              >
                ×
              </button>
            </div>
          ))}
        </div>

        <input type="file" name="images" multiple accept="image/*" onChange={handleImageChange} />

        <button type="submit" className="w-full py-2 bg-indigo-600 text-white font-semibold rounded-md">
          Update Product
        </button>
      </form>

      {message && <p className="mt-4 text-center">{message}</p>}
    </div>
  );
};

export default UpdateProduct;
