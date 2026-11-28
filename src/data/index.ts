import {
  battery,
  camera,
  dr1,
  dr2,
  dr3,
  dr4,
  facebook,
  fitur,
  instagram,
  linkedin,
  twitter,
} from "../assets";
import type { DroneProduct, FeatureItem, NavLink, SocialLink, SpecGroup } from "../types";

export const navLinks: NavLink[] = [
  { id: "product", title: "Product" },
  { id: "about", title: "About" },
  { id: "gallery", title: "Gallery" },
  { id: "contact", title: "Contact" },
];

export const DRONE_PRODUCTS: DroneProduct[] = [
  {
    id: "mavic-air-2-standard",
    name: "DJI Mavic Air 2 Standard",
    tagline: "Up Your Game — Flagship Foldable Camera Drone",
    category: "drones",
    price: 799,
    image: dr1,
    badge: "Flagship",
    shortSpecs: ["48MP Photo", "4K/60fps Video", "34-Min Flight"],
    description:
      "The complete aerial imaging powerhouse featuring a 1/2-inch CMOS sensor, 3-axis motorized gimbal, 8K Hyperlapse, APAS 3.0 obstacle avoidance, and OcuSync 2.0 10km HD transmission.",
    inStock: true,
  },
  {
    id: "mavic-air-2-fly-more",
    name: "Mavic Air 2 Fly More Combo",
    tagline: "Extended Creator Bundle with 3 Batteries",
    category: "drones",
    price: 988,
    image: dr2,
    badge: "Best Value",
    shortSpecs: ["3x Batteries", "ND Filter Set", "Shoulder Bag"],
    description:
      "Everything in the Mavic Air 2 Standard package plus two extra Intelligent Flight Batteries, a Battery Charging Hub, ND16/64/256 filters, low-noise propellers, and a travel shoulder bag.",
    inStock: true,
  },
  {
    id: "intelligent-flight-battery",
    name: "Intelligent Flight Battery",
    tagline: "3500 mAh LiPo 3S High-Energy Cell",
    category: "accessories",
    price: 115,
    image: dr3,
    badge: "34 Min",
    shortSpecs: ["3500 mAh", "Auto-Discharge", "Quick-Swap"],
    description:
      "Official DJI Mavic Air 2 Intelligent Flight Battery delivering up to 34 minutes of flight time with built-in DJI Intelligent Battery Management System monitoring real-time status.",
    inStock: true,
  },
  {
    id: "creator-nd-propeller-kit",
    name: "ND Filters & Low-Noise Kit",
    tagline: "Optical Cinema Filters + Spare Propellers",
    category: "accessories",
    price: 69,
    image: dr4,
    badge: "Creator Kit",
    shortSpecs: ["ND16/64/256", "Aerodynamic Blades", "Quick-Release"],
    description:
      "Precision optical glass ND filters for smooth shutter speed control in bright daylight paired with dynamically balanced low-noise propellers for quieter, more efficient flights.",
    inStock: true,
  },
];

export const MAIN_MAVIC_PRODUCT: DroneProduct = DRONE_PRODUCTS[0];

export const FEATURES: FeatureItem[] = [
  {
    id: "feature-1",
    icon: camera,
    alt: "Advanced 48MP Camera System icon",
    title: "Advanced Camera System",
    content:
      "The DJI Mavic Air 2 is equipped with an exceptional camera system that includes a 48-megapixel camera, 4K/60fps video, and a 3-axis gimbal. These features allow you to capture stunning aerial footage with incredible detail and stability.",
    specTab: "camera",
  },
  {
    id: "feature-2",
    icon: battery,
    alt: "Long 34-Minute Battery Life icon",
    title: "Long Battery Life",
    content:
      "The DJI Mavic Air 2 has a long-lasting battery life of up to 34 minutes, allowing you to fly longer and capture more footage. Additionally, the drone's battery is easy to replace, which means you can quickly swap out batteries and continue flying without interruption.",
    specTab: "aircraft",
  },
  {
    id: "feature-3",
    icon: fitur,
    alt: "Intelligent Flight Features icon",
    title: "Intelligent Features",
    content:
      "The drone features advanced intelligent modes, such as APAS 3.0 obstacle avoidance, ActiveTrack 3.0, and QuickShot. With obstacle avoidance, the drone detects and avoids obstacles in its flight path, ensuring a safe and seamless flight experience.",
    specTab: "controller",
  },
];

