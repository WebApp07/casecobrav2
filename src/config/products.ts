export const PRODUCT_PRICES = {
  material: {
    silicone: 0,
    polycarbonate: 8_00,
  },
  finish: {
    smooth: 0,
    textured: 4_00,
  },
  accessories: {
    magsafeCharger: 15_00,
  },
} as const;

// All prices are stored in cents. 29_99 = $29.99.
export const BASE_PRICE = 29_99;
