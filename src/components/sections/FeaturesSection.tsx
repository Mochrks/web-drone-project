import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { FEATURES } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { setActiveFeatureId } from "../../store/slices/productSlice";
import { openSpecsModal } from "../../store/slices/uiSlice";
import styles, { layout } from "../../styles/style";
import type { FeatureItem } from "../../types";
import { fadeIn, staggerContainer, textVariant, VIEWPORT_CONFIG } from "../../utils/motion";
import Button from "../ui/Button";

interface FeatureCardProps {
  feature: FeatureItem;
  isActive: boolean;
  onSelect: (feature: FeatureItem) => void;
}

const FeatureCard = ({ feature, isActive, onSelect }: FeatureCardProps) => (
  <button
    type="button"
    data-active={isActive}
    onClick={() => onSelect(feature)}
    className="w-full text-left flex flex-row items-start p-5 sm:p-6 rounded-[20px] feature-card glassmorphism focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52CCD3] cursor-pointer group"
  >
    <div
      className={`w-[56px] h-[56px] sm:w-[64px] sm:h-[64px] rounded-full shrink-0 ${styles.flexCenter} bg-dimBlue border border-[#52CCD3]/25`}
    >
      <img
        src={feature.icon}
        alt={feature.alt}
        loading="lazy"
        decoding="async"
        className="w-[52%] h-[52%] object-contain"
      />
    </div>
    <div className="flex-1 flex flex-col ml-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-poppins font-semibold text-white text-[17px] sm:text-[18px] leading-[1.35]">
          {feature.title}
        </h3>
        <ChevronRight className="w-4 h-4 text-[#52CCD3] shrink-0 transition-transform group-hover:translate-x-1" />
      </div>
      <p className="font-poppins font-normal text-dimWhite text-[14px] sm:text-[15px] leading-[1.65] mt-1.5">
        {feature.content}
      </p>
    </div>
  </button>
);

const FeaturesSection = () => {
  const dispatch = useAppDispatch();
  const activeFeatureId = useAppSelector((state) => state.product.activeFeatureId);

  const handleSelectFeature = (feature: FeatureItem) => {
    dispatch(setActiveFeatureId(feature.id));
    dispatch(openSpecsModal(feature.specTab));
  };

  const handleSeeProduct = () => {
    document.getElementById("product")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="about"
      className="flex md:flex-row flex-col py-16 md:py-24 gap-10 md:gap-12 items-start"
    >
      <motion.div
        variants={staggerContainer(0.1, 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_CONFIG}
        className={layout.sectionInfo}
      >
        <motion.h2 variants={textVariant(0.1)} className={styles.heading2}>
          Unleash Your Creativity, <br className="sm:block hidden" /> with High-Tech Drones for
          Aerial Photography and Videography.
        </motion.h2>

        <motion.p variants={textVariant(0.2)} className={`${styles.paragraph} max-w-[560px] mt-5`}>
          With advanced features such as obstacle avoidance, follow-me mode, and 4K video, our
          drones are the perfect tool for photographers, videographers, and hobbyists alike. Whether
          you&apos;re looking to capture breathtaking landscapes, action-packed sports events, or
          simply have fun flying, our drones are up for the task. Shop now and take your photography
          and videography to new heights!
        </motion.p>

        <motion.div variants={fadeIn("up", "tween", 0.3, 0.65)} className="mt-8">
          <Button variant="outline-lg" onClick={handleSeeProduct}>
            See Product
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        variants={fadeIn("left", "tween", 0.2, 0.75)}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_CONFIG}
        className="flex-1 flex flex-col gap-5 w-full"
      >
        {FEATURES.map((feature) => (
          <FeatureCard
            key={feature.id}
            feature={feature}
            isActive={activeFeatureId === feature.id}
            onSelect={handleSelectFeature}
          />
        ))}
      </motion.div>
    </section>
  );
};

export default FeaturesSection;
