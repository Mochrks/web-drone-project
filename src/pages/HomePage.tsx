import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";
import ControllerSection from "../components/sections/ControllerSection";
import DjiShowcase from "../components/sections/DjiShowcase";
import FeaturesSection from "../components/sections/FeaturesSection";
import Hero from "../components/sections/Hero";
import ShopSection from "../components/sections/ShopSection";
import CartDrawer from "../components/ui/CartDrawer";
import ProductModal from "../components/ui/ProductModal";
import SearchModal from "../components/ui/SearchModal";
import SpecsModal from "../components/ui/SpecsModal";
import Toast from "../components/ui/Toast";
import VideoModal from "../components/ui/VideoModal";
import styles from "../styles/style";

const HomePage = () => (
  <div className="bg-darkBg min-h-screen w-full overflow-x-clip text-white">
    <Navbar />

    <main>
      {/* Hero Band with atmospheric heropbg background */}
      <div
        className={`${styles.paddingX} ${styles.flexCenter} bg-hero-pattern bg-cover bg-no-repeat bg-center relative`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#070707]/40 via-transparent to-[#070707]"
        />
        <div className={`${styles.boxWidth} relative z-10`}>
          <Hero />
        </div>
      </div>

      {/* Main Content Sections */}
      <div className={`bg-darkBg ${styles.paddingX} ${styles.flexCenter}`}>
        <div className={styles.boxWidth}>
          <DjiShowcase />
          <ShopSection />
          <FeaturesSection />
          <ControllerSection />
        </div>
      </div>
    </main>

    <div className={`bg-darkBg ${styles.paddingX} ${styles.flexCenter}`}>
      <div className={styles.boxWidth}>
        <Footer />
      </div>
    </div>

    {/* Interactive Overlays */}
    <VideoModal />
    <SpecsModal />
    <ProductModal />
    <SearchModal />
    <CartDrawer />
    <Toast />
  </div>
);

export default HomePage;
