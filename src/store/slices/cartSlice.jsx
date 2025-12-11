import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  cartItems: [],
  isCartOpen: false,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const cartKey = `${item.id}-${item.size || ''}-${item.color || ''}`;
      const existingItem = state.cartItems.find(i => i.cartKey === cartKey);

      if (existingItem) {
        existingItem.quantity += item.quantity || 1;
      } else {
        state.cartItems.push({ ...item, quantity: item.quantity || 1, cartKey });
      }
    },
    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(i => i.cartKey !== action.payload);
    },
    increaseQuantity: (state, action) => {
      const item = state.cartItems.find(i => i.cartKey === action.payload);
      if (item) item.quantity += 1;
    },
    decreaseQuantity: (state, action) => {
      const item = state.cartItems.find(i => i.cartKey === action.payload);
      if (item && item.quantity > 1) item.quantity -= 1;
    },
    toggleCart: (state) => {
      state.isCartOpen = !state.isCartOpen;
    },
  },
});

export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity, toggleCart } = cartSlice.actions;
export default cartSlice.reducer;
