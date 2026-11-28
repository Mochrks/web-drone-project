import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Info, X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { hideToast } from "../../store/slices/uiSlice";

const Toast = () => {
  const dispatch = useAppDispatch();
  const { visible, message, type } = useAppSelector((state) => state.ui.toast);

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      dispatch(hideToast());
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [visible, message, dispatch]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-5 right-5 z-[120] max-w-sm flex items-center gap-3 px-4 py-3 rounded-[12px] bg-[#0d1117]/95 border border-[#52CCD3]/45 text-white shadow-[0_14px_40px_-8px_rgba(0,0,0,0.75)] backdrop-blur-md"
        >
          {type === "success" ? (
            <CheckCircle2 className="w-5 h-5 text-[#52CCD3] shrink-0" />
          ) : (
            <Info className="w-5 h-5 text-[#52CCD3] shrink-0" />
          )}
          <p className="text-[13px] font-medium leading-snug">{message}</p>
          <button
            type="button"
            onClick={() => dispatch(hideToast())}
            aria-label="Dismiss notification"
            className="text-dimWhite hover:text-white transition p-0.5 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
