/** Store facts from the current shop site and the brand brief. Anything unknown is marked TODO. */
export const SITE = {
  name: "Preston's Candy & Ice Cream",
  slogan: "Sweet Since 1946.",
  street: "1170 Broadway",
  city: "Burlingame",
  region: "CA",
  zip: "94010",
  // Confirmed by Preston's by text, Dec 2026
  phone: "(650) 344-3254",
  tel: "tel:+16503443254",
  email: "prestonscandy.broadway@gmail.com",
  hours: [
    { days: "Monday", time: "12 – 7 pm" },
    { days: "Tuesday to Thursday", time: "12 – 8 pm" },
    { days: "Friday & Saturday", time: "11 am – 9 pm" },
    { days: "Sunday", time: "12 – 7 pm" },
  ] as null | { days: string; time: string }[],
  /** schema.org openingHours */
  openingHours: ["Mo 12:00-19:00", "Tu-Th 12:00-20:00", "Fr-Sa 11:00-21:00", "Su 12:00-19:00"],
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
