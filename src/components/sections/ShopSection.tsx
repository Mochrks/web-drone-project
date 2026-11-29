import { motion } from "framer-motion";
import { Eye, ShoppingCart } from "lucide-react";
import { DRONE_PRODUCTS } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { addToCart } from "../../store/slices/cartSlice";
import { setSelectedCategory, setSelectedProductId } from "../../store/slices/productSlice";
import { showToast } from "../../store/slices/uiSlice";
import styles from "../../styles/style";
import type { DroneProduct, ProductCategory } from "../../types";
import { fadeIn, textVariant, VIEWPORT_CONFIG } from "../../utils/motion";
import Button from "../ui/Button";

const CATEGORY_TABS: { id: ProductCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "drones", label: "Drones" },
  { id: "accessories", label: "Accessories" },
];

const ShopSection = () => {
  const dispatch = useAppDispatch();
  const selectedCategory = useAppSelector((state) => state.product.selectedCategory);

  const filteredProducts =
    selectedCategory === "all"
      ? DRONE_PRODUCTS
      : DRONE_PRODUCTS.filter((item) => item.category === selectedCategory);

  const handleAddToCart = (product: DroneProduct) => {
    dispatch(addToCart(product));
    dispatch(
      showToast({
        message: `${product.name} added to your cart.`,
        type: "success",
      })
    );
  };

  return (
    <section
      id="product"
      className={`${styles.marginY} ${styles.padding} bg-discount-gradient border border-white/10 rounded-[20px] box-shadow`}
    >
      <div className="flex flex-col items-center text-center">
        <motion.p
          variants={textVariant(0.04)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_CONFIG}
          className="font-poppins text-[14px] uppercase tracking-[0.2em] text-[#52CCD3] font-medium"
        >
          Parts &amp; Services
        </motion.p>

        <motion.h2
          variants={textVariant(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_CONFIG}
          className={`${styles.heading2} text-center mt-2`}
        >
          SHOP ONLINE
        </motion.h2>

        {/* Category Filter Pills */}
        <motion.div
          variants={fadeIn("up", "tween", 0.18, 0.75)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_CONFIG}
          role="tablist"
          aria-label="Filter products by category"
          className="flex flex-wrap justify-center gap-2.5 mt-6"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => dispatch(setSelectedCategory(tab.id))}
                className={`px-5 py-2 rounded-full font-poppins text-[13px] sm:text-[14px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52CCD3] ${
                  isActive
                    ? "bg-[#52CCD3] text-[#070707] font-semibold shadow-[0_6px_20px_-4px_rgba(82,204,211,0.5)]"
                    : "bg-white/[0.06] text-dimWhite border border-white/10 hover:text-white hover:border-[#52CCD3]/50"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </motion.div>
      </div>

      {/* Responsive Product Grid — smooth per-card fade-in/fade-out */}
      <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
        {filteredProducts.map((product, index) => (
          <motion.article
            key={product.id}
            variants={fadeIn("up", "tween", 0.05 + index * 0.06, 0.8)}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_CONFIG}
            className="group flex flex-col justify-between rounded-[16px] bg-white/[0.04] border border-white/10 hover:border-[#52CCD3]/60 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_-14px_rgba(82,204,211,0.25)]"
          >
            <div>
              {/* Product Image */}
              <div className="relative aspect-square bg-[#0a0c10] overflow-hidden">
                {product.badge && (
                  <span className="absolute top-3 left-3 z-10 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#52CCD3] text-[#070707]">
                    {product.badge}
                  </span>
                )}
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Product Meta */}
              <div className="p-4">
                <span className="text-[11px] uppercase tracking-wider text-[#52CCD3] font-medium">
                  {product.category}
                </span>
                <h3 className="font-poppins font-semibold text-white text-[16px] leading-snug mt-1">
                  {product.name}
                </h3>
                <p className="text-[12px] text-dimWhite mt-1.5 line-clamp-2">
                  {product.shortSpecs.join(" • ")}
                </p>
              </div>
            </div>

            {/* Price & Actions */}
            <div className="px-4 pb-4 pt-2 flex flex-col gap-3">
              <div className="flex items-baseline justify-between">
                <span className="font-poppins font-bold text-white text-[20px]">
                  ${product.price.toLocaleString()}
                </span>
                <span className="text-[11px] text-emerald-400 font-medium">In Stock</span>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => dispatch(setSelectedProductId(product.id))}
                  aria-label={`Quick view ${product.name}`}
                  className="flex-1"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Quick View
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => handleAddToCart(product)}
                  aria-label={`Add ${product.name} to cart`}
                  className="flex-1"
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  Add
                </Button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default ShopSection;
