import { useMemo } from "react";
import { ArrowRight, Search, Sliders, Sparkles } from "lucide-react";
import { DRONE_PRODUCTS, FEATURES, TECH_SPECS } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { setSearchQuery, setSelectedProductId } from "../../store/slices/productSlice";
import { openSpecsModal, setSearchOpen } from "../../store/slices/uiSlice";
import Modal from "./Modal";

const SearchModal = () => {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.ui.isSearchOpen);
  const query = useAppSelector((state) => state.product.searchQuery);

  const normalized = query.trim().toLowerCase();

  const matchingProducts = useMemo(() => {
    if (!normalized) return DRONE_PRODUCTS;
    return DRONE_PRODUCTS.filter(
      (item) =>
        item.name.toLowerCase().includes(normalized) ||
        item.tagline.toLowerCase().includes(normalized) ||
        item.category.toLowerCase().includes(normalized) ||
        item.shortSpecs.some((spec) => spec.toLowerCase().includes(normalized))
    );
  }, [normalized]);

  const matchingFeatures = useMemo(() => {
    if (!normalized) return FEATURES;
    return FEATURES.filter(
      (item) =>
        item.title.toLowerCase().includes(normalized) ||
        item.content.toLowerCase().includes(normalized)
    );
  }, [normalized]);

  const matchingSpecs = useMemo(() => {
    if (!normalized) return [];
    return TECH_SPECS.flatMap((group) =>
      group.specs
        .filter(
          (spec) =>
            spec.label.toLowerCase().includes(normalized) ||
            spec.value.toLowerCase().includes(normalized)
        )
        .map((spec) => ({ ...spec, tab: group.id, groupLabel: group.label }))
    );
  }, [normalized]);

  const hasResults =
    matchingProducts.length > 0 || matchingFeatures.length > 0 || matchingSpecs.length > 0;

  const handleClose = () => dispatch(setSearchOpen(false));

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Search Mavic Air 2"
      subtitle="Find drones, accessories, flight features, or technical specs"
      maxWidthClass="max-w-2xl"
    >
      <div className="space-y-5">
        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-dimWhite absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(event) => dispatch(setSearchQuery(event.target.value))}
            placeholder="Try '4K', 'battery', 'Fly More', 'OcuSync', 'gimbal'..."
            aria-label="Search drones, accessories, features, and specs"
            className="w-full pl-10 pr-4 py-3 rounded-[10px] bg-white/[0.06] border border-white/15 text-white placeholder:text-white/40 text-[14px] focus:outline-none focus:border-[#52CCD3] transition"
          />
        </div>

        {!hasResults ? (
          <div className="py-10 text-center">
            <p className="text-white font-medium">No matches for &ldquo;{query}&rdquo;</p>
            <p className="text-[13px] text-dimWhite mt-1">
              Try searching for Mavic Air 2, Battery, 48MP, or Controller.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {matchingProducts.length > 0 && (
              <div>
                <p className="text-[11px] uppercase tracking-wider text-dimWhite mb-2.5">
                  Products & Accessories
                </p>
                <div className="space-y-2">
                  {matchingProducts.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => {
                        dispatch(setSearchOpen(false));
                        dispatch(setSelectedProductId(product.id));
                      }}
                      className="w-full flex items-center justify-between gap-3 p-3 rounded-[12px] bg-white/[0.04] hover:bg-[#52CCD3]/15 border border-white/10 hover:border-[#52CCD3]/50 text-left transition"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-11 h-11 rounded-lg object-cover shrink-0 bg-black/40"
                        />
                        <div className="min-w-0">
                          <p className="text-[14px] font-semibold text-white truncate">
                            {product.name}
                          </p>
                          <p className="text-[12px] text-dimWhite truncate">
                            {product.shortSpecs.join(" • ")}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[14px] font-semibold text-[#52CCD3]">
                          ${product.price}
                        </span>
                        <ArrowRight className="w-4 h-4 text-dimWhite" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {matchingFeatures.length > 0 && (
              <div>
                <p className="text-[11px] uppercase tracking-wider text-dimWhite mb-2.5">
                  Highlights & Capabilities
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {matchingFeatures.map((feature) => (
                    <button
                      key={feature.id}
                      type="button"
                      onClick={() => {
                        dispatch(setSearchOpen(false));
                        dispatch(openSpecsModal(feature.specTab));
                      }}
                      className="p-3 rounded-[12px] bg-white/[0.04] hover:bg-[#52CCD3]/15 border border-white/10 hover:border-[#52CCD3]/50 text-left transition"
                    >
                      <div className="flex items-center gap-1.5 text-[#52CCD3] text-[12px] font-medium">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Feature</span>
                      </div>
                      <p className="text-[13px] font-semibold text-white mt-1">{feature.title}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {matchingSpecs.length > 0 && (
              <div>
                <p className="text-[11px] uppercase tracking-wider text-dimWhite mb-2.5">
                  Technical Specifications
                </p>
                <div className="space-y-2">
                  {matchingSpecs.slice(0, 6).map((spec) => (
                    <button
                      key={`${spec.tab}-${spec.label}`}
                      type="button"
                      onClick={() => {
                        dispatch(setSearchOpen(false));
                        dispatch(openSpecsModal(spec.tab));
                      }}
                      className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-[10px] bg-white/[0.04] hover:bg-[#52CCD3]/15 border border-white/10 text-left transition"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <Sliders className="w-3.5 h-3.5 text-[#52CCD3] shrink-0" />
                        <span className="text-[13px] text-dimWhite truncate">{spec.label}</span>
                      </div>
                      <span className="text-[13px] font-semibold text-white shrink-0">
                        {spec.value}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
};

export default SearchModal;
