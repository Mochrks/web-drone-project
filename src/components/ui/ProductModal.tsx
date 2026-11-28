import { Check, ShoppingCart } from "lucide-react";
import { DRONE_PRODUCTS } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { addToCart, setCartOpen } from "../../store/slices/cartSlice";
import { setSelectedProductId } from "../../store/slices/productSlice";
import { showToast } from "../../store/slices/uiSlice";
import Button from "./Button";
import Modal from "./Modal";

const ProductModal = () => {
  const dispatch = useAppDispatch();
  const selectedProductId = useAppSelector((state) => state.product.selectedProductId);

  const product = DRONE_PRODUCTS.find((item) => item.id === selectedProductId) ?? null;

  const handleClose = () => dispatch(setSelectedProductId(null));

  const handleAddToCart = () => {
    if (!product) return;
    dispatch(addToCart(product));
    dispatch(setSelectedProductId(null));
    dispatch(setCartOpen(true));
    dispatch(
      showToast({
        message: `${product.name} added to your cart.`,
        type: "success",
      })
    );
  };

  return (
    <Modal
      isOpen={Boolean(product)}
      onClose={handleClose}
      title={product?.name ?? "Product Details"}
      subtitle={product?.tagline}
      maxWidthClass="max-w-2xl"
    >
      {product && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          <div className="relative rounded-[14px] overflow-hidden bg-white/[0.04] border border-white/10 p-4 flex items-center justify-center">
            {product.badge && (
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#52CCD3] text-[#070707]">
                {product.badge}
              </span>
            )}
            <img
              src={product.image}
              alt={product.name}
              className="w-full max-w-[240px] aspect-square object-contain rounded-[10px]"
            />
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] uppercase tracking-wider bg-white/10 text-[#52CCD3] font-medium">
                {product.category}
              </span>
              <span className="text-[12px] text-emerald-400 font-medium">In Stock</span>
            </div>

            <p className="text-[28px] font-bold text-white leading-none">
              ${product.price.toLocaleString()}
            </p>

            <p className="text-[14px] text-dimWhite leading-relaxed">{product.description}</p>

            <ul className="space-y-2 pt-1">
              {product.shortSpecs.map((spec) => (
                <li key={spec} className="flex items-center gap-2 text-[13px] text-white/90">
                  <Check className="w-4 h-4 text-[#52CCD3] shrink-0" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button variant="primary" onClick={handleAddToCart} className="flex-1">
                <ShoppingCart className="w-4 h-4" />
                Add to Cart
              </Button>
              <Button variant="outline" onClick={handleClose}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default ProductModal;
