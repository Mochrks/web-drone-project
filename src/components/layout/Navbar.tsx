import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { close, menu, search } from "../../assets";
import { navLinks } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { toggleCart } from "../../store/slices/cartSlice";
import {
  setActiveNav,
  setMobileMenuOpen,
  setSearchOpen,
  toggleMobileMenu,
} from "../../store/slices/uiSlice";
import styles from "../../styles/style";
import { navVariants } from "../../utils/motion";

const Navbar = () => {
  const dispatch = useAppDispatch();
  const activeNav = useAppSelector((state) => state.ui.activeNav);
  const isMobileMenuOpen = useAppSelector((state) => state.ui.isMobileMenuOpen);
  const cartCount = useAppSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isMobileMenuOpen) {
        dispatch(setMobileMenuOpen(false));
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        dispatch(setSearchOpen(true));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen, dispatch]);

  const handleNavClick = (title: string) => {
    dispatch(setActiveNav(title));
    dispatch(setMobileMenuOpen(false));
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#070707]/90 backdrop-blur-md border-b border-white/[0.06]">
      <div className={`${styles.paddingX} ${styles.flexCenter}`}>
        <div className={styles.boxWidth}>
          <motion.nav
            variants={navVariants}
            initial="hidden"
            animate="show"
            aria-label="Primary navigation"
            className="w-full flex py-4 justify-between items-center relative"
          >
            {/* Brand Logo */}
            <a
              href="#home"
              onClick={() => handleNavClick("Home")}
              className="font-poppins font-semibold text-[21px] sm:text-[22px] text-white tracking-tight hover:text-[#52CCD3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52CCD3] rounded"
            >
              Mochrks
            </a>

            {/* Desktop Nav Links */}
            <ul className="list-none sm:flex hidden justify-end items-center flex-1 gap-8 md:gap-10">
              {navLinks.map((nav) => (
                <li key={nav.id}>
                  <a
                    href={`#${nav.id}`}
                    onClick={() => handleNavClick(nav.title)}
                    className={`font-poppins text-[15px] transition-colors py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52CCD3] rounded ${
                      activeNav === nav.title
                        ? "text-[#52CCD3] font-medium"
                        : "text-dimWhite hover:text-white"
                    }`}
                  >
                    {nav.title}
                  </a>
                </li>
              ))}
            </ul>

            {/* Action Cluster: Search + Cart + Mobile Menu Toggle */}
            <div className="flex items-center gap-2 sm:gap-3 sm:ml-8">
              <button
                type="button"
                onClick={() => dispatch(setSearchOpen(true))}
                aria-label="Open search"
                title="Search (Ctrl+K)"
                className="p-2 rounded-lg text-white hover:bg-white/10 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52CCD3]"
              >
                <img
                  src={search}
                  alt=""
                  aria-hidden="true"
                  className="w-[20px] h-[20px] object-contain"
                />
              </button>

              <button
                type="button"
                onClick={() => dispatch(toggleCart())}
                aria-label={`Open shopping cart, ${cartCount} items`}
                className="relative p-2 rounded-lg text-white hover:bg-white/10 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52CCD3]"
              >
                <ShoppingBag className="w-[20px] h-[20px]" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#52CCD3] text-[#070707] text-[10px] font-bold flex items-center justify-center">
                    {cartCount > 9 ? "9+" : cartCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => dispatch(toggleMobileMenu())}
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-nav-menu"
                className="sm:hidden p-2 rounded-lg text-white hover:bg-white/10 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52CCD3]"
              >
                <img
                  src={isMobileMenuOpen ? close : menu}
                  alt=""
                  aria-hidden="true"
                  className="w-[24px] h-[24px] object-contain"
                />
              </button>
            </div>

            {/* Mobile Dropdown Menu — z-50 dark high-contrast surface above Hero */}
            <AnimatePresence>
              {isMobileMenuOpen && (
                <motion.div
                  id="mobile-nav-menu"
                  initial={{ opacity: 0, y: -12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.18 }}
                  className="sm:hidden absolute top-[68px] right-0 z-50 w-56 p-4 rounded-[14px] bg-[#0d0f14]/98 border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-xl"
                >
                  <ul className="list-none flex flex-col gap-1">
                    {navLinks.map((nav) => (
                      <li key={nav.id}>
                        <a
                          href={`#${nav.id}`}
                          onClick={() => handleNavClick(nav.title)}
                          className={`block w-full px-3.5 py-2.5 rounded-[10px] font-poppins text-[16px] font-medium transition-colors ${
                            activeNav === nav.title
                              ? "bg-[#52CCD3]/15 text-[#52CCD3]"
                              : "text-white hover:bg-white/10"
                          }`}
                        >
                          {nav.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
