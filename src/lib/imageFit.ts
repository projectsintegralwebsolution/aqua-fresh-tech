/**
 * Isolated product machinery cutouts and technical diagrams that must use
 * `object-contain` so equipment edges and labels are never cropped or distorted.
 * Industrial/factory photographs use `object-cover`.
 */
const ISOLATED_PRODUCT_IMAGES = new Set<string>([
  "/images/products/industrial-inkjet-coding-machine.webp",
  "/images/products/automatic-ro-water-treatment-plant.webp",
  "/images/products/commercial-ro-plant-diagram.webp",
  "/images/products/dm-demineralization-plant.webp",
  "/images/products/fully-stainless-steel-ro-plant.webp",
  "/images/products/mineral-water-plant.webp",
]);

export function isIsolatedProductImage(src: string): boolean {
  return ISOLATED_PRODUCT_IMAGES.has(src);
}
