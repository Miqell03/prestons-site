import "server-only";
import { COPY } from "./copy";
import { BOX_HANDLE, COLLECTIONS, ORIGINALS, PHOTOS, TYPES, type CollectionId, type TypeId } from "./catalog";

export const SHOP_URL = "https://prestonscandyshop.com";

export type Variant = { id: number; title: string; price: number; available: boolean; sellingPlans: { id: number; name: string; price: number }[] };
export type Product = {
  handle: string;
  title: string;
  description: string;
  ingredients: string | null;
  allergens: string | null;
  images: string[];
  variants: Variant[];
  minPrice: number;
  maxPrice: number;
  available: boolean;
  type: TypeId | null;
  collections: CollectionId[];
  original: boolean;
  /** sizes found in option names or the description (e.g. "8 oz", "6 pieces") */
  size: string | null;
};

type RawVariant = { id: number; title: string; price: string; available: boolean };
type RawProduct = { handle: string; title: string; body_html: string; images: { src: string }[]; variants: RawVariant[] };

function decode(s: string) {
  return s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&rsquo;|&lsquo;/g, "'")
    .replace(/&quot;|&ldquo;|&rdquo;/g, '"')
    .replace(/&ndash;|&mdash;/g, "–")
    .replace(/&[a-z]+;/g, " ");
}

function toText(html: string) {
  const t = decode(
    html
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/(p|li|div|h\d)>/gi, "\n")
      .replace(/<[^>]+>/g, ""),
  );
  return t
    .split("\n")
    .map((l) => l.replace(/[ \t]+/g, " ").trim())
    .filter(Boolean)
    .join("\n");
}

const flat = (t: string) => t.replace(/\s*\n\s*/g, " ").replace(/\s{2,}/g, " ").trim();

/** Split the shop description into description / ingredients / allergen caution. */
function split(html: string) {
  const text = toText(html);
  const m = text.match(/\bingredients\b\s*\n?\s*:|\bingredients\b\s*\n/i);
  const description = flat(m ? text.slice(0, m.index) : text);
  let rest = m ? text.slice(m.index! + m[0].length) : "";
  let allergens: string | null = null;
  const c = rest.match(/\b(caution|contains)\b\s*:?/i);
  if (c) {
    allergens = flat(rest.slice(c.index!)).replace(/^caution\s*:?\s*/i, "");
    rest = rest.slice(0, c.index);
  }
  const ingredients = flat(rest) || null;
  return { description, ingredients, allergens };
}

function sizeOf(p: RawProduct, description: string) {
  const fromVariants = p.variants.map((v) => v.title).filter((t) => /\b(oz|lb|pieces?)\b/i.test(t));
  if (fromVariants.length) return fromVariants.map((t) => t.replace(/^.*\/\s*/, "").replace(/0z/, "oz")).filter((v, i, a) => a.indexOf(v) === i).join(" or ");
  const m = description.match(/\b(\d+(?:\.\d+)?\s?(?:oz|ounces?|lb|pieces?))\b/i);
  return m ? m[1] : null;
}

const typeOf = (handle: string): TypeId | null => TYPES.find((t) => t.handles.includes(handle))?.id ?? null;
const collectionsOf = (handle: string) => COLLECTIONS.filter((c) => c.handles.includes(handle)).map((c) => c.id);

function normalize(p: RawProduct, plans: Map<number, Variant["sellingPlans"]>): Product {
  const fromShop = split(p.body_html ?? "");
  const c = COPY[p.handle];
  const description = c?.description ?? fromShop.description;
  const ingredients = c && "ingredients" in c ? (c.ingredients ?? null) : fromShop.ingredients;
  const allergens = c?.allergens ?? fromShop.allergens;
  const variants = p.variants.map((v) => ({
    id: v.id,
    title: v.title === "Default Title" ? "" : v.title.replace(/0z/, "oz"),
    price: Number(v.price),
    available: !!v.available,
    sellingPlans: plans.get(v.id) ?? [],
  }));
  const prices = variants.map((v) => v.price);
  return {
    handle: p.handle,
    title: c?.title ?? p.title.replace(/\s+!$/, "").replace(/\s{2,}/g, " ").trim(),
    description,
    ingredients,
    allergens,
    // serve photos from the store's own domain (same files as cdn.shopify.com)
    images: [...(PHOTOS[p.handle] ?? []), ...p.images.map((i) => i.src.replace(/^https?:\/\/cdn\.shopify\.com\/s\/files\/\d+\/\d+\/\d+\/\d+\//, "https://prestonscandyshop.com/cdn/shop/"))],
    variants,
    minPrice: Math.min(...prices),
    maxPrice: Math.max(...prices),
    available: variants.some((v) => v.available),
    type: typeOf(p.handle),
    collections: collectionsOf(p.handle),
    original: ORIGINALS.has(p.handle),
    size: c?.size ?? sizeOf(p, description),
  };
}

/** Subscription (selling plan) info is only on the per-product .js endpoint. */
async function boxPlans() {
  const map = new Map<number, Variant["sellingPlans"]>();
  try {
    const res = await fetch(`${SHOP_URL}/products/${BOX_HANDLE}.js`, { next: { revalidate: 3600 } });
    if (!res.ok) return map;
    const d = await res.json();
    const names = new Map<number, string>();
    for (const g of d.selling_plan_groups ?? []) for (const sp of g.selling_plans ?? []) names.set(sp.id, sp.name);
    for (const v of d.variants ?? [])
      map.set(
        v.id,
        (v.selling_plan_allocations ?? []).map((a: { selling_plan_id: number; price: number }) => ({
          id: a.selling_plan_id,
          name: names.get(a.selling_plan_id) ?? "Monthly subscription",
          price: a.price / 100,
        })),
      );
  } catch {}
  return map;
}

/** All products, straight from the live Preston's Shopify store (refreshed hourly). */
export async function getProducts(): Promise<Product[]> {
  const res = await fetch(`${SHOP_URL}/products.json?limit=250`, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error(`Shop catalog failed: ${res.status}`);
  const data = (await res.json()) as { products: RawProduct[] };
  const plans = await boxPlans();
  return data.products.map((p) => normalize(p, plans));
}

export async function getProduct(handle: string) {
  return (await getProducts()).find((p) => p.handle === handle) ?? null;
}

export function inCollection(products: Product[], id: CollectionId) {
  const handles = COLLECTIONS.find((c) => c.id === id)?.handles ?? [];
  return handles.map((h) => products.find((p) => p.handle === h)).filter((p): p is Product => !!p);
}

/** Related: same type first, then bestsellers. */
export function related(products: Product[], p: Product, n = 4) {
  const same = products.filter((x) => x.handle !== p.handle && x.type && x.type === p.type && x.handle !== BOX_HANDLE);
  const best = inCollection(products, "bestsellers").filter((x) => x.handle !== p.handle);
  return [...same, ...best].filter((x, i, a) => a.findIndex((y) => y.handle === x.handle) === i).slice(0, n);
}
