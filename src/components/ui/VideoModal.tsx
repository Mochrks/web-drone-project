import { useState } from "react";
import { Pause, Play, Radio, Sliders, ShoppingBag } from "lucide-react";
import { drone } from "../../assets";
import { VIDEO_HIGHLIGHTS } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { openSpecsModal, setVideoModalOpen } from "../../store/slices/uiSlice";
import { scrollToSection } from "../../utils/smoothScroll";
import Button from "./Button";
import Modal from "./Modal";

const VideoModal = () => {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.ui.isVideoModalOpen);
  const [isPlaying, setIsPlaying] = useState(true);

  const handleClose = () => dispatch(setVideoModalOpen(false));

  const handleExploreSpecs = () => {
    dispatch(setVideoModalOpen(false));
    dispatch(openSpecsModal("camera"));
  };

  const handleShopNow = () => {
    dispatch(setVideoModalOpen(false));
    scrollToSection("product");
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="DJI Mavic Air 2 — Flight Showcase"
      subtitle="Official 4K/60fps Aerial Performance & Telemetry Preview"
      maxWidthClass="max-w-3xl"
    >
      <div className="space-y-6">
        {/* Interactive cinematic telemetry reel preview */}
        <div className="relative overflow-hidden rounded-[14px] border border-white/10 bg-gradient-to-br from-[#0b1319] via-[#090d12] to-[#070707] aspect-video flex flex-col items-center justify-center p-6">
          <div
            className="absolute inset-0 pointer-events-none opacity-45"
            style={{
              background:
                "radial-gradient(circle at 50% 45%, rgba(82,204,211,0.32), transparent 65%)",
            }}
          />

          {/* HUD Top Bar */}
          <div className="absolute top-3 left-4 right-4 flex items-center justify-between text-[11px] sm:text-[12px] font-mono text-white/75">
            <span className="inline-flex items-center gap-1.5 text-[#52CCD3]">
              <Radio className={`w-3.5 h-3.5 ${isPlaying ? "animate-pulse" : ""}`} />
              OCUSYNC 2.0 • 1080P LIVE
            </span>
            <span className="px-2 py-0.5 rounded bg-black/50 border border-white/10">
              {isPlaying ? "REC 00:34:12 • 4K 60FPS" : "PAUSED • STANDBY"}
            </span>
          </div>

          <img
            src={drone}
            alt="DJI Mavic Air 2 in flight preview"
            className={`relative z-10 w-[72%] max-w-[360px] object-contain drop-shadow-[0_24px_32px_rgba(82,204,211,0.22)] transition-transform duration-700 ${
              isPlaying ? "scale-105 -translate-y-1.5" : "scale-100 translate-y-0"
            }`}
          />

          {/* HUD Bottom Control Bar */}
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#52CCD3] hover:text-[#070707] text-white text-[12px] font-medium backdrop-blur-md transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52CCD3]"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {isPlaying ? "Pause Flight Preview" : "Resume Flight Preview"}
            </button>
            <span className="hidden xs:inline-block text-[11px] font-mono text-dimWhite">
              ALT 120M • SPD 68 KM/H • BAT 94%
            </span>
          </div>
        </div>

        {/* Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {VIDEO_HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="rounded-[12px] p-4 bg-white/[0.04] border border-white/10"
            >
              <p className="text-[20px] font-bold text-[#52CCD3]">{item.metric}</p>
              <p className="text-[14px] font-semibold text-white mt-1">{item.label}</p>
              <p className="text-[12px] text-dimWhite mt-1 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-white/10">
          <Button variant="outline" onClick={handleExploreSpecs} className="min-w-[152px]">
            <Sliders className="w-4 h-4" />
            Explore Specs
          </Button>
          <Button variant="primary" onClick={handleShopNow} className="min-w-[152px]">
            <ShoppingBag className="w-4 h-4" />
            Shop Now
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default VideoModal;
