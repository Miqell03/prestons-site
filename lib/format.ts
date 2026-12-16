export const money = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

export const priceLabel = (min: number, max: number) => (min === max ? money(min) : `From ${money(min)}`);

/** Our own photos in /public/photos come pre-sized: name-480.jpg, name-800.jpg, name-1200.jpg */
const LOCAL_WIDTHS = [480, 800, 1200];
const isLocal = (src: string) => src.startsWith("/photos/");

/** Shopify's CDN resizes on the fly; local photos pick the nearest pre-made size. */
export function shopImg(src: string, width: number) {
  if (!src) return src;
  if (isLocal(src)) return src.replace(/\.jpg$/, `-${LOCAL_WIDTHS.find((w) => w >= width) ?? 1200}.jpg`);
  const u = new URL(src.startsWith("//") ? `https:${src}` : src);
  u.searchParams.set("width", String(width));
  return u.toString();
}

export const srcSet = (src: string, widths = [320, 480, 640, 900, 1200]) => (isLocal(src) ? LOCAL_WIDTHS : widths).map((w) => `${shopImg(src, w)} ${w}w`).join(", ");

export const SHOP_URL = "https://prestonscandyshop.com";

/** Shopify cart link: opens the real checkout with these one-time items. */
export const checkoutUrl = (items: { variantId: number; qty: number }[]) =>
  items.length ? `${SHOP_URL}/cart/${items.map((i) => `${i.variantId}:${i.qty}`).join(",")}` : null;

/** Adds a subscription (selling plan) to the Shopify cart, then shows the Shopify cart. */
export const subscribeUrl = (variantId: number, sellingPlan: number) =>
  `${SHOP_URL}/cart/add?id=${variantId}&quantity=1&selling_plan=${sellingPlan}`;
