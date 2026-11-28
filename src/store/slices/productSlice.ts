import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { SHOWCASE_DRONES } from "../../data";
import type { ProductCategory } from "../../types";

interface ProductState {
  selectedCategory: ProductCategory;
  searchQuery: string;
  selectedProductId: string | null;
  activeFeatureId: string | null;
  showcaseIndex: number;
  showcaseDirection: number;
}

const initialState: ProductState = {
  selectedCategory: "all",
  searchQuery: "",
  selectedProductId: null,
  activeFeatureId: "feature-1",
  showcaseIndex: 0,
  showcaseDirection: 1,
};

const totalShowcase = SHOWCASE_DRONES.length;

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
    nextShowcaseDrone(state) {
      state.showcaseDirection = 1;
      state.showcaseIndex = (state.showcaseIndex + 1) % totalShowcase;
    },
    prevShowcaseDrone(state) {
      state.showcaseDirection = -1;
      state.showcaseIndex = (state.showcaseIndex - 1 + totalShowcase) % totalShowcase;
    },
    setShowcaseDrone(state, action: PayloadAction<number>) {
      const target = Math.max(0, Math.min(totalShowcase - 1, action.payload));
      state.showcaseDirection = target >= state.showcaseIndex ? 1 : -1;
      state.showcaseIndex = target;
    },
  },
});

export const {
  setSelectedCategory,
  setSearchQuery,
  setSelectedProductId,
  setActiveFeatureId,
  nextShowcaseDrone,
  prevShowcaseDrone,
  setShowcaseDrone,
} = productSlice.actions;

export default productSlice.reducer;
