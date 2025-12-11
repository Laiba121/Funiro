import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Cookies from "js-cookie";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const token = Cookies.get("token");
        const headers = {};
        if (token) headers.Authorization = `Bearer ${token}`;

        const { data } = await axios.get(
          `${API_BASE_URL}/api/products/slug/${slug}`,
          { headers }
        );

        if (data.success) {
          setProduct(data.data);
        } else {
          setError("Product not found");
        }
      } catch (err) {
        console.error("Error fetching product:", err.response?.data || err.message);
        setError("Error fetching product details");
      }
    };

    fetchProduct();
  }, [slug]);

  if (error)
    return <p className="text-red-600 text-center mt-6 font-semibold">{error}</p>;
  if (!product)
    return <p className="text-gray-500 text-center mt-6">Loading...</p>;

  return (
    <div className="max-w-5xl mx-auto p-6 bg-white shadow-lg rounded-xl my-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        {product.name}
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Product Info */}
        <div className="space-y-3">
          <p className="text-gray-700">
            <strong>Price:</strong>{" "}
            <span className="text-green-600 font-semibold">
              ${product.price}
            </span>
          </p>
          <p className="text-gray-700">
            <strong>Details:</strong> {product.detail}
          </p>
          <p className="text-gray-700">
            <strong>SKU:</strong> {product.sku}
          </p>
          <p className="text-gray-700">
            <strong>Category:</strong> {product.category || "N/A"}
          </p>
          <p className="text-gray-700">
            <strong>Sizes:</strong> {product.sizes?.join(", ") || "N/A"}
          </p>
          <p className="text-gray-700">
            <strong>Tags:</strong> {product.tags?.join(", ") || "N/A"}
          </p>

          <div className="flex items-center gap-3 flex-wrap">
            <strong>Colors:</strong>
            {product.colors && product.colors.length > 0 ? (
              <div className="flex gap-2 flex-wrap">
                {product.colors.map((color, i) => (
                  <span
                    key={i}
                    className="w-5 h-5 rounded-full border border-gray-300"
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                ))}
              </div>
            ) : (
              <span className="text-gray-400 text-sm">N/A</span>
            )}
          </div>

          <p className="text-gray-700">
            <strong>Created By:</strong> {product.createdBy?.email || "N/A"}
          </p>
        </div>

        {/* Images */}
        {product.images && product.images.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-3">Images</h2>
            <div className="flex flex-wrap gap-3">
              {product.images.map((img, i) => {
                const imageUrl = img.url
                  ? `${API_BASE_URL}/${img.url}`
                  : `${API_BASE_URL}/${img}`;
                return (
                  <img
                    key={i}
                    src={imageUrl}
                    alt={`Product ${i + 1}`}
                    className="w-32 h-32 object-cover rounded-lg border border-gray-200 hover:scale-105 transition-transform duration-200"
                  />
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
