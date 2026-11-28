import { configureStore } from "@reduxjs/toolkit";
import cartReducer, { saveCartItems } from "./slices/cartSlice";
import productReducer from "./slices/productSlice";
import uiReducer from "./slices/uiSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    product: productReducer,
    ui: uiReducer,
  },
});

let previousCartItems = store.getState().cart.items;
store.subscribe(() => {
  const currentItems = store.getState().cart.items;
  if (currentItems !== previousCartItems) {
    previousCartItems = currentItems;
    saveCartItems(currentItems);
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
