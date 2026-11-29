import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Sliders } from "lucide-react";
import { SHOWCASE_DRONES } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  nextShowcaseDrone,
  prevShowcaseDrone,
  setShowcaseDrone,
} from "../../store/slices/productSlice";
import { openSpecsModal } from "../../store/slices/uiSlice";
import styles from "../../styles/style";
import { fadeIn, SMOOTH_EASE, VIEWPORT_CONFIG } from "../../utils/motion";

const droneSlideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 110 : -110,
    opacity: 0,
    scale: 0.9,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      type: "tween" as const,
      duration: 0.55,
      ease: SMOOTH_EASE,
    },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -110 : 110,
    opacity: 0,
    scale: 0.9,
    transition: {
      type: "tween" as const,
      duration: 0.38,
      ease: SMOOTH_EASE,
    },
  }),
};

const DjiShowcase = () => {
  const dispatch = useAppDispatch();
  const { showcaseIndex, showcaseDirection } = useAppSelector((state) => state.product);

  const activeDrone = SHOWCASE_DRONES[showcaseIndex] ?? SHOWCASE_DRONES[0];
  const paddedIndex = String(showcaseIndex + 1).padStart(2, "0");
  const paddedTotal = String(SHOWCASE_DRONES.length).padStart(2, "0");

  return (
    <section
      id="gallery"
      aria-label="DJI drone fleet interactive carousel showcase"
      className={`${styles.paddingY} ${styles.flexCenter} flex-col relative overflow-hidden my-6 sm:my-10`}
    >
      {/* Perfectly Centered Luminous Gradient Glow (subtly reacts to active drone) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center z-0"
      >
        <div
          className="w-[85%] max-w-[760px] h-[270px] sm:h-[360px] rounded-full blur-[95px] opacity-90 transition-colors duration-700"
          style={{
            background: `radial-gradient(ellipse at center, ${activeDrone.glowRgba} 0%, rgba(37, 99, 235, 0.34) 55%, transparent 100%)`,
          }}
        />
      </div>

      {/* Responsive Centered "DRONE" Watermark */}
      <motion.div
        variants={fadeIn("up", "tween", 0.1, 0.65)}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_CONFIG}
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 flex items-center justify-center z-0"
      >
        <span className="font-poppins font-bold tracking-wider text-[72px] xs:text-[110px] sm:text-[160px] md:text-[220px] lg:text-[280px] leading-none text-white/[0.15] drop-shadow-[0_0_40px_rgba(82,204,211,0.22)]">
          DRONE
        </span>
      </motion.div>

      {/* Carousel Stage — smooth fade-in & fade-out on scroll */}
      <motion.div
        variants={fadeIn("up", "tween", 0.08, 0.85)}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_CONFIG}
        className="relative z-10 w-full flex flex-col items-center justify-center py-6 sm:py-10"
      >
        {/* Main Row: Left Arrow + Animated Drone + Right Arrow */}
        <div className="w-full flex items-center justify-between gap-2 sm:gap-6">
          <button
            type="button"
            onClick={() => dispatch(prevShowcaseDrone())}
            aria-label="Previous drone product"
            className="shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-full inline-flex items-center justify-center bg-[#0e1824]/85 hover:bg-[#52CCD3] border border-white/15 hover:border-[#52CCD3] text-white hover:text-[#070707] shadow-[0_0_20px_rgba(0,0,0,0.5)] hover:shadow-[0_0_24px_rgba(82,204,211,0.5)] transition-all duration-300 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52CCD3] cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
          </button>

          {/* Animated Drone Transition Stage */}
          <div className="flex-1 min-w-0 flex items-center justify-center h-[230px] xs:h-[280px] sm:h-[360px] md:h-[400px] overflow-visible">
            <AnimatePresence mode="wait" custom={showcaseDirection}>
              <motion.div
                key={activeDrone.id}
                custom={showcaseDirection}
                variants={droneSlideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full h-full flex items-center justify-center"
              >
                <motion.img
                  src={activeDrone.image}
                  alt={`${activeDrone.name} studio showcase`}
                  loading="eager"
                  decoding="async"
                  animate={{ y: [0, -12, 0], rotate: [0, 0.9, -0.9, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  whileHover={{ scale: 1.03, rotate: 0 }}
                  className="max-h-full w-auto max-w-[92%] sm:max-w-[660px] object-contain drop-shadow-[0_28px_45px_rgba(0,0,0,0.8)] cursor-pointer select-none"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => dispatch(nextShowcaseDrone())}
            aria-label="Next drone product"
            className="shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-full inline-flex items-center justify-center bg-[#0e1824]/85 hover:bg-[#52CCD3] border border-white/15 hover:border-[#52CCD3] text-white hover:text-[#070707] shadow-[0_0_20px_rgba(0,0,0,0.5)] hover:shadow-[0_0_24px_rgba(82,204,211,0.5)] transition-all duration-300 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52CCD3] cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
          </button>
        </div>

        {/* Active Drone Info (Smooth Cross-Fade) */}
        <div className="mt-3 text-center min-h-[76px] flex flex-col items-center justify-center px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDrone.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: SMOOTH_EASE }}
              className="flex flex-col items-center"
            >
              <span className="text-[11px] sm:text-[12px] font-mono uppercase tracking-[0.22em] text-[#52CCD3]">
                {paddedIndex} / {paddedTotal} • {activeDrone.series}
              </span>
              <div className="flex items-baseline justify-center gap-3 mt-1 flex-wrap">
                <h3 className="font-poppins font-bold text-[22px] sm:text-[26px] text-white leading-tight">
                  {activeDrone.name}
                </h3>
                <span className="font-poppins font-semibold text-[18px] sm:text-[20px] text-[#52CCD3]">
                  ${activeDrone.price.toLocaleString()}
                </span>
              </div>
              <p className="text-[12px] sm:text-[13px] text-dimWhite mt-1 max-w-[520px]">
                {activeDrone.tagline}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 10-Drone Pagination Dots */}
        <div
          className="flex items-center justify-center flex-wrap gap-2 mt-4"
          role="tablist"
          aria-label="Select showcase drone model"
        >
          {SHOWCASE_DRONES.map((item, idx) => {
            const isActive = idx === showcaseIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`View ${item.name}`}
                onClick={() => dispatch(setShowcaseDrone(idx))}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52CCD3] ${
                  isActive
                    ? "w-8 bg-[#52CCD3] shadow-[0_0_12px_rgba(82,204,211,0.8)]"
                    : "w-2 bg-white/25 hover:bg-white/55"
                }`}
              />
            );
          })}
        </div>

        {/* Inspect Airframe Specifications CTA */}
        <button
          type="button"
          onClick={() => dispatch(openSpecsModal("aircraft"))}
          className="group mt-6 h-12 inline-flex items-center justify-center gap-2.5 px-7 rounded-full bg-[#0e1824]/90 hover:bg-gradient-to-r hover:from-[#52CCD3] hover:to-[#38bdf8] border border-[#52CCD3]/50 hover:border-transparent text-[14px] font-semibold text-white hover:text-[#070707] shadow-[0_0_24px_rgba(82,204,211,0.25)] hover:shadow-[0_0_32px_rgba(0,246,255,0.55)] transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52CCD3] cursor-pointer"
        >
          <Sliders className="w-4 h-4 text-[#52CCD3] group-hover:text-[#070707] transition-colors" />
          <span>Inspect Airframe Specifications</span>
        </button>
      </motion.div>
    </section>
  );
};

export default DjiShowcase;
