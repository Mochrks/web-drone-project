import { motion } from "framer-motion";
import { Sliders } from "lucide-react";
import { dm2 } from "../../assets";
import { useAppDispatch } from "../../store/hooks";
import { openSpecsModal } from "../../store/slices/uiSlice";
import styles from "../../styles/style";
import { fadeIn, VIEWPORT_CONFIG, zoomIn } from "../../utils/motion";

const DjiShowcase = () => {
  const dispatch = useAppDispatch();

  return (
    <section
      id="gallery"
      aria-label="DJI Mavic Air 2 visual gallery showcase"
      className={`${styles.paddingY} ${styles.flexCenter} flex-col relative overflow-hidden my-6 sm:my-10`}
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-0 w-[80%] max-w-[720px] h-[220px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full gradient-01"
      />

      {/* Responsive centered "DRONE" watermark */}
      <motion.div
        variants={fadeIn("up", "tween", 0.15, 0.8)}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_CONFIG}
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 flex items-center justify-center z-0"
      >
        <span className="font-poppins font-bold tracking-wider text-[72px] xs:text-[110px] sm:text-[160px] md:text-[220px] lg:text-[280px] leading-none text-white opacity-[0.14]">
          DRONE
        </span>
      </motion.div>

      {/* Main Showcase Aircraft */}
      <motion.div
        variants={zoomIn(0.15, 0.75)}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_CONFIG}
        className="relative z-10 w-full flex flex-col items-center justify-center py-8 sm:py-14"
      >
        <img
          src={dm2}
          alt="DJI Mavic Air 2 studio angle showcase"
          loading="lazy"
          decoding="async"
          className="w-full max-w-[760px] h-auto object-contain drop-shadow-[0_30px_45px_rgba(0,0,0,0.75)]"
        />

        <button
          type="button"
          onClick={() => dispatch(openSpecsModal("aircraft"))}
          className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.06] hover:bg-[#52CCD3]/20 border border-white/15 hover:border-[#52CCD3]/60 text-[13px] font-medium text-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52CCD3]"
        >
          <Sliders className="w-3.5 h-3.5 text-[#52CCD3]" />
          Inspect Airframe Specifications
        </button>
      </motion.div>
    </section>
  );
};

export default DjiShowcase;