export const TECH_SPECS: SpecGroup[] = [
  {
    id: "aircraft",
    label: "Aircraft",
    subtitle: "Aerodynamic folding airframe built for endurance & speed",
    specs: [
      { label: "Takeoff Weight", value: "570 g" },
      { label: "Max Flight Time (No Wind)", value: "34 minutes" },
      { label: "Max Horizontal Speed", value: "68.4 km/h (S Mode)" },
      { label: "Max Service Ceiling", value: "5,000 m above sea level" },
      { label: "Wind Resistance", value: "Level 5 (8.5 – 10.5 m/s)" },
      { label: "Folded Dimensions", value: "180 × 97 × 84 mm" },
      { label: "Satellite Navigation", value: "GPS + GLONASS" },
      { label: "Internal Storage", value: "8 GB (Expandable up to 256 GB)" },
    ],
  },
  {
    id: "camera",
    label: "Camera",
    subtitle: "1/2-inch Quad Bayer CMOS sensor with 3-axis mechanical gimbal",
    specs: [
      { label: "Image Sensor", value: '1/2" CMOS, 48 MP Effective Pixels' },
      { label: "Lens & FOV", value: "84° FOV, 24mm eq., f/2.8" },
      { label: "Video Resolution", value: "4K Ultra HD up to 60fps" },
      { label: "Slow Motion", value: "1080p at 120fps / 240fps" },
      { label: "Hyperlapse", value: "8K Free, Circle, CourseLock, Waypoint" },
      { label: "HDR Modes", value: "HDR Photo, HDR Video & HDR Panorama" },
      { label: "Max Video Bitrate", value: "120 Mbps (MP4 / MOV H.265)" },
      { label: "Stabilization", value: "3-Axis Motorized (Tilt, Roll, Pan)" },
    ],
  },
  {
    id: "controller",
    label: "Controller",
    subtitle: "DJI RC-N1 ergonomic controller with OcuSync 2.0 HD link",
    specs: [
      { label: "Transmission System", value: "OcuSync 2.0 Dual-Frequency" },
      { label: "Max Transmission Distance", value: "10 km (FCC) / 6 km (CE)" },
      { label: "Live View Quality", value: "1080p @ 30fps Low Latency" },
      { label: "Controller Battery Life", value: "Up to 240 minutes" },
      { label: "Obstacle Sensing", value: "Forward, Backward & Downward" },
      { label: "Smart Tracking", value: "FocusTrack (ActiveTrack 3.0, POI 3.0)" },
      { label: "Flight Assist", value: "APAS 3.0 Automated Pathfinding" },
      { label: "Companion App", value: "DJI Fly (iOS & Android)" },
    ],
  },
];

export const VIDEO_HIGHLIGHTS = [
  {
    metric: "4K / 60fps",
    label: "Cinematic UHD Capture",
    detail: "Smooth high-frame-rate aerials with D-Cinelike color profile.",
  },
  {
    metric: "68 km/h",
    label: "Sport Mode Velocity",
    detail: "Responsive brushless motors track high-speed action effortlessly.",
  },
  {
    metric: "10 km",
    label: "OcuSync 2.0 Range",
    detail: "Crisp 1080p real-time downlink with anti-interference switching.",
  },
] as const;

export const socialMedia: SocialLink[] = [
  {
    id: "social-media-1",
    name: "Instagram",
    icon: instagram,
    link: "https://www.instagram.com/",
  },
  {
    id: "social-media-2",
    name: "Facebook",
    icon: facebook,
    link: "https://www.facebook.com/",
  },
  {
    id: "social-media-3",
    name: "Twitter",
    icon: twitter,
    link: "https://twitter.com/",
  },
  {
    id: "social-media-4",
    name: "LinkedIn",
    icon: linkedin,
    link: "https://www.linkedin.com/",
  },
];
