export type ProductCategory = "all" | "drones" | "accessories";
export type ProductItemCategory = Exclude<ProductCategory, "all">;
export type SpecTab = "aircraft" | "camera" | "controller";

export interface DroneProduct {
  id: string;
  name: string;
  tagline: string;
  category: ProductItemCategory;
  price: number;
  image: string;
  badge?: string;
  shortSpecs: string[];
  description: string;
  inStock: boolean;
}

export interface CartItem {
  product: DroneProduct;
  quantity: number;
}

export interface FeatureItem {
  id: string;
  icon: string;
  alt: string;
  title: string;
  content: string;
  specTab: SpecTab;
}

export interface SpecRow {
  label: string;
  value: string;
}

export interface SpecGroup {
  id: SpecTab;
  label: string;
  subtitle: string;
  specs: SpecRow[];
}

export interface ShowcaseDrone {
  id: string;
  name: string;
  series: string;
  tagline: string;
  price: number;
  image: string;
  glowRgba: string;
  keySpecs: {
    weight: string;
    flightTime: string;
    maxSpeed: string;
    camera: string;
    video: string;
    range: string;
  };
}

export interface NavLink {
  id: string;
  title: string;
}

export interface SocialLink {
  id: string;
  name: string;
  icon: string;
  link: string;
}

export interface ToastState {
  visible: boolean;
  message: string;
  type: "success" | "info";
}
