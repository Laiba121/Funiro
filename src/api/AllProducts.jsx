import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { ProductIcons } from "../components/ui/AppIcons";
import Cookies from "js-cookie";


const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;



const AllProducts = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get(`${API_BASE_URL}/api/products`);

      if (data.success) {
        setProducts(data.data);
      } else {
        setError("Failed to fetch products");
      }
    } catch (err) {
      setError("Error fetching products");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const confirmDelete = (id) => {
    setProductToDelete(id);
    setShowModal(true);
  };

  const handleDelete = async () => {
    try {
      const token = Cookies.get("token");

      const { data } = await axios.delete(
        `${API_BASE_URL}/api/products/${productToDelete}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );



      if (data.success) {
        setShowModal(false);
        setProductToDelete(null);
        fetchProducts();
      } else {
        alert(data.message || "Failed to delete product");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Error deleting product");
    }
  };

  const handleUpdate = (slug) => {
    navigate(`/update-product/${slug}`);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">All Products</h2>
        <button
          onClick={() => navigate("/createproduct")}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
        >
          + Create New Product
        </button>
      </div>

      {error && <p className="text-red-600 text-center mb-4">{error}</p>}

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-200 bg-white rounded-lg">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="py-3 px-4 text-left">Image</th>
              <th className="py-3 px-4 text-left">Name</th>
              <th className="py-3 px-4 text-left">Price</th>
              <th className="py-3 px-4 text-left">Category</th>
              <th className="py-3 px-4 text-left">Sizes</th>
              <th className="py-3 px-4 text-left">Colors</th>
              <th className="py-3 px-4 text-left">Tags</th>
              <th className="py-3 px-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.length > 0 ? (
              products.map((product, index) => (
                <tr
                  key={product._id}
                  className={`border-t ${index % 2 === 0 ? "bg-white" : "bg-gray-50"
                    }`}
                >
                  <td className="py-2 px-4">
                    {product.images && product.images.length > 0 ? (
                      <img
                        src={
                          product.images && product.images.length > 0
                            ? `${API_BASE_URL}/${product.images[0].url || product.images[0]}`
                            : ""
                        }
                        alt={product.name}
                        className="w-12 h-12 object-cover rounded-md"
                      />

                    ) : (
                      <span className="text-gray-400 text-sm">No Image</span>
                    )}
                  </td>

                  <td className="py-2 px-4 font-medium text-gray-800">
                    <Link
                      to={`/product-details/${product.slug}`}
                      className="text-blue-600 hover:underline"
                    >
                      {product.name}
                    </Link>
                  </td>

                  <td className="py-2 px-4">${product.price}</td>
                  <td className="py-2 px-4">{product.category || "N/A"}</td>
                  <td className="py-2 px-4">
                    {product.sizes?.join(", ") || "N/A"}
                  </td>
                  <td className="py-2 px-4">
                    {product.colors && product.colors.length > 0 ? (
                      <div className="flex gap-2 flex-wrap">
                        {product.colors.map((color, i) => (
                          <span
                            key={i}
                            className="w-5 h-5 rounded-full border border-gray-300"
                            style={{ backgroundColor: color }}
                            title={color}
                          ></span>
                        ))}
                      </div>
                    ) : (
                      <span className="text-gray-400 text-sm">N/A</span>
                    )}
                  </td>

                  <td className="py-2 px-4">
                    {product.tags?.join(", ") || "N/A"}
                  </td>

                  <td className="py-2 px-4 text-center space-x-3">
                    <button
                      onClick={() => navigate(`/product-details/${product.slug}`)}
                      className="p-2 rounded-full hover:bg-amber-100 text-amber-600 hover:text-amber-800 transition"
                      title="View Product"
                    >
                      <ProductIcons.Details size={18} />
                    </button>


                    <button
                      onClick={() => handleUpdate(product.slug)}
                      className="p-2 rounded-full hover:bg-blue-100 text-blue-600 hover:text-blue-800 transition"
                      title="Edit Product"
                    >
                      <ProductIcons.Update size={18} />
                    </button>

                    <button
                      onClick={() => confirmDelete(product._id)}
                      className="p-2 rounded-full hover:bg-red-100 text-red-600 hover:text-red-800 transition"
                      title="Delete Product"
                    >
                      <ProductIcons.Delete size={18} />
                    </button>
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="8"
                  className="text-center py-6 text-gray-500 italic"
                >
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-80">
            <h3 className="text-lg font-semibold text-gray-800 mb-3 text-center">
              Confirm Deletion
            </h3>
            <p className="text-gray-600 text-center mb-5">
              Are you sure you want to delete this product?
            </p>
            <div className="flex justify-center space-x-3">
              <button
                onClick={() => setShowModal(false)}
                className="bg-gray-300 text-gray-700 px-4 py-1 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllProducts;
