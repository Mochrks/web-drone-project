import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { card, dji, drone, icon } from "../../assets";
import { useAppDispatch } from "../../store/hooks";
import { openSpecsModal, setVideoModalOpen } from "../../store/slices/uiSlice";
import styles from "../../styles/style";
import { fadeIn, textVariant, VIEWPORT_CONFIG, zoomIn } from "../../utils/motion";
import { scrollToSection } from "../../utils/smoothScroll";
import Button from "../ui/Button";

const Hero = () => {
  const dispatch = useAppDispatch();

  const handleLearnMore = () => {
    scrollToSection("about");
  };

  return (
    <section
      id="home"
      className="relative z-10 flex md:flex-row flex-col items-center gap-10 md:gap-8 py-10 sm:py-14 md:py-16"
    >
      {/* Left Column — Every item individually smooth fade-in & fade-out */}
      <div className="flex-1 flex flex-col items-start w-full">
        <motion.h1
          variants={textVariant(0.04)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_CONFIG}
          className="w-full max-w-[430px] pt-2 pb-6 sm:pb-8"
        >
          <span className="sr-only">DJI Mavic Air 2</span>
          <img src={dji} alt="DJI Mavic Air 2" className="w-full h-auto object-contain" />
        </motion.h1>

        <motion.p
          variants={textVariant(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_CONFIG}
          className={`${styles.paragraph} max-w-[490px]`}
        >
          Experience the thrill of flying with our advanced and reliable drones! Our drones are
          designed to provide an unparalleled aerial perspective, capturing stunning photos and
          videos from above.
        </motion.p>

        {/* Accessible Real Buttons — equal width & height */}
        <motion.div
          variants={fadeIn("up", "tween", 0.18, 0.8)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_CONFIG}
          className="flex flex-wrap items-center gap-4 mt-7"
        >
          <Button
            variant="primary"
            onClick={() => dispatch(openSpecsModal("aircraft"))}
            className="min-w-[152px]"
          >
            View Details
          </Button>
          <Button variant="outline" onClick={handleLearnMore} className="min-w-[152px]">
            Learn more
          </Button>
        </motion.div>

        {/* Interactive Watch Video Card */}
        <motion.div
          variants={fadeIn("up", "tween", 0.24, 0.85)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_CONFIG}
          className="mt-10 sm:mt-14 w-full max-w-[480px]"
        >
          <button
            type="button"
            onClick={() => dispatch(setVideoModalOpen(true))}
            aria-label="Watch DJI Mavic Air 2 flight video"
            className="group relative block w-full text-left rounded-[12px] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52CCD3] transition-transform duration-300 hover:scale-[1.02] cursor-pointer"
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
      </div>

      {/* Right Column — Enlarged static Hero Drone with smooth scroll fade-in/fade-out */}
      <div className="flex-1 flex flex-col items-center w-full">
        <motion.div
          variants={zoomIn(0.08, 0.85)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_CONFIG}
          className="w-full flex justify-center"
        >
          <img
            src={drone}
            alt="DJI Mavic Air 2 aerial drone"
            fetchPriority="high"
            className="w-full max-w-[600px] lg:max-w-[650px] h-auto object-contain py-3 sm:py-6 drop-shadow-[0_24px_38px_rgba(0,0,0,0.65)] select-none"
          />
        </motion.div>

        {/* Clickable Spec Bar */}
        <motion.button
          type="button"
          variants={fadeIn("up", "tween", 0.16, 0.8)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_CONFIG}
          onClick={() => dispatch(openSpecsModal("camera"))}
          aria-label="Inspect speed, HD camera, and 4K video specifications"
          className="group mt-2 p-3 rounded-[14px] bg-white/[0.03] hover:bg-white/[0.08] border border-transparent hover:border-[#52CCD3]/45 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52CCD3] cursor-pointer"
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
          variants={fadeIn("up", "tween", 0.24, 0.8)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_CONFIG}
          className={`${styles.paragraph} max-w-[540px] mt-8 sm:mt-10 text-left md:text-justify`}
        >
          The DJI Mavic Air 2 is a cutting-edge drone designed for professional and recreational
          use. With its 48-megapixel camera, 4K/60fps video recording, and 3-axis gimbal, the Mavic
          Air 2 captures stunning aerial footage with exceptional clarity and stability.
        </motion.p>
      </div>
    </section>
  );
};

export default Hero;
