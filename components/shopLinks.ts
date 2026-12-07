import { COLLECTIONS, TYPES } from "@/lib/catalog";

/** The Shop menu, grouped like the brief: Explore · Shop by type · Gifting. */
export const SHOP_MENU = [
  {
    title: "Explore",
    links: [
      { href: "/shop", label: "Shop All" },
      ...["bestsellers", "originals", "picks"].map((id) => ({ href: `/shop?c=${id}`, label: COLLECTIONS.find((c) => c.id === id)!.label })),
    ],
  },
  { title: "Shop by type", links: TYPES.map((t) => ({ href: `/shop?t=${t.id}`, label: t.label })) },
  {
    title: "Gifting",
    links: [
      ...["gifts", "seasonal"].map((id) => ({ href: `/shop?c=${id}`, label: COLLECTIONS.find((c) => c.id === id)!.label })),
      { href: "/box-of-the-month", label: "Box of the Month" },
    ],
  },
];
