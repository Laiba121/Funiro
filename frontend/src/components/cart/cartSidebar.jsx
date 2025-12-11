import { useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, toggleCart, increaseQuantity, decreaseQuantity } from "../../store/slices/cartSlice";
import { AppIcons } from "../ui/AppIcons";
import { Cart_Text } from "../../../utils/constants/text";
import ActionButton from "../ui/ActionButton";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function CartSidebar() {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();
  const sidebarRef = useRef(null);

  const total = cartItems.reduce(
    (acc, item) => acc + (item.price || 0) * (item.quantity || 1),
    0
  );

  useEffect(() => {
    function handleClickOutside(event) {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        dispatch(toggleCart());
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dispatch]);

  return (
    <div
      ref={sidebarRef}
      className="fixed right-0 top-0 w-full sm:w-[400px] h-[600px] bg-white shadow-lg z-50 flex flex-col"
    >
      {/* Header */}
      <div className="flex justify-between items-center p-6">
        <h2 className="text-2xl font-bold border-b-1 border-gray-400 w-[300px] pb-6">
          {Cart_Text.title}
        </h2>
        <button onClick={() => dispatch(toggleCart())}>
          <AppIcons.Close className="text-xl text-gray-500 hover:text-gray-800 hover:cursor-pointer" />
        </button>
      </div>

      {/* Cart Items */}
      <div className="flex-grow overflow-y-auto scrollbar-hide mb-4 pl-6 pr-6 pt-3">
        {cartItems.length === 0 ? (
          <p>{Cart_Text.empty}</p>
        ) : (
          cartItems.map((item) => {
            const imageUrl = item.mainimage
              ? `${API_BASE_URL}/${item.mainimage}`
              : item.images?.[0]?.url
              ? `${API_BASE_URL}/${item.images[0].url}`
              : null;

            return (
              <div
                key={item.cartKey}
                className="flex items-center justify-between mb-4"
              >
                <div className="flex items-center gap-6">
                  {imageUrl && (
                    <img
                      src={imageUrl}
                      alt={item.name}
                      className="w-18 h-16 object-cover rounded"
                    />
                  )}
                  <div>
                    <h4 className="font-semibold">{item.name}</h4>
                    <div className="flex gap-3 items-center">
                      {/* Decrease */}
                      <button
                        onClick={() => dispatch(decreaseQuantity(item.cartKey))}
                        className="px-2 border rounded"
                      >
                        -
                      </button>

                      {/* Quantity */}
                      <p className="text-lg">{item.quantity || 1}</p>

                      {/* Increase */}
                      <button
                        onClick={() => dispatch(increaseQuantity(item.cartKey))}
                        className="px-2 border rounded"
                      >
                        +
                      </button>

                      {/* Price */}
                      <p className="text-sm self-center text-yellow-600">
                        Rs. {(item.price || 0).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Remove */}
                <div className="text-right">
                  <button onClick={() => dispatch(removeFromCart(item.cartKey))}>
                    <AppIcons.Close className="text-white hover:cursor-pointer bg-gray-400 rounded-full p-1 bold text-sm w-5 h-5 mt-1 hover:bg-gray-800" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {cartItems.length > 0 && (
        <div className="pt-4">
          <div className="flex justify-between border-b border-gray-400 mb-4 pr-6 pl-6 pb-3">
            <p className="text-lg">{Cart_Text.total}</p>
            <span className="text-yellow-600 w-50 text-md">
              Rs. {total.toLocaleString()}
            </span>
          </div>

          <div className="flex flex-row gap-3 pr-6 pl-6 pb-4">
            <ActionButton
              label="Cart"
              className="border hover:bg-yellow-500 py-1 text-sm px-4 rounded-full text-center flex-1 hover:cursor-pointer"
            />
            <ActionButton
              label="Checkout"
              className="border rounded-full hover:bg-yellow-500 text-sm py-2 px-4 text-center flex-2 hover:cursor-pointer"
            />
            <ActionButton
              label="Comparison"
              className="border hover:bg-yellow-500 py-2 px-4 text-sm rounded-full text-center flex-2 hover:cursor-pointer"
            />
          </div>
        </div>
      )}
    </div>
  );
}
