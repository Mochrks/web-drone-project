import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ProductCategory } from "../../types";

interface ProductState {
  selectedCategory: ProductCategory;
  searchQuery: string;
  selectedProductId: string | null;
  activeFeatureId: string | null;
}

const initialState: ProductState = {
  selectedCategory: "all",
  searchQuery: "",
  selectedProductId: null,
  activeFeatureId: "feature-1",
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    setSelectedCategory(state, action: PayloadAction<ProductCategory>) {
      state.selectedCategory = action.payload;
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    setSelectedProductId(state, action: PayloadAction<string | null>) {
      state.selectedProductId = action.payload;
    },
    setActiveFeatureId(state, action: PayloadAction<string | null>) {
      state.activeFeatureId = action.payload;
    },
  },
});

export const { setSelectedCategory, setSearchQuery, setSelectedProductId, setActiveFeatureId } =
  productSlice.actions;

export default productSlice.reducer;
