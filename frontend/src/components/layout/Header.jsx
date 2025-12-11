import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleCart } from "../../store/slices/cartSlice";
import Logo from "../ui/Logo";
import Menu from "../ui/Menu";
import IconButton from "../ui/IconButton";
import { AppIcons } from "../ui/AppIcons";
import { HEADER_TEXT } from "../../../utils/constants/text";
import CartSidebar from "../cart/cartSidebar";

export default function Header() {
  const [open, setOpen] = useState(false);
  const isCartOpen = useSelector((state) => state.cart.isCartOpen);
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();

  const totalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="flex items-center justify-between px-2 sm:px-5 py-2 md:px-8 md:py-3 lg:px-15 lg:py-5 shadow relative">
      {/* Logo */}
      <Logo src="/images/logo.png" title={HEADER_TEXT.logoTitle} />

      {/* Desktop Menu */}
      <div className="hidden sm:block">
        <Menu items={HEADER_TEXT.menu} />
      </div>

      {/* Right Icons */}
      <div className="flex gap-2 sm:gap-4 md:gap-5 lg:gap-6 items-center">
        <IconButton icon={AppIcons.User} />
        <IconButton icon={AppIcons.Search} />
        <IconButton icon={AppIcons.Heart} />

        <div className="relative hover:cursor-pointer">
          <IconButton
            icon={AppIcons.Cart}
            onClick={() => dispatch(toggleCart())}
          />
          {totalQuantity > 0 && (
            <span className="absolute -top-2 hover:cursor-pointer -right-2 bg-yellow-400 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {totalQuantity}
            </span>
          )}
        </div>

        {/* Show Cart Sidebar */}
        {isCartOpen && <CartSidebar />}

        {/* Hamburger for Mobile */}
        <button
          className="sm:hidden ml-2 text-2xl"
          onClick={() => setOpen(true)}
        >
          <AppIcons.Hamburger />
        </button>
      </div>

      {/* ===== Mobile Menu Slide-in ===== */}
      <div
        className={`fixed top-0 right-0 h-full w-2/3 max-w-[220px] bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Close button */}
        <div className="flex justify-end p-4">
          <button className="text-3xl hover:cursor-pointer" onClick={() => setOpen(false)}>
            <AppIcons.Close />
          </button>
        </div>

        {/* Menu items */}
        <div className="flex flex-col text-center gap-6 p-6">
          <Menu items={HEADER_TEXT.menu} />
        </div>
      </div>

      {/* Dark Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setOpen(false)}
        ></div>
      )}
    </header>
  );
}
