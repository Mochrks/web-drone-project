import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  clearCart,
  removeFromCart,
  setCartOpen,
  updateQuantity,
} from "../../store/slices/cartSlice";
import { showToast } from "../../store/slices/uiSlice";
import { scrollToSection } from "../../utils/smoothScroll";
import Button from "./Button";

const CartDrawer = () => {
  const dispatch = useAppDispatch();
  const { items, isOpen } = useAppSelector((state) => state.cart);
  const [orderCompleted, setOrderCompleted] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        dispatch(setCartOpen(false));
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, dispatch]);

  const handleClose = () => {
    setOrderCompleted(false);
    dispatch(setCartOpen(false));
  };

  const handleCheckout = () => {
    if (items.length === 0) return;
    dispatch(clearCart());
    setOrderCompleted(true);
    dispatch(
      showToast({
        message: "Demo order confirmed! Your DJI Mavic Air 2 gear is reserved.",
        type: "success",
      })
    );
  };

  const handleBrowseShop = () => {
    handleClose();
    scrollToSection("product");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[110] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart"
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative z-10 w-full max-w-md h-full bg-[#0d0f14] border-l border-white/15 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#52CCD3]" />
                <h3 className="font-poppins font-semibold text-white text-[18px]">Your Cart</h3>
                <span className="px-2 py-0.5 rounded-full text-[12px] font-semibold bg-[#52CCD3]/20 text-[#52CCD3]">
                  {totalCount}
                </span>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close shopping cart"
                className="p-2 rounded-lg text-dimWhite hover:text-white hover:bg-white/10 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52CCD3]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5">
              {orderCompleted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
                  <CheckCircle2 className="w-14 h-14 text-[#52CCD3]" />
                  <h4 className="text-[20px] font-semibold text-white">Order Confirmed!</h4>
                  <p className="text-[14px] text-dimWhite max-w-xs">
                    Thank you for testing our interactive DJI Mavic Air 2 checkout demo. No real
                    payment was charged.
                  </p>
                  <Button variant="primary" onClick={handleClose}>
                    Continue Exploring
                  </Button>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                    <ShoppingBag className="w-7 h-7 text-dimWhite" />
                  </div>
                  <div>
                    <h4 className="text-[17px] font-semibold text-white">Your cart is empty</h4>
                    <p className="text-[13px] text-dimWhite mt-1 max-w-xs">
                      Add a DJI Mavic Air 2 drone or flight accessory to get started.
                    </p>
                  </div>
                  <Button variant="primary" onClick={handleBrowseShop}>
                    Browse Shop Online
                  </Button>
                </div>
              ) : (
                <ul className="space-y-3.5">
                  {items.map(({ product, quantity }) => (
                    <li
                      key={product.id}
                      className="flex gap-3.5 p-3.5 rounded-[14px] bg-white/[0.04] border border-white/10"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-16 h-16 rounded-[10px] object-cover bg-black/50 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-[14px] font-semibold text-white leading-snug truncate">
                            {product.name}
                          </h4>
                          <button
                            type="button"
                            onClick={() => dispatch(removeFromCart(product.id))}
                            aria-label={`Remove ${product.name}`}
                            className="text-dimWhite hover:text-rose-400 transition p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <p className="text-[13px] font-semibold text-[#52CCD3] mt-0.5">
                          ${(product.price * quantity).toLocaleString()}
                        </p>

                        <div className="flex items-center gap-2 mt-2.5">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${product.name}`}
                            onClick={() =>
                              dispatch(
                                updateQuantity({
                                  productId: product.id,
                                  quantity: quantity - 1,
                                })
                              )
                            }
                            className="w-7 h-7 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-[13px] font-semibold text-white">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${product.name}`}
                            onClick={() =>
                              dispatch(
                                updateQuantity({
                                  productId: product.id,
                                  quantity: quantity + 1,
                                })
                              )
                            }
                            className="w-7 h-7 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Summary */}
            {!orderCompleted && items.length > 0 && (
              <div className="p-5 border-t border-white/10 bg-[#090b0f] space-y-4">
                <div className="space-y-1.5 text-[14px]">
                  <div className="flex justify-between text-dimWhite">
                    <span>Shipping</span>
                    <span className="text-[#52CCD3] font-medium">Free Express</span>
                  </div>
                  <div className="flex justify-between text-white text-[17px] font-bold pt-1 border-t border-white/10">
                    <span>Subtotal</span>
                    <span>${subtotal.toLocaleString()}</span>
                  </div>
                </div>

                <Button variant="primary" onClick={handleCheckout} className="w-full py-3">
                  Checkout Demo Order
                </Button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
