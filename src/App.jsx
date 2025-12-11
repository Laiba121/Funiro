import React from "react";
import Header from "./components/layout/Header";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import SignIn from "./api/SignIn";
import SignUp from "./api/SignUp";
import SingleProduct from "./pages/SingleProduct";
import CreateProduct from "./api/CreateProduct";
import AllProducts from "./api/AllProducts";
import ProductDetails from "./api/ProductDetails";
import Footer from "./components/layout/Footer";
import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";
import UpdateProduct from "./api/UpdateProduct";
import ChatPage from "./pages/ChatPage";

export default function App() {
  return (
    <>
      <Header />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:slug" element={<SingleProduct />} />
        <Route path="/createproduct" element={<CreateProduct />} />
        <Route path="/allproducts" element={<AllProducts />} />
        <Route path="/product-details/:slug" element={<ProductDetails />} />
        <Route path="/update-product/:slug" element={<UpdateProduct />} />
        <Route path="/chat" element={<ChatPage />} />
      </Routes>
      <Footer />
    </>
  );
}
