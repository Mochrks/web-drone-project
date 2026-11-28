import { ShoppingCart } from "lucide-react";
import { SHOWCASE_DRONES, TECH_SPECS } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { addToCart, setCartOpen } from "../../store/slices/cartSlice";
import { closeSpecsModal, setSpecsTab, showToast } from "../../store/slices/uiSlice";
import type { DroneProduct, SpecGroup } from "../../types";
import Button from "./Button";
import Modal from "./Modal";

const SpecsModal = () => {
  const dispatch = useAppDispatch();
  const { isOpen, activeTab } = useAppSelector((state) => state.ui.specsModal);
  const showcaseIndex = useAppSelector((state) => state.product.showcaseIndex);

  const activeDrone = SHOWCASE_DRONES[showcaseIndex] ?? SHOWCASE_DRONES[0];

  const dynamicSpecs: SpecGroup[] = TECH_SPECS.map((group) => {
    if (group.id === "aircraft") {
      return {
        ...group,
        specs: group.specs.map((row) => {
          if (row.label === "Takeoff Weight") {
            return { ...row, value: activeDrone.keySpecs.weight };
          }
          if (row.label === "Max Flight Time (No Wind)") {
            return { ...row, value: activeDrone.keySpecs.flightTime };
          }
          if (row.label === "Max Horizontal Speed") {
            return { ...row, value: activeDrone.keySpecs.maxSpeed };
          }
          return row;
        }),
      };
    }

    if (group.id === "camera") {
      return {
        ...group,
        specs: group.specs.map((row) => {
          if (row.label === "Image Sensor") {
            return { ...row, value: activeDrone.keySpecs.camera };
          }
          if (row.label === "Video Resolution") {
            return { ...row, value: activeDrone.keySpecs.video };
          }
          return row;
        }),
      };
    }

    return {
      ...group,
      specs: group.specs.map((row) =>
        row.label === "Max Transmission Distance"
          ? { ...row, value: activeDrone.keySpecs.range }
          : row
      ),
    };
  });

  const activeGroup = dynamicSpecs.find((group) => group.id === activeTab) ?? dynamicSpecs[0];

  const handleAddActiveDrone = () => {
    const productPayload: DroneProduct = {
      id: activeDrone.id,
      name: activeDrone.name,
      tagline: activeDrone.tagline,
      category: "drones",
      price: activeDrone.price,
      image: activeDrone.image,
      badge: activeDrone.series,
      shortSpecs: [
        activeDrone.keySpecs.camera,
        activeDrone.keySpecs.flightTime,
        activeDrone.keySpecs.range,
      ],
      description: activeDrone.tagline,
      inStock: true,
    };

    dispatch(addToCart(productPayload));
    dispatch(closeSpecsModal());
    dispatch(setCartOpen(true));
    dispatch(
      showToast({
        message: `${activeDrone.name} added to your cart.`,
        type: "success",
      })
    );
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => dispatch(closeSpecsModal())}
      title={`${activeDrone.name} — Technical Specifications`}
      subtitle={activeDrone.tagline}
      maxWidthClass="max-w-3xl"
    >
      <div className="space-y-6">
        {/* Spec Tabs */}
        <div
          role="tablist"
          aria-label="Technical specification categories"
          className="grid grid-cols-3 gap-2 p-1 rounded-[10px] bg-white/[0.05] border border-white/10"
        >
          {dynamicSpecs.map((group) => {
            const selected = group.id === activeGroup.id;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => dispatch(setSpecsTab(group.id))}
                className={`h-10 px-3 rounded-[8px] font-poppins text-[13px] sm:text-[14px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52CCD3] cursor-pointer ${
                  selected
                    ? "bg-[#52CCD3] text-[#070707] font-semibold shadow-sm"
                    : "text-dimWhite hover:text-white hover:bg-white/5"
                }`}
              >
                {group.label}
              </button>
            );
          })}
        </div>

        {/* Spec Rows Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {activeGroup.specs.map((spec) => (
            <div
              key={spec.label}
              className="flex flex-col justify-between p-4 rounded-[12px] bg-white/[0.04] border border-white/10 hover:border-[#52CCD3]/40 transition-colors"
            >
              <span className="text-[12px] uppercase tracking-wider text-dimWhite">
                {spec.label}
              </span>
              <span className="text-[15px] font-semibold text-white mt-1">{spec.value}</span>
            </div>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="flex flex-col xs:flex-row items-start xs:items-center justify-between gap-4 pt-4 border-t border-white/10">
          <div>
            <p className="text-[13px] text-dimWhite">Starting at</p>
            <p className="text-[22px] font-bold text-white">
              ${activeDrone.price.toLocaleString()}
              <span className="text-[12px] font-normal text-[#52CCD3] ml-2">
                In Stock • Free Express Shipping
              </span>
            </p>
          </div>
          <Button variant="primary" onClick={handleAddActiveDrone} className="w-full xs:w-auto">
            <ShoppingCart className="w-4 h-4" />
            Add {activeDrone.name} to Cart
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default SpecsModal;
