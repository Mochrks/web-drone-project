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
      {/* Perfectly Centered Luminous Cyan-Blue Gradient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center z-0"
      >
        <div className="w-[85%] max-w-[760px] h-[260px] sm:h-[340px] rounded-full gradient-01 opacity-90" />
      </div>

      {/* Responsive Centered "DRONE" Watermark */}
      <motion.div
        variants={fadeIn("up", "tween", 0.15, 0.8)}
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

      {/* Main Showcase Aircraft (Floating Motion Only) + Inspect Specs Button */}
      <motion.div
        variants={zoomIn(0.15, 0.75)}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_CONFIG}
        className="relative z-10 w-full flex flex-col items-center justify-center py-8 sm:py-14"
      >
        <motion.img
          src={dm2}
          alt="DJI Mavic Air 2 studio angle showcase"
          loading="lazy"
          decoding="async"
          animate={{ y: [0, -14, 0], rotate: [0, 1.1, -1.1, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.03, rotate: 0 }}
          className="w-full max-w-[740px] h-auto object-contain drop-shadow-[0_28px_45px_rgba(0,0,0,0.75)] cursor-pointer select-none"
        />

        <button
          type="button"
          onClick={() => dispatch(openSpecsModal("aircraft"))}
          className="group mt-6 inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#0e1824]/90 hover:bg-gradient-to-r hover:from-[#52CCD3] hover:to-[#38bdf8] border border-[#52CCD3]/50 hover:border-transparent text-[14px] font-semibold text-white hover:text-[#070707] shadow-[0_0_24px_rgba(82,204,211,0.25)] hover:shadow-[0_0_32px_rgba(0,246,255,0.55)] transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52CCD3]"
        >
          <Sliders className="w-4 h-4 text-[#52CCD3] group-hover:text-[#070707] transition-colors" />
          <span>Inspect Airframe Specifications</span>
        </button>
      </motion.div>
    </section>
  );
};

export default DjiShowcase;
