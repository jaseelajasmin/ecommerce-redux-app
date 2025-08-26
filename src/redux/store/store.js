// store.js
import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../store/slice/ProductSlice";
import cartReducer from "../store/slice/cartSlice";

export const store = configureStore({
  reducer: {
    products: productReducer,
    cart: cartReducer,
  },
});
