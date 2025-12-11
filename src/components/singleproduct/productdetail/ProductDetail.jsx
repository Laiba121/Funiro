import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../../../store/slices/cartSlice";
import axios from "axios";
import Cookies from "js-cookie";

import ProductImages from "./ProductImage";
import ProductInfo from "./ProductInfo";
import ProductSizes from "./ProductSizes";
import ProductColors from "./ProductColors";
import ProductActions from "./ProductActions";
import ProductExtraInfo from "./ProductExtraInfo";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function SingleProduct() {
  const { slug } = useParams();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const token = Cookies.get("token");
        const headers = token ? { Authorization: `Bearer ${token}` } : {};

        const { data } = await axios.get(
          `${API_BASE_URL}/api/products/slug/${slug}`,
          { headers }
        );

        if (data.success) {
          setProduct(data.data);
         setMainImage(data.data.images[0]?.url?.startsWith("http") 
  ? data.data.images[0].url 
  : `${API_BASE_URL}/${data.data.images[0]?.url}`);

        } else {
          setError("Product not found");
        }
      } catch (err) {
        console.error("Error fetching product:", err.response?.data || err.message);
        setError(err.response?.data?.message || "Error fetching product details");
      }
    };

    fetchProduct();
  }, [slug]);

  if (error)
    return <p className="text-red-600 text-center mt-6 font-semibold">{error}</p>;
  if (!product) return <p className="text-gray-500 text-center mt-6">Loading...</p>;

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, quantity }));
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 lg:gap-10 px-6 lg:px-10 xl:px-28 py-10">
      <ProductImages
        images={product.images}
        mainImage={mainImage}
        setMainImage={setMainImage}
        name={product.name}
      />

      <div className="flex rounded-lg lg:mr-10">
        <img
          src={mainImage}
          alt={product.name}
          className="w-[400px] lg:w-[450px] h-[450px] lg:h-[490px] object-cover rounded-lg"
        />
      </div>

      <div className="flex-1">
        <ProductInfo
          name={product.name}
          price={product.price}
          rating={product.rating}
          reviews={product.reviews}
          detail={product.detail}
        />

        <ProductSizes sizes={product.sizes || []} />
        <ProductColors colors={product.colors || []} />
        <ProductActions
          quantity={quantity}
          setQuantity={setQuantity}
          onAddToCart={handleAddToCart}
        />
        <ProductExtraInfo
          sku={product.sku}
          category={product.category}
          tags={product.tags}
          createdBy={product.createdBy}
        />
      </div>
    </div>
  );
}
