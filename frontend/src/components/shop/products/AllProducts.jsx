import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import ProductCard from "../../home/products/ProductCard";
import Pagination from "./Pagination";
import FilterSlide from "../FilterSlide";
import { AllProducts_Text } from "../../../../utils/constants/text";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function AllProducts() {
  const [products, setProducts] = useState([]);
  const [visibleProducts, setVisibleProducts] = useState([]);
  const [error, setError] = useState("");
  const [hasMore, setHasMore] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [filterSize, setFilterSize] = useState("");
  const [filterTag, setFilterTag] = useState("");

  const productsPerLoad = 8;
  const loadIndex = useRef(0);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const params = {};
        if (searchTerm) params.search = searchTerm;
        if (filterCategory) params.category = filterCategory;
        if (filterSize) params.size = filterSize;
        if (filterTag) params.tag = filterTag;

        const { data } = await axios.get(`${API_BASE_URL}/api/products`, { params });

        if (data.success) {
          setProducts(data.data);
          setError("");
        } else {
          setError("Failed to fetch products");
        }
      } catch {
        setError("Error fetching products");
      }
    };

    fetchProducts();
  }, [searchTerm, filterCategory, filterSize, filterTag]);

  useEffect(() => {
    loadIndex.current = 0;
    const firstBatch = products.slice(0, productsPerLoad);
    setVisibleProducts(firstBatch);
    setHasMore(products.length > productsPerLoad);
  }, [products]);

  const loadMoreProducts = () => {
    const nextProducts = products.slice(
      loadIndex.current + productsPerLoad,
      loadIndex.current + productsPerLoad * 2
    );
    setVisibleProducts((prev) => [...prev, ...nextProducts]);
    loadIndex.current += productsPerLoad;
    if (loadIndex.current + productsPerLoad >= products.length) setHasMore(false);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    if (name === "search") setSearchTerm(value);
    if (name === "category") setFilterCategory(value);
    if (name === "size") setFilterSize(value);
    if (name === "tag") setFilterTag(value);
  };

  return (
    <>
      <FilterSlide
        searchTerm={searchTerm}
        filterCategory={filterCategory}
        filterSize={filterSize}
        filterTag={filterTag}
        onFilterChange={handleFilterChange}
      />

      <div className="px-6 md:px-10 lg:px-20 py-10 bg-[#fdfbf9] min-h-screen">
        {error && <p className="text-red-600 mb-4 text-center">{error}</p>}

<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 justify-items-start w-full">
  {visibleProducts.length > 0 ? (
    visibleProducts.map((product) => (
      <ProductCard key={product._id} product={product} />
    ))
  ) : (
    <p className="text-gray-500 italic">{AllProducts_Text.nofound}</p>
  )}
</div>




        <Pagination hasMore={hasMore} onLoadMore={loadMoreProducts} />

        {hasMore && (
          <p className="text-center mt-8 text-gray-500">
            {AllProducts_Text.loading}
          </p>
        )}
      </div>
    </>
  );
}
