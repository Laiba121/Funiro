import React, { useEffect, useState } from "react";
import axios from "axios";
import { Product_Text } from "../../../../utils/constants/text";
import ProductCard from "./ProductCard";
import ActionButton from "../../ui/ActionButton";
import { useNavigate } from "react-router-dom";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function OurProducts() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  const handleShowMore = () => navigate("/shop");

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get(`${API_BASE_URL}/api/products`);
      if (data.success) setProducts(data.data);
      else setError("Failed to fetch products");
    } catch {
      setError("Error fetching products");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <section className="px-6 md:px-7 lg:px-11 xl:px-14 2xl:px-20 pt-0 pb-8 lg:pb-10 text-center bg-white">
      <div className="mb-5 md:mb-7 lg:mb-10">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
          {Product_Text.title}
        </h2>
      </div>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      <div className="flex flex-wrap justify-center gap-6">
        {products.length > 0 ? (
          products.slice(0, 8).map((product) => (
            <ProductCard key={product._id} product={product} />
          ))
        ) : (
          <p className="text-gray-500 italic">No products found</p>
        )}
      </div>

      <div className="mt-6">
        <ActionButton
          label="Show More"
          onClick={handleShowMore}
          className="border border-yellow-600 hover:cursor-pointer text-yellow-600 px-16 py-2 hover:bg-yellow-800 hover:text-white"
        />
      </div>
    </section>
  );
}
