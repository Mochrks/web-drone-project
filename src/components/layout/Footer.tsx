import { motion } from "framer-motion";
import { favicon } from "../../assets";
import { navLinks, socialMedia } from "../../data";
import { useAppDispatch } from "../../store/hooks";
import { setActiveNav } from "../../store/slices/uiSlice";
import styles from "../../styles/style";
import { footerVariants, VIEWPORT_CONFIG } from "../../utils/motion";

const Footer = () => {
  const dispatch = useAppDispatch();

  return (
    <motion.footer
      id="contact"
      variants={footerVariants}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT_CONFIG}
      className={`${styles.flexCenter} py-10 flex-col w-full`}
    >
      <div className="w-full flex flex-col md:flex-row justify-between items-center gap-6 pt-8 border-t border-white/15">
        {/* Brand Mark & Quick Links */}
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
          <a
            href="#home"
            onClick={() => dispatch(setActiveNav("Home"))}
            aria-label="Back to top"
            className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52CCD3] rounded"
          >
            <img
              src={favicon}
              alt="Mochrks logo"
              loading="lazy"
              decoding="async"
              className="w-[46px] h-[54px] object-contain transition-transform group-hover:scale-105"
            />
            <span className="font-poppins font-semibold text-white text-[18px] group-hover:text-[#52CCD3] transition-colors">
              Mochrks
            </span>
          </a>

          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-4">
            {navLinks.map((nav) => (
              <a
                key={nav.id}
                href={`#${nav.id}`}
                onClick={() => dispatch(setActiveNav(nav.title))}
                className="text-[13px] text-dimWhite hover:text-[#52CCD3] transition-colors"
              >
                {nav.title}
              </a>
            ))}
          </nav>
        </div>

        {/* Copyright */}
        <p className="font-poppins font-normal text-center text-[14px] sm:text-[15px] leading-[24px] text-dimWhite">
          Copyright &copy; 2026 Mochrks. All Rights Reserved.
        </p>

        {/* Social Media Links */}
        <div className="flex flex-row items-center gap-5">
          {socialMedia.map((social) => (
            <a
              key={social.id}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow Mochrks on ${social.name}`}
              className="p-2 rounded-full bg-white/[0.04] border border-white/10 hover:border-[#52CCD3]/60 hover:bg-[#52CCD3]/15 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52CCD3]"
            >
              <img
                src={social.icon}
                alt={social.name}
                loading="lazy"
                decoding="async"
                className="w-[18px] h-[18px] object-contain"
              />
            </a>
          ))}
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
