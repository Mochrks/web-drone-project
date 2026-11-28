import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { SpecTab, ToastState } from "../../types";

interface UiState {
  activeNav: string;
  isMobileMenuOpen: boolean;
  isSearchOpen: boolean;
  isVideoModalOpen: boolean;
  specsModal: {
    isOpen: boolean;
    activeTab: SpecTab;
  };
  toast: ToastState;
}

const initialState: UiState = {
  activeNav: "Home",
  isMobileMenuOpen: false,
  isSearchOpen: false,
  isVideoModalOpen: false,
  specsModal: {
    isOpen: false,
    activeTab: "aircraft",
  },
  toast: {
    visible: false,
    message: "",
    type: "success",
  },
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setActiveNav(state, action: PayloadAction<string>) {
      state.activeNav = action.payload;
    },
    setMobileMenuOpen(state, action: PayloadAction<boolean>) {
      state.isMobileMenuOpen = action.payload;
    },
    toggleMobileMenu(state) {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },
    setSearchOpen(state, action: PayloadAction<boolean>) {
      state.isSearchOpen = action.payload;
    },
    setVideoModalOpen(state, action: PayloadAction<boolean>) {
      state.isVideoModalOpen = action.payload;
    },
    openSpecsModal(state, action: PayloadAction<SpecTab | undefined>) {
      state.specsModal.isOpen = true;
      if (action.payload) {
        state.specsModal.activeTab = action.payload;
      }
    },
    closeSpecsModal(state) {
      state.specsModal.isOpen = false;
    },
    setSpecsTab(state, action: PayloadAction<SpecTab>) {
      state.specsModal.activeTab = action.payload;
    },
    showToast(state, action: PayloadAction<{ message: string; type?: "success" | "info" }>) {
      state.toast = {
        visible: true,
        message: action.payload.message,
        type: action.payload.type ?? "success",
      };
    },
    hideToast(state) {
      state.toast.visible = false;
    },
  },
});

export const {
  setActiveNav,
  setMobileMenuOpen,
  toggleMobileMenu,
  setSearchOpen,
  setVideoModalOpen,
  openSpecsModal,
  closeSpecsModal,
  setSpecsTab,
  showToast,
  hideToast,
} = uiSlice.actions;

export default uiSlice.reducer;
