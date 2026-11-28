import { motion } from "framer-motion";
import { BatteryCharging, Camera, Radio, Sliders } from "lucide-react";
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
      {/* Vibrant Animated Aerospace Aurora Glow */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [0.95, 1.12, 0.95], opacity: [0.75, 1, 0.75] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute z-0 w-[90%] max-w-[820px] h-[300px] sm:h-[380px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full gradient-01"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1.08, 0.92, 1.08], opacity: [0.45, 0.75, 0.45] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute z-0 w-[340px] sm:w-[480px] h-[220px] sm:h-[280px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#00f6ff]/50 via-[#52CCD3]/45 to-[#3b82f6]/50 blur-[90px]"
      />

      {/* Animated Aerospace Radar / HUD Rings */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute z-0 w-[290px] h-[290px] sm:w-[440px] sm:h-[440px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#52CCD3]/25"
      >
        <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#00f6ff] shadow-[0_0_14px_#00f6ff]" />
      </motion.div>
      <motion.div
        aria-hidden="true"
        animate={{ rotate: -360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute z-0 w-[380px] h-[380px] sm:w-[580px] sm:h-[580px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#52CCD3]/15 hidden xs:block"
      >
        <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#38bdf8] shadow-[0_0_12px_#38bdf8]" />
      </motion.div>

      {/* Responsive Centered "DRONE" Watermark */}
      <motion.div
        variants={fadeIn("up", "tween", 0.15, 0.8)}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_CONFIG}
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 flex items-center justify-center z-0"
      >
        <span className="font-poppins font-bold tracking-wider text-[72px] xs:text-[110px] sm:text-[160px] md:text-[220px] lg:text-[280px] leading-none text-white/[0.16] drop-shadow-[0_0_45px_rgba(82,204,211,0.28)]">
          DRONE
        </span>
      </motion.div>

      {/* Floating Telemetry Callouts (Desktop) */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
        className="hidden md:flex items-center gap-2.5 absolute top-14 left-6 lg:left-14 z-10 px-4 py-2.5 rounded-2xl bg-[#0c141d]/80 backdrop-blur-md border border-[#52CCD3]/35 shadow-[0_0_24px_rgba(82,204,211,0.18)]"
      >
        <Camera className="w-4 h-4 text-[#00f6ff]" aria-hidden="true" />
        <div className="leading-tight">
          <p className="text-[12px] font-semibold text-white">4K / 60fps HDR</p>
          <p className="text-[10px] text-dimWhite">48MP 1/2&quot; CMOS Sensor</p>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="hidden md:flex items-center gap-2.5 absolute top-16 right-6 lg:right-14 z-10 px-4 py-2.5 rounded-2xl bg-[#0c141d]/80 backdrop-blur-md border border-[#52CCD3]/35 shadow-[0_0_24px_rgba(82,204,211,0.18)]"
      >
        <BatteryCharging className="w-4 h-4 text-[#00f6ff]" aria-hidden="true" />
        <div className="leading-tight">
          <p className="text-[12px] font-semibold text-white">34-Min Flight</p>
          <p className="text-[10px] text-dimWhite">Max Speed 68.4 km/h</p>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="hidden lg:flex items-center gap-2.5 absolute bottom-20 right-16 z-10 px-4 py-2.5 rounded-2xl bg-[#0c141d]/80 backdrop-blur-md border border-[#52CCD3]/35 shadow-[0_0_24px_rgba(82,204,211,0.18)]"
      >
        <Radio className="w-4 h-4 text-[#00f6ff]" aria-hidden="true" />
        <div className="leading-tight">
          <p className="text-[12px] font-semibold text-white">10 km OcuSync 2.0</p>
          <p className="text-[10px] text-dimWhite">1080p Live Video Link</p>
        </div>
      </motion.div>

      {/* Main Showcase Aircraft with Continuous Hover-Flight Animation */}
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
          animate={{ y: [0, -16, 0], rotate: [0, 1.2, -1.2, 0] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.04, rotate: 0 }}
          className="w-full max-w-[740px] h-auto object-contain drop-shadow-[0_30px_50px_rgba(0,246,255,0.22)] cursor-pointer select-none"
        />

        {/* Synced Glowing Hover Shadow */}
        <motion.div
          aria-hidden="true"
          animate={{ scaleX: [1, 0.8, 1], opacity: [0.65, 0.35, 0.65] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
          className="w-52 sm:w-72 h-5 -mt-2 mb-5 rounded-full bg-gradient-to-r from-transparent via-[#00f6ff]/45 to-transparent blur-md pointer-events-none"
        />

        <button
          type="button"
          onClick={() => dispatch(openSpecsModal("aircraft"))}
          className="group relative overflow-hidden inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#0e1824]/90 hover:bg-gradient-to-r hover:from-[#52CCD3] hover:to-[#38bdf8] border border-[#52CCD3]/50 hover:border-transparent text-[14px] font-semibold text-white hover:text-[#070707] shadow-[0_0_24px_rgba(82,204,211,0.25)] hover:shadow-[0_0_32px_rgba(0,246,255,0.55)] transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52CCD3]"
        >
          <Sliders className="w-4 h-4 text-[#52CCD3] group-hover:text-[#070707] transition-colors" />
          <span>Inspect Airframe Specifications</span>
        </button>
      </motion.div>
    </section>
  );
};

export default DjiShowcase;
