import { motion } from "framer-motion";
import { remote } from "../../assets";
import { useAppDispatch } from "../../store/hooks";
import { openSpecsModal } from "../../store/slices/uiSlice";
import styles, { layout } from "../../styles/style";
import { fadeIn, VIEWPORT_CONFIG } from "../../utils/motion";
import Button from "../ui/Button";

const ControllerSection = () => {
  const dispatch = useAppDispatch();

  return (
    <section aria-labelledby="controller-heading" className={layout.sectionReverse}>
      <motion.div
        variants={fadeIn("right", "tween", 0.15, 0.75)}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_CONFIG}
        className={layout.sectionImgReverse}
      >
        <img
          src={remote}
          alt="DJI RC-N1 remote controller with smartphone mount"
          loading="lazy"
          decoding="async"
          className="w-full max-w-[520px] h-auto relative z-10 object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.65)]"
        />
      </motion.div>

      <motion.div
        variants={fadeIn("left", "tween", 0.2, 0.75)}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_CONFIG}
        className={layout.sectionInfo}
      >
        <h2 id="controller-heading" className={styles.heading2}>
          Easy to Fly
        </h2>
        <p className={`${styles.paragraph} max-w-[580px] mt-5`}>
          The DJI Mavic Air 2 navigates complex environments with ease, making it ideal for
          capturing stunning aerial footage and photos. Its compact foldable design and ergonomic
          RC-N1 controller with OcuSync 2.0 allow effortless portability and intuitive control
          wherever your travels take you.
        </p>
        <Button
          variant="outline-lg"
          onClick={() => dispatch(openSpecsModal("controller"))}
          className="mt-8"
        >
          See Details
        </Button>
      </motion.div>
    </section>
  );
};

export default ControllerSection;
