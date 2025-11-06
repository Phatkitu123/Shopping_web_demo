import { createSlice } from "@reduxjs/toolkit";
import type { RootState } from "../store";

// Define a type for the slice state
const initialValue = { items: [] };

export const cartSlice = createSlice({
  name: "cart",
  // `createSlice` will infer the state type from the `initialState` argument
  initialState: initialValue,
  reducers: {
    addToCart: (state, action) => {
      //xử lý logic
      const product = action.payload;
      const existing = state.items.find((item) => item.id == product.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...product, quantity: 1 });
      }
    },
    removeFromCart: (state, action) => {
      const product = action.payload;
      state.items = state.items.filter((item) => item.id != product.id);
    },

    increaseQuantity: (state, action) => {
      const product = action.payload;
      const existing = state.items.find((item) => item.id == product.id);
      if (existing) {
        existing.quantity += 1;
      }
    },
    decreaseQuantity: (state, action) => {
      const product = action.payload;
      const existing = state.items.find((item) => item.id == product.id);
      if (existing) {
        //quantity > 1 giảm còn = 1 thì không giảm còn
        if (existing.quantity > 1) {
          existing.quantity -= 1;
        } else {
          return;
        }
      }
    },
  },
});

export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity } =
  cartSlice.actions;

// Other code such as selectors can use the imported `RootState` type
export const selectCart = (state: RootState) => state.cart;

export default cartSlice.reducer;
