import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { card, dji, drone, icon } from "../../assets";
import { useAppDispatch } from "../../store/hooks";
import { openSpecsModal, setVideoModalOpen } from "../../store/slices/uiSlice";
import styles from "../../styles/style";
import { fadeIn, staggerContainer, textVariant, VIEWPORT_CONFIG } from "../../utils/motion";
import Button from "../ui/Button";

const Hero = () => {
  const dispatch = useAppDispatch();

  const handleLearnMore = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative z-10 flex md:flex-row flex-col items-center gap-10 md:gap-8 py-10 sm:py-14 md:py-16"
    >
      {/* Left Column */}
      <motion.div
        variants={staggerContainer(0.1, 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_CONFIG}
        className="flex-1 flex flex-col items-start w-full"
      >
        <motion.h1 variants={textVariant(0.1)} className="w-full max-w-[430px] pt-2 pb-6 sm:pb-8">
          <span className="sr-only">DJI Mavic Air 2</span>
          <img src={dji} alt="DJI Mavic Air 2" className="w-full h-auto object-contain" />
        </motion.h1>

        <motion.p variants={textVariant(0.2)} className={`${styles.paragraph} max-w-[490px]`}>
          Experience the thrill of flying with our advanced and reliable drones! Our drones are
          designed to provide an unparalleled aerial perspective, capturing stunning photos and
          videos from above.
        </motion.p>

        {/* Accessible Real Buttons — replaces image-based Details & More buttons */}
        <motion.div
          variants={fadeIn("right", "tween", 0.25, 0.7)}
          className="flex flex-wrap items-center gap-4 mt-7"
        >
          <Button variant="primary" onClick={() => dispatch(openSpecsModal("aircraft"))}>
            View Details
          </Button>
          <Button variant="outline" onClick={handleLearnMore}>
            Learn more
          </Button>
        </motion.div>

        {/* Interactive Watch Video Card */}
        <motion.div
          variants={fadeIn("up", "tween", 0.35, 0.75)}
          className="mt-10 sm:mt-14 w-full max-w-[480px]"
        >
          <button
            type="button"
            onClick={() => dispatch(setVideoModalOpen(true))}
            aria-label="Watch DJI Mavic Air 2 flight video"
            className="group relative block w-full text-left rounded-[12px] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52CCD3] transition-transform duration-300 hover:scale-[1.02]"
          >
            <img
              src={card}
              alt="Watch DJI Mavic Air 2 showcase video"
              className="w-full h-auto object-contain"
            />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#070707]/80 border border-[#52CCD3]/60 text-[12px] font-medium text-white backdrop-blur-md group-hover:bg-[#52CCD3] group-hover:text-[#070707] transition-colors">
              <Play className="w-3.5 h-3.5 fill-current" />
              Watch Showcase
            </span>
          </button>
        </motion.div>
      </motion.div>

      {/* Right Column */}
      <motion.div
        variants={staggerContainer(0.1, 0.15)}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_CONFIG}
        className="flex-1 flex flex-col items-center w-full relative"
      >
        {/* Luminous animated glow behind hero drone */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: [0.94, 1.08, 0.94], opacity: [0.45, 0.75, 0.45] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-[260px] h-[220px] sm:w-[380px] sm:h-[260px] rounded-full bg-gradient-to-tr from-[#00f6ff]/40 via-[#52CCD3]/35 to-[#3b82f6]/35 blur-[85px] z-0"
        />

        <motion.div
          variants={fadeIn("left", "tween", 0.2, 0.8)}
          className="relative z-10 w-full flex justify-center"
        >
          <motion.img
            src={drone}
            alt="DJI Mavic Air 2 aerial drone"
            fetchPriority="high"
            animate={{ y: [0, -12, 0], rotate: [0, 1, -1, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.04 }}
            className="w-full max-w-[540px] h-auto object-contain py-4 sm:py-8 drop-shadow-[0_24px_40px_rgba(0,246,255,0.2)] cursor-pointer select-none"
          />
        </motion.div>

        {/* Clickable Spec Bar */}
        <motion.button
          type="button"
          variants={fadeIn("up", "tween", 0.3, 0.7)}
          onClick={() => dispatch(openSpecsModal("camera"))}
          aria-label="Inspect speed, HD camera, and 4K video specifications"
          className="group mt-2 p-3 rounded-[14px] bg-white/[0.03] hover:bg-white/[0.08] border border-transparent hover:border-[#52CCD3]/45 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52CCD3]"
        >
          <img
            src={icon}
            alt="68 km/h max speed, HD Camera, and 4K resolution specs"
            className="w-full max-w-[365px] h-auto object-contain"
          />
          <span className="block text-[11px] uppercase tracking-widest text-[#52CCD3] mt-2 opacity-80 group-hover:opacity-100">
            Click to view full technical specs
          </span>
        </motion.button>

        <motion.p
          variants={fadeIn("up", "tween", 0.4, 0.7)}
          className={`${styles.paragraph} max-w-[540px] mt-8 sm:mt-10 text-left md:text-justify`}
        >
          The DJI Mavic Air 2 is a cutting-edge drone designed for professional and recreational
          use. With its 48-megapixel camera, 4K/60fps video recording, and 3-axis gimbal, the Mavic
          Air 2 captures stunning aerial footage with exceptional clarity and stability.
        </motion.p>
      </motion.div>
    </section>
  );
};

export default Hero;
