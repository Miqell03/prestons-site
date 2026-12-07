/** Store facts from the current shop site and the brand brief. Anything unknown is marked TODO. */
export const SITE = {
  name: "Preston's Candy & Ice Cream",
  slogan: "Sweet Since 1946.",
  street: "1170 Broadway",
  city: "Burlingame",
  region: "CA",
  zip: "94010",
  phone: "(650) 455-9237",
  tel: "tel:+16504559237",
  email: "javier.confectionary@gmail.com",
  // TODO(Preston's): verified hours (brief: must be verified before launch)
  hours: null as null | { days: string; time: string }[],
  instagram: "https://www.instagram.com/prestonscandy.broadway/",
  instagramHandle: "@prestonscandy.broadway",
  // TODO(Preston's): Facebook page link
  facebook: null as string | null,
  maps: "https://www.google.com/maps/search/?api=1&query=Preston%27s+Candy+%26+Ice+Cream+1170+Broadway+Burlingame+CA+94010",
  mapsEmbed: "https://www.google.com/maps?q=1170+Broadway,+Burlingame,+CA+94010&z=16&output=embed",
  shop: "https://prestonscandyshop.com",
};

export const NAV = [
  { href: "/shop", label: "Shop" },
  { href: "/box-of-the-month", label: "Box of the Month" },
  { href: "/custom-orders", label: "Custom Orders" },
  { href: "/our-story", label: "Our Story" },
  { href: "/ice-cream", label: "Ice Cream" },
  { href: "/visit", label: "Visit Us" },
] as const;
