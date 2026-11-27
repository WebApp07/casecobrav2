import { PRODUCT_PRICES } from "../../src/config/products";

export const COLORS = [
  { label: "Black", value: "black", css: "#18181b" },
  { label: "Blue", value: "blue", css: "#1e3a8a" },
  { label: "Rose", value: "rose", css: "#881337" },
  { label: "White", value: "white", css: "#f4f4f5" },
  { label: "Red", value: "red", css: "#dc2626" },
  { label: "Green", value: "green", css: "#15803d" },
  { label: "Purple", value: "purple", css: "#7e22ce" },
  { label: "Yellow", value: "yellow", css: "#facc15" },
  { label: "Orange", value: "orange", css: "#ea580c" },
  { label: "Gray", value: "gray", css: "#71717a" },
  { label: "Pink", value: "pink", css: "#ec4899" },
  { label: "Sunset", value: "sunset", css: "linear-gradient(135deg, #fb923c, #db2777)" },
  { label: "Ocean", value: "ocean", css: "linear-gradient(135deg, #38bdf8, #1e3a8a)" },
  { label: "Lavender", value: "lavender", css: "linear-gradient(135deg, #c084fc, #6366f1)" },
] as const;

export const getColorCss = (
  value: string | null | undefined,
  customColor?: string | null,
) => {
  if (value === "custom") return customColor ?? "#18181b";

  const preset = COLORS.find((color) => color.value === value);
  if (preset) return preset.css;

  if (value?.startsWith("#")) return value;

  return "#18181b";
};

export const MODELS = {
  name: "models",
  options: [
    { label: "iPhone 18 Pro", value: "iphone18pro" },
    { label: "iPhone 18", value: "iphone18" },
    { label: "iPhone 18 Pro Max", value: "iphone18promax" },
    { label: "iPhone 17", value: "iphone17" },
    { label: "iPhone 17 Pro", value: "iphone17pro" },
    { label: "iPhone 17e", value: "iphone17e" },
    { label: "iPhone 17 Pro Max", value: "iphone17promax" },
    { label: "iPhone Air", value: "iphoneair" },
    { label: "iPhone 16e", value: "iphone16e" },
    { label: "iPhone 16 Pro", value: "iphone16pro" },
    { label: "iPhone 16 Plus", value: "iphone16plus" },
    { label: "iPhone 16", value: "iphone16" },
    { label: "iPhone 16 Pro Max", value: "iphone16promax" },
    { label: "iPhone 15", value: "iphone15" },
    { label: "iPhone 15 Pro", value: "iphone15pro" },
    { label: "iPhone 15 Pro Max", value: "iphone15promax" },
    { label: "iPhone 15 Plus", value: "iphone15plus" },
    { label: "iPhone 14", value: "iphone14" },
    { label: "iPhone 14 Pro Max", value: "iphone14promax" },
    { label: "iPhone 14 Pro", value: "iphone14pro" },
    { label: "iPhone 14 Plus", value: "iphone14plus" },
    { label: "iPhone 13 Pro Max", value: "iphone13promax" },
    { label: "iPhone 13 Pro", value: "iphone13pro" },
    { label: "iPhone 13", value: "iphone13" },
    { label: "iPhone 13 mini", value: "iphone13mini" },
    { label: "iPhone 12 Pro", value: "iphone12pro" },
    { label: "iPhone 12", value: "iphone12" },
    { label: "iPhone 12 Pro Max", value: "iphone12promax" },
    { label: "iPhone 12 mini", value: "iphone12mini" },
    { label: "iPhone 11", value: "iphone11" },
    { label: "iPhone 11 Pro", value: "iphone11pro" },
    { label: "iPhone 11 Pro Max", value: "iphone11promax" },
    { label: "iPhone X", value: "iphonex" },
    { label: "iPhone XR", value: "iphonexr" },
    { label: "iPhone XS", value: "iphonexs" },
    { label: "iPhone XS Max", value: "iphonexsmax" },
  ],
} as const;

export const MATERIALS = {
  name: "material",
  options: [
    {
      label: "Silicone",
      value: "silicone",
      description: "Flexible and shock-absorbing",
      price: PRODUCT_PRICES.material.silicone,
    },
    {
      label: "Soft polycarbonate",
      value: "polycarbonate",
      description: "Slim, rigid, scratch-resistant",
      price: PRODUCT_PRICES.material.polycarbonate,
    },
  ],
} as const;

export const FINISHES = {
  name: "finish",
  options: [
    {
      label: "Smooth",
      value: "smooth",
      description: "Glossy, vibrant print",
      price: PRODUCT_PRICES.finish.smooth,
    },
    {
      label: "Textured",
      value: "textured",
      description: "Soft, grippy feel",
      price: PRODUCT_PRICES.finish.textured,
    },
  ],
} as const;
