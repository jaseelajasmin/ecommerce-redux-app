import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
//import api from "../api"; // example

export const fetchNewProducts = createAsyncThunk(
  "products/fetchNew",
  async () => {
    const response = await fetch('https://fakestoreapi.com/products');
    return response.json();
  }
);

export const fetchProductById = createAsyncThunk(
  "products/fetchById",
  async (id) => {
    if (!id) throw new Error("Product ID is required");

    const res = await fetch(`https://fakestoreapi.com/products/${id}`);
    if (!res.ok) throw new Error(`Failed to fetch product with id ${id}`);

    const text = await res.text();
    if (!text) throw new Error("Empty response from server");

    return JSON.parse(text);
  }
);

const productSlice = createSlice({
  name: "products",
  initialState: {
    newProducts: [],
    inProgress: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchNewProducts.pending, (state) => {
        state.inProgress = true;
        state.error = null;
      })
      .addCase(fetchNewProducts.fulfilled, (state, action) => {
        state.inProgress = false;
        state.newProducts = action.payload;
      })
      .addCase(fetchNewProducts.rejected, (state, action) => {
        state.inProgress = false;
        state.error = action.error.message || "Failed to fetch products";
      });
      builder
        .addCase(fetchProductById.pending, (state) => {
      state.inProgress = true;
    })
    .addCase(fetchProductById.fulfilled, (state, action) => {
      state.inProgress = false;
      state.selectedProduct = action.payload;
    })
    .addCase(fetchProductById.rejected, (state, action) => {
      state.inProgress = false;
      state.error = action.error.message;
    })
  },
});

export default productSlice.reducer;
