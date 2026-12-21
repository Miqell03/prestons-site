/**
 * How the Preston's Shopify catalog is organized on the site.
 * Shopify has no product types set, so categories and collections are mapped by product handle here.
 * Edit these lists to move products around (the brief asks us to reconcile with the real catalog).
 */

export type TypeId = "bars" | "boxed" | "brittle" | "signature";
export type CollectionId = "bestsellers" | "originals" | "picks" | "gifts" | "seasonal";

export const TYPES: { id: TypeId; label: string; handles: string[] }[] = [
  {
    id: "bars",
    label: "Chocolate Bars",
    handles: [
      "all-natural-dark-chocolate-bar-collection",
      "viral-dubai-bar",
      "apricot-bliss-chocolate-bar",
      "tropical-milk-chocolate-bar",
      "glazed-sesame-pecan",
      "glazed-cocoa-nib-pomegranate",
      "5x-very-berry",
      "black-sesame-pine-nut",
      "ginger-valencia-delight",
      "cherrylicious-delight",
      "smore-bar-with-milk-chocolate",
      "mother-s-day-vanilla-caramel-dark-chocolate",
    ],
  },
  {
    id: "boxed",
    label: "Boxed Chocolates & Truffles",
    handles: ["javier-assorted", "truffle-collection", "assorted-truffles", "valentines-day-heart-chocolate-box", "meltaways"],
  },
  {
    id: "brittle",
    label: "Brittles, Toffees & Honeycomb",
    handles: ["honeycomb", "peanut-brittle", "vegan-brittle", "milk-chocolate-almond-toffee"],
  },
  {
    id: "signature",
    label: "Signature Confections",
    handles: [
      "peppermint-chews",
      "molasses-chews",
      "chocolate-rocky-road-with-almond",
      "chocolate-rocky-road-with-almonds-party-size",
      "dark-chocolate-rocky-road-peppermint-candy",
      "dark-chocolate-peppermint-bark",
      "caramel-fleur-de-sel",
      "chocolate-marzipan",
      "milk-pecan-patty",
      "dark-pecan-patty",
      "soft-caramel-scotchmallow",
      "shaved-chocolate-hot-cocoa-mix-with-homemade-marshmallow",
    ],
  },
];

export const COLLECTIONS: { id: CollectionId; label: string; blurb: string; handles: string[] }[] = [
  {
    id: "bestsellers",
    label: "Bestsellers",
    blurb: "Our most-loved treats online.",
    handles: ["honeycomb", "all-natural-dark-chocolate-bar-collection", "peppermint-chews", "chocolate-rocky-road-with-almond"],
  },
  {
    id: "originals",
    label: "Preston's Originals",
    blurb: "Our honeycomb and peppermint chews, still made from the original 1946 recipes.",
    handles: ["honeycomb", "peppermint-chews"],
  },
  {
    id: "picks",
    label: "Chocolatier's Picks",
    blurb: "A rotating selection chosen by our chocolatier, Javier.",
    // TODO(Preston's): Javier updates this list
    handles: ["javier-assorted", "viral-dubai-bar", "caramel-fleur-de-sel", "glazed-sesame-pecan"],
  },
  {
    id: "gifts",
    label: "Shop Gifts",
    blurb: "Good taste makes a great gift.",
    handles: [
      "javier-assorted",
      "truffle-collection",
      "all-natural-dark-chocolate-bar-collection",
      "assorted-truffles",
      "the-box-club",
      "shaved-chocolate-hot-cocoa-mix-with-homemade-marshmallow",
      "honeycomb",
    ],
  },
  {
    id: "seasonal",
    label: "Seasonal Favorites",
    blurb: "Made for the season, while they last.",
    handles: [
      "dark-chocolate-peppermint-bark",
      "dark-chocolate-rocky-road-peppermint-candy",
      "shaved-chocolate-hot-cocoa-mix-with-homemade-marshmallow",
      "valentines-day-heart-chocolate-box",
      "mother-s-day-vanilla-caramel-dark-chocolate",
    ],
  },
];

/** Only these two are original 1946 recipes. Never label anything else this way. */
export const ORIGINALS = new Set(["honeycomb", "peppermint-chews"]);

/** The Box of the Month product in Shopify, and its monthly subscription plan. */
export const BOX_HANDLE = "the-box-club";

/** Photos sent by Preston's (Dec 2026). Shown first, ahead of the Shopify photos. Files live in /public/photos. */
export const PHOTOS: Record<string, string[]> = {
  honeycomb: ["/photos/honeycomb-pile.jpg", "/photos/dark-honeycomb.jpg"],
  "black-sesame-pine-nut": ["/photos/black-sesame-pine-nut.jpg"],
  "apricot-bliss-chocolate-bar": ["/photos/apricot-bliss.jpg"],
  "ginger-valencia-delight": ["/photos/ginger-valencia.jpg"],
  "tropical-milk-chocolate-bar": ["/photos/tropical-milk.jpg"],
  "glazed-cocoa-nib-pomegranate": ["/photos/glazed-cocoa-nib.jpg"],
  "milk-chocolate-almond-toffee": ["/photos/milk-english-toffee.jpg"],
  "5x-very-berry": ["/photos/very-berry.jpg"],
};

/**
 * "Goes well with" pairings for the cart suggestions, so they match what the shopper picked
 * instead of always showing the same bestsellers. First = best match.
 */
export const PAIRS: Record<string, string[]> = {
  honeycomb: ["peppermint-chews", "molasses-chews", "peanut-brittle"],
  "peppermint-chews": ["honeycomb", "molasses-chews", "dark-chocolate-peppermint-bark"],
  "molasses-chews": ["peppermint-chews", "honeycomb"],
  "peanut-brittle": ["honeycomb", "vegan-brittle", "milk-chocolate-almond-toffee"],
  "vegan-brittle": ["peanut-brittle", "black-sesame-pine-nut", "5x-very-berry"],
  "milk-chocolate-almond-toffee": ["peanut-brittle", "honeycomb", "caramel-fleur-de-sel"],
  "javier-assorted": ["truffle-collection", "caramel-fleur-de-sel", "meltaways"],
  "truffle-collection": ["javier-assorted", "assorted-truffles", "meltaways"],
  "assorted-truffles": ["truffle-collection", "javier-assorted", "chocolate-marzipan"],
  meltaways: ["javier-assorted", "truffle-collection", "chocolate-marzipan"],
  "caramel-fleur-de-sel": ["milk-pecan-patty", "dark-pecan-patty", "javier-assorted"],
  "milk-pecan-patty": ["caramel-fleur-de-sel", "dark-pecan-patty", "chocolate-rocky-road-with-almond"],
  "dark-pecan-patty": ["caramel-fleur-de-sel", "milk-pecan-patty", "chocolate-rocky-road-with-almond"],
  "chocolate-rocky-road-with-almond": ["milk-pecan-patty", "caramel-fleur-de-sel", "honeycomb"],
  "chocolate-marzipan": ["meltaways", "javier-assorted", "assorted-truffles"],
  "viral-dubai-bar": ["all-natural-dark-chocolate-bar-collection", "glazed-sesame-pecan", "tropical-milk-chocolate-bar"],
  "all-natural-dark-chocolate-bar-collection": ["viral-dubai-bar", "honeycomb", "javier-assorted"],
};

export const typeOfHandle = (handle: string): TypeId | null => TYPES.find((t) => t.handles.includes(handle))?.id ?? null;
